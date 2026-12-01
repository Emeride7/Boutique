import { useState } from "react";
import { ArrowRight, BookOpen, Car, CheckCircle2, ClipboardCheck, Compass, RotateCcw, ShieldAlert } from "lucide-react";
import { COURSE_CHAPTERS } from "../data/courses";
import { ROAD_SIGNS } from "../data/signs";
import { EXAM_QUESTIONS } from "../data/questions";
import { INTERSECTION_SCENARIOS } from "../data/simulatorScenarios";
import type { RevisionProgressState } from "../hooks/useRevisionProgress";
import type { AppView } from "./Header";

interface DashboardViewProps {
  progress: RevisionProgressState;
  onNavigate: (view: AppView) => void;
  onOpenExamMode: (mode: "blanc" | "errors") => void;
  onOpenChapter: (chapterId: string) => void;
}

export function DashboardView({
  progress,
  onNavigate,
  onOpenExamMode,
  onOpenChapter,
}: DashboardViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const completedCount = progress.completedChapters.length;
  const masteredSignsCount = progress.masteredSigns.length;
  const bestMock = progress.bestScores["blanc"] ?? 0;
  const errorsCount = progress.wrongQuestionIds.length;
  const solvedSimCount = progress.solvedScenarios.length;

  const overallPercent = Math.round(
    ((completedCount / COURSE_CHAPTERS.length) * 0.35 +
      (masteredSignsCount / ROAD_SIGNS.length) * 0.3 +
      (solvedSimCount / INTERSECTION_SCENARIOS.length) * 0.15 +
      (Math.min(bestMock, 20) / 20) * 0.2) *
      100
  );

  return (
    <div className="space-y-12">
      {/* 2-Column Hero Split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
          <div className="space-y-4">
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Code de la route du Bénin · Loi n° 2026-18 (novembre 2026)
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white [text-wrap:balance]">
              Réussissez votre permis B au Bénin avec méthode
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              10 chapitres de cours avec lecture audio, {ROAD_SIGNS.length} panneaux officiels illustrés avec
              flashcards, un simulateur interactif de priorités et distances, et {EXAM_QUESTIONS.length} questions
              d’examen corrigées.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate("courses")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              Commencer les cours
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("simulator")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Tester le simulateur
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[240px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_benin_road_study_1796141051144.jpg"
                alt="Avenue moderne à Cotonou avec signalisation routière et circulation fluide"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-slate-100 p-6 text-center dark:from-emerald-950/40 dark:to-slate-900">
                <Car className="mb-3 h-10 w-10 text-emerald-700 dark:text-emerald-400" />
                <p className="font-display text-base font-semibold text-slate-800 dark:text-slate-200">
                  Préparation Permis B · Bénin
                </p>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5 text-white">
              <p className="text-xs font-medium text-emerald-300">Repères vitesses Bénin</p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums">
                30 km/h Écoles · 50 km/h Ville · 90 km/h Hors agglo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Progression Strip */}
      <section aria-label="Progression globale" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Progression globale</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {overallPercent}%
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full bg-emerald-700 transition-all duration-300 dark:bg-emerald-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Chapitres maîtrisés</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {completedCount} / {COURSE_CHAPTERS.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Loi 2026-18, priorités, secours
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Panneaux acquis</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {masteredSignsCount} / {ROAD_SIGNS.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Via flashcards & catalogue
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Meilleur examen blanc</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {bestMock} / 20
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Seuil conseillé : 14 / 20 minimum
          </p>
        </div>
      </section>

      {/* Parcours de révision structuré */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Parcours de révision complet
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Suivez les quatre modules complémentaires pour préparer l’épreuve théorique et la pratique.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("exams")}
            className="cursor-pointer text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Voir toutes les séries d’examen
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onOpenChapter("ch-00")}
            className="group flex cursor-pointer items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                01. Théorie & Loi 2026-18
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                10 chapitres audio + mini-quiz
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Nouveau Code béninois, feux tricolores, dépassements, arrêt/stationnement et gestes de premiers secours (117 / 118).
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("signs")}
            className="group flex cursor-pointer items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                02. Signalisation routière
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                {ROAD_SIGNS.length} panneaux officiels & Flashcards
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Tous les panneaux de danger, priorité, interdiction, obligation, indication, services et panonceaux avec mode révision rapide.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("simulator")}
            className="group flex cursor-pointer items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-400">
              <Compass className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                03. Mises en situation interactives
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                Simulateur de carrefours & distances
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Choisissez l’ordre de passage aux intersections et visualisez en direct l’effet de la vitesse et de la pluie sur l’arrêt.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("benin")}
            className="group flex cursor-pointer items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                04. Pratique & Réglementation Bénin
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                Vérifications véhicule, délits & ANaTT
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Checklist d’inspection avant examen, 14 délits de l’article 117 et répertoire indicatif des auto-écoles.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Derniers résultats et erreurs à retravailler */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Mes derniers résultats
            </h2>
            <button
              type="button"
              onClick={() => onNavigate("exams")}
              className="cursor-pointer text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Lancer une série
            </button>
          </div>

          {progress.history.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Aucun résultat enregistré pour l’instant. Passez une série ou un examen blanc pour suivre votre progression.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {progress.history.slice(0, 6).map((item, idx) => {
                const ratio = item.total > 0 ? item.score / item.total : 0;
                const passed = ratio >= 0.7;
                return (
                  <div key={`${item.date}-${idx}`} className="flex items-center justify-between py-2.5 text-sm">
                    <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <span className="font-mono text-xs text-slate-400 tabular-nums">{item.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium">{item.title}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-sm font-semibold tabular-nums">
                      <span className={passed ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}>
                        {item.score}/{item.total}
                      </span>
                      <span className="text-xs font-sans font-medium text-slate-500 dark:text-slate-400">
                        {passed ? "Validé" : "À revoir"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Carnet d’erreurs ciblées
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Chaque question ratée lors d’un quiz est automatiquement mémorisée ici jusqu’à ce que vous répondiez juste.
            </p>
            <p className="mt-4 font-display text-3xl font-bold text-slate-900 tabular-nums dark:text-white">
              {errorsCount} {errorsCount <= 1 ? "question" : "questions"} à revoir
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {errorsCount > 0 ? (
              <button
                type="button"
                onClick={() => onOpenExamMode("errors")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <RotateCcw className="h-4 w-4" />
                Réviser mes erreurs
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                Aucune erreur en attente
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
