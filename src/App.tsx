import { useState } from "react";
import { Moon, RotateCcw, Sun } from "lucide-react";
import { BeninInfoView } from "./components/BeninInfoView";
import { CoursesView } from "./components/CoursesView";
import { DashboardView } from "./components/DashboardView";
import { ExamsView, type ExamPreset } from "./components/ExamsView";
import { Header, type AppView } from "./components/Header";
import { OfflineIndicator, PWAInstallButton } from "./components/PWAInstallButton";
import { SignsView } from "./components/SignsView";
import { SimulatorView } from "./components/SimulatorView";
import { stopSpeaking, useRevisionProgress } from "./hooks/useRevisionProgress";

export default function App() {
  const {
    state,
    toggleTheme,
    toggleChapterComplete,
    markSignMastered,
    recordQuestionOutcome,
    recordExamResult,
    toggleVehicleChecklistItem,
    markScenarioSolved,
    resetProgress,
  } = useRevisionProgress();

  const [currentView, setCurrentView] = useState<AppView>("home");
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [examPreset, setExamPreset] = useState<ExamPreset>({ type: "hub" });
  const [confirmReset, setConfirmReset] = useState(false);

  const navigateTo = (view: AppView) => {
    stopSpeaking();
    setCurrentView(view);
    if (view !== "courses") setSelectedChapterId(null);
    if (view === "exams") setExamPreset({ type: "hub" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openMockExam = () => {
    stopSpeaking();
    setExamPreset({ type: "blanc" });
    setCurrentView("exams");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openSignsQuiz = () => {
    stopSpeaking();
    setExamPreset({ type: "signs" });
    setCurrentView("exams");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openErrorReview = () => {
    stopSpeaking();
    setExamPreset({ type: "errors" });
    setCurrentView("exams");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openChapter = (chapterId: string) => {
    stopSpeaking();
    setSelectedChapterId(chapterId);
    setCurrentView("courses");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        currentView={currentView}
        onNavigate={navigateTo}
        onStartMockExam={openMockExam}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {currentView === "home" && (
          <DashboardView
            progress={state}
            onNavigate={navigateTo}
            onOpenExamMode={(mode) => (mode === "blanc" ? openMockExam() : openErrorReview())}
            onOpenChapter={openChapter}
          />
        )}

        {currentView === "courses" && (
          <CoursesView
            completedChapters={state.completedChapters}
            initialChapterId={selectedChapterId}
            onToggleComplete={toggleChapterComplete}
            onGoToExams={() => navigateTo("exams")}
          />
        )}

        {currentView === "signs" && (
          <SignsView
            masteredSigns={state.masteredSigns}
            onMarkSignMastered={markSignMastered}
            onStartSignsQuiz={openSignsQuiz}
          />
        )}

        {currentView === "simulator" && (
          <SimulatorView
            solvedScenarios={state.solvedScenarios}
            onMarkScenarioSolved={markScenarioSolved}
          />
        )}

        {currentView === "exams" && (
          <ExamsView
            bestScores={state.bestScores}
            wrongQuestionIds={state.wrongQuestionIds}
            initialPreset={examPreset}
            onRecordQuestionOutcome={recordQuestionOutcome}
            onRecordExamResult={recordExamResult}
          />
        )}

        {currentView === "benin" && (
          <BeninInfoView
            checkedVehicleItems={state.checkedVehicleItems}
            onToggleChecklistItem={toggleVehicleChecklistItem}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="max-w-2xl text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Supports de révision pédagogiques non officiels. Le Code de la route du Bénin a été actualisé en novembre 2026 (loi n° 2026-18) : vérifiez les textes d’application auprès de l’ANaTT et de votre auto-école.
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {state.theme === "dark" ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  Mode clair
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  Mode nuit
                </>
              )}
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-red-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Réinitialiser
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                  className="cursor-pointer rounded-md bg-red-600 px-2.5 py-1.5 font-semibold text-white hover:bg-red-700"
                >
                  Confirmer
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer rounded-md border border-slate-200 px-2.5 py-1.5 font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  Annuler
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>
      <OfflineIndicator />
    </div>
  );
}
