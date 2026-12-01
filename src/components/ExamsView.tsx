import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Clock, RotateCcw, Volume2, XCircle } from "lucide-react";
import { EXAM_QUESTIONS, type ExamQuestion } from "../data/questions";
import { ROAD_SIGNS } from "../data/signs";
import { speakFrench, stopSpeaking } from "../hooks/useRevisionProgress";
import { SignImage } from "./SignImage";

export type ExamPreset =
  | { type: "hub" }
  | { type: "blanc" }
  | { type: "serie"; index: 1 | 2 | 3 | 4 | 5 }
  | { type: "signs" }
  | { type: "errors" };

interface ExamsViewProps {
  bestScores: Record<string, number>;
  wrongQuestionIds: string[];
  initialPreset: ExamPreset;
  onRecordQuestionOutcome: (questionId: string, isCorrect: boolean) => void;
  onRecordExamResult: (examKey: string, title: string, score: number, total: number) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildSignQuizQuestions(count = 20): ExamQuestion[] {
  return shuffleArray(ROAD_SIGNS)
    .slice(0, count)
    .map((sign) => {
      const sameCat = shuffleArray(
        ROAD_SIGNS.filter((x) => x.category === sign.category && x.name !== sign.name)
      );
      const otherCat = shuffleArray(ROAD_SIGNS.filter((x) => x.category !== sign.category));
      const distractors = [...sameCat, ...otherCat].slice(0, 3).map((x) => x.name);
      const options = shuffleArray([sign.name, ...distractors]);
      return {
        id: `signquiz-${sign.id}`,
        question: "Que signifie ce panneau ?",
        options,
        answerIndex: options.indexOf(sign.name),
        explanation: sign.explanation,
        category: "Panneaux",
        seriesId: "serie1",
        imageUrl: sign.imageUrl,
        signCode: sign.code || undefined,
      };
    });
}

function resolveQuestionImage(q: ExamQuestion): string | undefined {
  if (q.imageUrl) return q.imageUrl;
  if (q.signCode) {
    return ROAD_SIGNS.find((s) => s.code === q.signCode)?.imageUrl;
  }
  return undefined;
}

export function ExamsView({
  bestScores,
  wrongQuestionIds,
  initialPreset,
  onRecordQuestionOutcome,
  onRecordExamResult,
}: ExamsViewProps) {
  const [activePreset, setActivePreset] = useState<ExamPreset>(initialPreset);
  const [stage, setStage] = useState<"config" | "running" | "finished">(
    initialPreset.type === "hub" ? "config" : "config"
  );
  const [mode, setMode] = useState<"train" | "exam">("train");
  const [mockCount, setMockCount] = useState<20 | 40>(20);
  const [useTimer, setUseTimer] = useState(true);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(1200);

  useEffect(() => {
    setActivePreset(initialPreset);
    setStage("config");
    stopSpeaking();
  }, [initialPreset]);

  const sessionMeta = useMemo(() => {
    switch (activePreset.type) {
      case "blanc":
        return {
          key: mockCount === 40 ? "blanc40" : "blanc",
          title: `Examen blanc (${mockCount} questions)`,
          description: `${mockCount} questions tirées aléatoirement parmi les ${EXAM_QUESTIONS.length} questions du Code béninois. Seuil : ${Math.ceil(mockCount * 0.7)}/${mockCount}.`,
          thresholdRatio: 0.7,
        };
      case "serie": {
        const key = `serie${activePreset.index}` as const;
        const count = EXAM_QUESTIONS.filter((q) => q.seriesId === key).length;
        return {
          key,
          title: `Série ${activePreset.index}`,
          description: `${count} questions officielles de la série ${activePreset.index}. Seuil conseillé : 70 %.`,
          thresholdRatio: 0.7,
        };
      }
      case "signs":
        return {
          key: "panneaux",
          title: "Quiz de panneaux",
          description: "20 panneaux tirés au hasard parmi les 70 fiches de signalisation. Seuil : 14/20.",
          thresholdRatio: 0.7,
        };
      case "errors":
        return {
          key: "erreurs",
          title: "Mes erreurs à retravailler",
          description: "Rejouez uniquement les questions sur lesquelles vous avez déjà fait une erreur.",
          thresholdRatio: 0.8,
        };
      default:
        return null;
    }
  }, [activePreset, mockCount]);

  // Countdown timer in exam mode
  useEffect(() => {
    if (stage !== "running" || mode !== "exam" || !useTimer) return;
    if (secondsLeft <= 0) {
      finishSession(answers);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, mode, useTimer, secondsLeft]);

  const startSession = (presetOverride?: ExamPreset) => {
    const target = presetOverride ?? activePreset;
    let pool: ExamQuestion[] = [];
    if (target.type === "blanc") {
      pool = shuffleArray(EXAM_QUESTIONS).slice(0, mockCount);
    } else if (target.type === "serie") {
      const sid = `serie${target.index}`;
      pool = EXAM_QUESTIONS.filter((q) => q.seriesId === sid);
    } else if (target.type === "signs") {
      pool = buildSignQuizQuestions(20);
    } else if (target.type === "errors") {
      pool = EXAM_QUESTIONS.filter((q) => wrongQuestionIds.includes(q.id));
    }

    if (pool.length === 0) return;

    setQuestions(pool);
    setAnswers(new Array(pool.length).fill(null));
    setCurrentIndex(0);
    setSecondsLeft(pool.length * 60);
    setStage("running");
    stopSpeaking();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finishSession = (finalAnswers: (number | null)[]) => {
    stopSpeaking();
    const score = questions.filter((q, idx) => finalAnswers[idx] === q.answerIndex).length;
    if (mode === "exam") {
      questions.forEach((q, idx) => {
        if (!q.id.startsWith("signquiz-")) {
          onRecordQuestionOutcome(q.id, finalAnswers[idx] === q.answerIndex);
        }
      });
    }
    if (sessionMeta && activePreset.type !== "errors") {
      onRecordExamResult(sessionMeta.key, sessionMeta.title, score, questions.length);
    } else if (activePreset.type === "errors") {
      onRecordExamResult("erreurs", "Révision des erreurs", score, questions.length);
    }
    setStage("finished");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectOption = (optionIndex: number) => {
    const q = questions[currentIndex];
    const alreadyAnswered = answers[currentIndex] !== null;
    if (mode === "train" && alreadyAnswered) return;

    const updated = [...answers];
    updated[currentIndex] = optionIndex;
    setAnswers(updated);

    if (mode === "train" && !q.id.startsWith("signquiz-")) {
      onRecordQuestionOutcome(q.id, optionIndex === q.answerIndex);
    }
  };

  const handleNext = () => {
    stopSpeaking();
    if (currentIndex + 1 >= questions.length) {
      finishSession(answers);
    } else {
      setCurrentIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // HUB VIEW
  if (activePreset.type === "hub") {
    const seriesList: (1 | 2 | 3 | 4 | 5)[] = [1, 2, 3, 4, 5];
    return (
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Examens & Séries d’entraînement
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            89 questions officielles réparties en 5 séries, un examen blanc aléatoire et un quiz dynamique sur les panneaux.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => {
              setActivePreset({ type: "blanc" });
              setStage("config");
            }}
            className="flex cursor-pointer flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 text-left transition-colors hover:border-emerald-600 dark:border-emerald-900 dark:bg-emerald-950/30 dark:hover:border-emerald-500"
          >
            <div>
              <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                Recommandé
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                Examen blanc
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                20 questions aléatoires · Seuil 14/20
              </p>
            </div>
            <p className="mt-4 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
              Meilleur : {bestScores["blanc"] ?? 0} / 20
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setActivePreset({ type: "signs" });
              setStage("config");
            }}
            className="flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
          >
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Signalisation
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                Quiz de panneaux
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                20 panneaux au hasard ({ROAD_SIGNS.length} fiches) · Seuil 14/20
              </p>
            </div>
            <p className="mt-4 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
              Meilleur : {bestScores["panneaux"] ?? 0} / 20
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setActivePreset({ type: "errors" });
              setStage("config");
            }}
            className="flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
          >
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Ciblage
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                Mes erreurs
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Questions ratées jusqu’à maîtrise
              </p>
            </div>
            <p className="mt-4 font-mono text-sm font-semibold text-amber-700 tabular-nums dark:text-amber-400">
              {wrongQuestionIds.length} à revoir
            </p>
          </button>

          {seriesList.map((n) => {
            const key = `serie${n}` as const;
            const total = EXAM_QUESTIONS.filter((q) => q.seriesId === key).length;
            return (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setActivePreset({ type: "serie", index: n });
                  setStage("config");
                }}
                className="flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Série thématique
                  </p>
                  <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                    Série {n}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {total} questions corrigées
                  </p>
                </div>
                <p className="mt-4 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                  Meilleur : {bestScores[key] ?? 0} / {total}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // CONFIGURATION STAGE
  if (stage === "config" && sessionMeta) {
    const emptyErrors = activePreset.type === "errors" && wrongQuestionIds.length === 0;
    const totalCount =
      activePreset.type === "blanc"
        ? mockCount
        : activePreset.type === "signs"
          ? 20
          : activePreset.type === "errors"
            ? wrongQuestionIds.length
            : EXAM_QUESTIONS.filter((q) => q.seriesId === sessionMeta.key).length;

    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <button
          type="button"
          onClick={() => setActivePreset({ type: "hub" })}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Toutes les séries et examens
        </button>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            {sessionMeta.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {sessionMeta.description}
          </p>

          {emptyErrors ? (
            <div className="mt-6 rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
              Bravo : vous n’avez aucune erreur enregistrée à réviser pour le moment.
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {activePreset.type === "blanc" && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Nombre de questions :
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {([20, 40] as const).map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setMockCount(cnt)}
                        className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                          mockCount === cnt
                            ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        }`}
                      >
                        {cnt} questions ({cnt === 20 ? "Format rapide" : "Examen complet"})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Choisissez votre mode :
                </p>
                <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3.5 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/60">
                  <input
                    type="radio"
                    name="exam-mode"
                    checked={mode === "train"}
                    onChange={() => setMode("train")}
                    className="mt-1 accent-emerald-700"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Entraînement
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Correction immédiate et explication après chaque question.
                    </p>
                  </div>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3.5 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/60">
                  <input
                    type="radio"
                    name="exam-mode"
                    checked={mode === "exam"}
                    onChange={() => setMode("exam")}
                    className="mt-1 accent-emerald-700"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Examen réel
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Correction complète affichée uniquement à la fin de la série.
                    </p>
                  </div>
                </label>
              </div>

              {mode === "exam" && (
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={useTimer}
                    onChange={(e) => setUseTimer(e.target.checked)}
                    className="accent-emerald-700"
                  />
                  Activer le chronomètre ({totalCount} min)
                </label>
              )}

              <div className="flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {totalCount} questions · Meilleur : {bestScores[sessionMeta.key] ?? 0}/{totalCount}
                </span>
                <button
                  type="button"
                  onClick={() => startSession()}
                  className="cursor-pointer rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  Commencer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // RUNNING QUIZ STAGE
  if (stage === "running" && questions.length > 0) {
    const q = questions[currentIndex];
    const picked = answers[currentIndex];
    const hasPicked = picked !== null;
    const questionImg = resolveQuestionImage(q);
    const mins = Math.floor(secondsLeft / 60);
    const secs = String(secondsLeft % 60).padStart(2, "0");

    return (
      <div className="mx-auto max-w-2xl space-y-5">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setStage("config");
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium hover:text-slate-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quitter
          </button>
          <div className="flex items-center gap-4 font-mono tabular-nums">
            {mode === "exam" && useTimer && (
              <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                <Clock className="h-3.5 w-3.5" />
                {mins}:{secs}
              </span>
            )}
            <span>
              Question {currentIndex + 1} / {questions.length}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full bg-emerald-700 transition-all duration-200 dark:bg-emerald-500"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {q.category}
            </span>
            <button
              type="button"
              onClick={() =>
                speakFrench(
                  `${q.question}. ${q.options
                    .map((o, i) => `${String.fromCharCode(65 + i)}, ${o}`)
                    .join(". ")}`
                )
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Volume2 className="h-3.5 w-3.5" />
              Écouter
            </button>
          </div>

          {questionImg && (
            <div className="my-6 flex justify-center">
              <SignImage
                src={questionImg}
                alt={q.question}
                code={q.signCode}
                sizeClass="h-32 w-32"
              />
            </div>
          )}

          <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
            {q.question}
          </h2>

          <div className="mt-5 space-y-2.5">
            {q.options.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = picked === idx;
              const isCorrect = idx === q.answerIndex;

              let btnClass =
                "border-slate-200 bg-white text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";

              if (mode === "exam") {
                if (isSelected) {
                  btnClass =
                    "border-emerald-700 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100";
                }
              } else if (hasPicked) {
                if (isCorrect) {
                  btnClass =
                    "border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100";
                } else if (isSelected) {
                  btnClass =
                    "border-red-600 bg-red-50 text-red-950 dark:border-red-500 dark:bg-red-950/50 dark:text-red-100";
                } else {
                  btnClass =
                    "border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={mode === "train" && hasPicked}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-colors ${btnClass}`}
                >
                  <span>
                    <span className="mr-2 font-mono font-bold">{letter}.</span>
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback in Training Mode */}
          {mode === "train" && hasPicked && (
            <div className="mt-5 space-y-2 rounded-lg bg-slate-50 p-4 dark:bg-slate-800/70">
              <div className="flex items-center gap-2 text-sm font-bold">
                {picked === q.answerIndex ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span className="text-emerald-800 dark:text-emerald-300">Bonne réponse</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-red-700 dark:text-red-400" />
                    <span className="text-red-800 dark:text-red-300">Mauvaise réponse</span>
                  </>
                )}
              </div>
              {q.explanation && (
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {q.explanation}
                </p>
              )}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              disabled={!hasPicked}
              onClick={handleNext}
              className="cursor-pointer rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {currentIndex + 1 === questions.length ? "Terminer la série" : "Question suivante"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // FINISHED RESULTS STAGE
  const score = questions.filter((q, idx) => answers[idx] === q.answerIndex).length;
  const need = Math.ceil(questions.length * (sessionMeta?.thresholdRatio ?? 0.7));
  const passed = score >= need;
  const wrongOnes = questions
    .map((q, idx) => ({ q, userAnswer: answers[idx] }))
    .filter((item) => item.userAnswer !== item.q.answerIndex);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {sessionMeta?.title}
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
          {passed ? "Série validée" : "À retravailler"}
        </h1>
        <p className="mt-3 font-mono text-3xl font-bold text-slate-900 tabular-nums dark:text-white">
          {score} / {questions.length}{" "}
          <span className="text-sm font-sans font-normal text-slate-500 dark:text-slate-400">
            (seuil conseillé : {need}/{questions.length})
          </span>
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setStage("config")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <RotateCcw className="h-4 w-4" />
            Recommencer
          </button>
          <button
            type="button"
            onClick={() => setActivePreset({ type: "hub" })}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Choisir une autre série
          </button>
        </div>
      </div>

      {wrongOnes.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Correction détaillée des erreurs ({wrongOnes.length})
          </h2>
          {wrongOnes.map(({ q, userAnswer }) => {
            const questionImg = resolveQuestionImage(q);
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                {questionImg && (
                  <div className="mb-4 flex justify-center">
                    <SignImage
                      src={questionImg}
                      alt={q.question}
                      code={q.signCode}
                      sizeClass="h-24 w-24"
                    />
                  </div>
                )}
                <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {q.question}
                </p>
                <p className="mt-2 text-xs text-red-700 dark:text-red-400">
                  Votre réponse : {userAnswer !== null ? q.options[userAnswer] : "Aucune"}
                </p>
                <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Bonne réponse : {q.options[q.answerIndex]}
                </p>
                {q.explanation && (
                  <p className="mt-2.5 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
