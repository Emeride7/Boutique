import { useCallback, useEffect, useState } from "react";

export interface ExamHistoryEntry {
  date: string;
  title: string;
  score: number;
  total: number;
}

export interface RevisionProgressState {
  completedChapters: string[];
  masteredSigns: string[];
  bestScores: Record<string, number>;
  history: ExamHistoryEntry[];
  wrongQuestionIds: string[];
  checkedVehicleItems: string[];
  solvedScenarios: string[];
  theme: "light" | "dark";
}

const STORAGE_KEY = "troptop_benin_v2";

function loadInitialState(): RevisionProgressState {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const fallback: RevisionProgressState = {
    completedChapters: [],
    masteredSigns: [],
    bestScores: {},
    history: [],
    wrongQuestionIds: [],
    checkedVehicleItems: [],
    solvedScenarios: [],
    theme: prefersDark ? "dark" : "light",
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...fallback, ...parsed };
    }
    // Migrate legacy keys if present
    const legacyHist = localStorage.getItem("cp_hist");
    const legacyErrs = localStorage.getItem("cp_errs");
    const legacyTheme = localStorage.getItem("cp_theme");
    return {
      ...fallback,
      history: legacyHist
        ? JSON.parse(legacyHist).map((x: { d: string; t: string; s: number; n: number }) => ({
            date: x.d,
            title: x.t,
            score: x.s,
            total: x.n,
          }))
        : [],
      wrongQuestionIds: legacyErrs ? JSON.parse(legacyErrs) : [],
      theme: legacyTheme === "dark" || legacyTheme === "light" ? legacyTheme : fallback.theme,
    };
  } catch {
    return fallback;
  }
}

export function speakFrench(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    if (!text.trim()) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fr-FR";
    utterance.rate = 0.98;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Speech synthesis unavailable in restricted contexts
  }
}

export function stopSpeaking() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}

export function useRevisionProgress() {
  const [state, setState] = useState<RevisionProgressState>(loadInitialState);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  }, []);

  const toggleChapterComplete = useCallback((chapterId: string) => {
    setState((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId],
      };
    });
  }, []);

  const markSignMastered = useCallback((signId: string, mastered: boolean) => {
    setState((prev) => {
      const exists = prev.masteredSigns.includes(signId);
      if (mastered && !exists) {
        return { ...prev, masteredSigns: [...prev.masteredSigns, signId] };
      }
      if (!mastered && exists) {
        return { ...prev, masteredSigns: prev.masteredSigns.filter((id) => id !== signId) };
      }
      return prev;
    });
  }, []);

  const recordQuestionOutcome = useCallback((questionId: string, isCorrect: boolean) => {
    setState((prev) => {
      const exists = prev.wrongQuestionIds.includes(questionId);
      if (isCorrect && exists) {
        return {
          ...prev,
          wrongQuestionIds: prev.wrongQuestionIds.filter((id) => id !== questionId),
        };
      }
      if (!isCorrect && !exists) {
        return {
          ...prev,
          wrongQuestionIds: [...prev.wrongQuestionIds, questionId],
        };
      }
      return prev;
    });
  }, []);

  const recordExamResult = useCallback(
    (examKey: string, title: string, score: number, total: number) => {
      const today = new Date().toISOString().slice(0, 10);
      setState((prev) => ({
        ...prev,
        bestScores: {
          ...prev.bestScores,
          [examKey]: Math.max(prev.bestScores[examKey] ?? 0, score),
        },
        history: [{ date: today, title, score, total }, ...prev.history].slice(0, 12),
      }));
    },
    []
  );

  const toggleVehicleChecklistItem = useCallback((itemId: string) => {
    setState((prev) => {
      const exists = prev.checkedVehicleItems.includes(itemId);
      return {
        ...prev,
        checkedVehicleItems: exists
          ? prev.checkedVehicleItems.filter((id) => id !== itemId)
          : [...prev.checkedVehicleItems, itemId],
      };
    });
  }, []);

  const markScenarioSolved = useCallback((scenarioId: string) => {
    setState((prev) => {
      if (prev.solvedScenarios.includes(scenarioId)) return prev;
      return {
        ...prev,
        solvedScenarios: [...prev.solvedScenarios, scenarioId],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      completedChapters: [],
      masteredSigns: [],
      bestScores: {},
      history: [],
      wrongQuestionIds: [],
      checkedVehicleItems: [],
      solvedScenarios: [],
      theme: prev.theme,
    }));
  }, []);

  return {
    state,
    toggleTheme,
    toggleChapterComplete,
    markSignMastered,
    recordQuestionOutcome,
    recordExamResult,
    toggleVehicleChecklistItem,
    markScenarioSolved,
    resetProgress,
  };
}
