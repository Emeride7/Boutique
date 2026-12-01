import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Search, Square, Volume2 } from "lucide-react";
import { COURSE_CHAPTERS, type CourseChapter } from "../data/courses";
import { ROAD_SIGNS } from "../data/signs";
import { speakFrench, stopSpeaking } from "../hooks/useRevisionProgress";
import { SignImage } from "./SignImage";

interface CoursesViewProps {
  completedChapters: string[];
  initialChapterId: string | null;
  onToggleComplete: (chapterId: string) => void;
  onGoToExams: () => void;
}

export function CoursesView({
  completedChapters,
  initialChapterId,
  onToggleComplete,
  onGoToExams,
}: CoursesViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(initialChapterId);
  const [query, setQuery] = useState("");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeChapter: CourseChapter | undefined = useMemo(
    () => COURSE_CHAPTERS.find((c) => c.id === selectedId),
    [selectedId]
  );

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COURSE_CHAPTERS;
    return COURSE_CHAPTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.summary.some((s) => s.toLowerCase().includes(q)) ||
        c.sections.some((sec) => sec.items.some((it) => it.toLowerCase().includes(q)))
    );
  }, [query]);

  const handleOpenChapter = (id: string) => {
    stopSpeaking();
    setSelectedId(id);
    setQuizAnswers({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (activeChapter) {
    const idx = COURSE_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
    const prevChapter = idx > 0 ? COURSE_CHAPTERS[idx - 1] : null;
    const nextChapter = idx < COURSE_CHAPTERS.length - 1 ? COURSE_CHAPTERS[idx + 1] : null;
    const isCompleted = completedChapters.includes(activeChapter.id);

    const relatedSigns = activeChapter.relatedSignCategories
      ? ROAD_SIGNS.filter((s) => activeChapter.relatedSignCategories?.includes(s.category)).slice(0, 6)
      : [];

    const readAloudText = [
      `${activeChapter.number}. ${activeChapter.title}.`,
      ...activeChapter.summary,
      ...activeChapter.sections.flatMap((sec) => [sec.title, ...sec.items]),
    ].join(" ");

    const allMiniAnswered = activeChapter.miniQuiz.every((q) => quizAnswers[q.id] !== undefined);
    const miniCorrectCount = activeChapter.miniQuiz.filter(
      (q) => quizAnswers[q.id] === q.answerIndex
    ).length;

    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setSelectedId(null);
            }}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Tous les chapitres
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => speakFrench(readAloudText)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Volume2 className="h-4 w-4" />
              Écouter le cours
            </button>
            <button
              type="button"
              onClick={stopSpeaking}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Square className="h-3.5 w-3.5" />
              Arrêter
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(activeChapter.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                isCompleted
                  ? "bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600"
                  : "border border-emerald-700 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isCompleted ? "Chapitre maîtrisé" : "Marquer comme lu"}
            </button>
          </div>
        </div>

        <article className="space-y-6">
          <header className="space-y-2 border-b border-slate-200 pb-6 dark:border-slate-800">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Chapitre {activeChapter.number} · Lecture {activeChapter.durationMin} min
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white [text-wrap:balance]">
              {activeChapter.title}
            </h1>
          </header>

          {/* Essential Summary */}
          <section className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <h2 className="font-display text-base font-semibold text-emerald-900 dark:text-emerald-300">
              L’essentiel à retenir
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {activeChapter.summary.map((point, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700 dark:bg-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Related Signs Preview if relevant */}
          {relatedSigns.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Repères visuels associés
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
                {relatedSigns.map((sign) => (
                  <div key={sign.id} className="flex flex-col items-center text-center">
                    <SignImage src={sign.imageUrl} alt={sign.name} code={sign.code} sizeClass="h-16 w-16" />
                    <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                      {sign.name}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Detailed Sections */}
          <div className="space-y-6">
            {activeChapter.sections.map((section) => (
              <section
                key={section.title}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {section.title}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {section.items.map((item, idxItem) => (
                    <li key={idxItem} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {section.note && (
                  <p className="mt-4 rounded-lg bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                    {section.note}
                  </p>
                )}
              </section>
            ))}
          </div>

          {/* Chapter Mini-Quiz Validation */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Validation rapide du chapitre
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Vérifiez vos acquis sur ces 3 questions ciblées.
                </p>
              </div>
              {allMiniAnswered && (
                <span className="font-mono text-sm font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  Score : {miniCorrectCount} / {activeChapter.miniQuiz.length}
                </span>
              )}
            </div>

            <div className="mt-5 space-y-5">
              {activeChapter.miniQuiz.map((mq, qIdx) => {
                const chosen = quizAnswers[mq.id];
                const answered = chosen !== undefined;
                return (
                  <div
                    key={mq.id}
                    className="border-t border-slate-100 pt-4 first:border-t-0 first:pt-0 dark:border-slate-800"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {qIdx + 1}. {mq.question}
                    </p>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {mq.options.map((opt, oIdx) => {
                        const isChosen = chosen === oIdx;
                        const isRight = oIdx === mq.answerIndex;
                        let cls =
                          "border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";
                        if (answered) {
                          if (isRight) {
                            cls =
                              "border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200";
                          } else if (isChosen) {
                            cls =
                              "border-red-600 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950/50 dark:text-red-200";
                          } else {
                            cls =
                              "border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500";
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={answered}
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [mq.id]: oIdx }))
                            }
                            className={`cursor-pointer rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                        <span className="font-semibold">
                          {chosen === mq.answerIndex ? "Exact — " : "À retenir — "}
                        </span>
                        {mq.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </article>

        {/* Bottom Chapter Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => handleOpenChapter(prevChapter.id)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              {prevChapter.number}. {prevChapter.title}
            </button>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <button
              type="button"
              onClick={() => handleOpenChapter(nextChapter.id)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {nextChapter.number}. {nextChapter.title}
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoToExams}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Passer aux examens
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Cours du Code de la route
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            10 chapitres structurés avec synthèse audio et validation rapide ({completedChapters.length}/
            {COURSE_CHAPTERS.length} maîtrisés).
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un thème, règle..."
            aria-label="Rechercher dans les chapitres"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      {filteredChapters.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Aucun chapitre ne correspond à « {query} ».
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredChapters.map((chapter) => {
            const done = completedChapters.includes(chapter.id);
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleOpenChapter(chapter.id)}
                className="group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono">
                      Chapitre {chapter.number} · {chapter.durationMin} min
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Maîtrisé
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 font-display text-lg font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    {chapter.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                    {chapter.summary[0]}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Ouvrir le chapitre
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
