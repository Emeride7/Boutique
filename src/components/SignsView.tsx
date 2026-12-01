import { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  Printer,
  RotateCw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  ROAD_SIGNS,
  SIGN_CATEGORY_LABELS,
  type RoadSign,
  type SignCategory,
} from "../data/signs";
import { SignImage } from "./SignImage";

interface SignsViewProps {
  masteredSigns: string[];
  onMarkSignMastered: (signId: string, mastered: boolean) => void;
  onStartSignsQuiz: () => void;
}

const CATEGORIES: ("all" | SignCategory)[] = [
  "all",
  "priorite",
  "danger",
  "interdiction",
  "obligation",
  "indication",
  "services",
  "direction",
  "localisation",
  "panonceau",
];

const PDF_PLANCHES = Array.from({ length: 13 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    page: idx + 1,
    src: `/src/assets/planches/planche-${num}.jpg`,
    label: `Planche ${idx + 1} / 13`,
  };
});

export function SignsView({
  masteredSigns,
  onMarkSignMastered,
  onStartSignsQuiz,
}: SignsViewProps) {
  const [mode, setMode] = useState<"catalog" | "flashcards">("catalog");
  const [category, setCategory] = useState<"all" | SignCategory>("all");
  const [query, setQuery] = useState("");
  const [selectedSign, setSelectedSign] = useState<RoadSign | null>(null);

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  // In-app PDF plate viewer & verified download state
  const [planchesOpen, setPlanchesOpen] = useState(false);
  const [plancheIndex, setPlancheIndex] = useState(0);
  const [plancheZoom, setPlancheZoom] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [pdfFeedback, setPdfFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!planchesOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPlanchesOpen(false);
      } else if (e.key === "ArrowRight") {
        setPlancheIndex((p) => Math.min(PDF_PLANCHES.length - 1, p + 1));
      } else if (e.key === "ArrowLeft") {
        setPlancheIndex((p) => Math.max(0, p - 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [planchesOpen]);

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    setPdfFeedback(null);
    try {
      const response = await fetch("/documents/tous-les-panneaux.pdf", {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const buffer = await response.arrayBuffer();
      const header = new Uint8Array(buffer.slice(0, 5));
      const signature = String.fromCharCode(...header);
      if (!signature.startsWith("%PDF")) {
        throw new Error("Format PDF bloqué par le navigateur intégré");
      }

      const blob = new Blob([buffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "tous-les-panneaux.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
      setPdfFeedback("Téléchargement lancé. Vous pouvez aussi consulter les 13 planches directement ici.");
    } catch {
      setPdfFeedback(
        "Le téléchargement PDF direct est bloqué dans cet aperçu. Utilisez « Voir les planches (13 p.) » ci-contre pour tout consulter ou imprimer en PDF."
      );
      setPlanchesOpen(true);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const filteredSigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROAD_SIGNS.filter((sign) => {
      const catOk = category === "all" || sign.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        sign.name.toLowerCase().includes(q) ||
        sign.explanation.toLowerCase().includes(q) ||
        sign.code.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const flashcardPool = useMemo(() => {
    const unmastered = filteredSigns.filter((s) => !masteredSigns.includes(s.id));
    return unmastered.length > 0 ? unmastered : filteredSigns;
  }, [filteredSigns, masteredSigns]);

  const currentCard = flashcardPool[cardIndex % Math.max(1, flashcardPool.length)];
  const currentPlanche = PDF_PLANCHES[plancheIndex];

  const handleFlashcardDecision = (known: boolean) => {
    if (!currentCard) return;
    onMarkSignMastered(currentCard.id, known);
    setRevealed(false);
    setCardIndex((prev) => (prev + 1) % Math.max(1, flashcardPool.length));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Panneaux de signalisation
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {ROAD_SIGNS.length} panneaux officiels issus de votre catalogue PDF · {masteredSigns.length} acquis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode("catalog")}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === "catalog"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Catalogue ({filteredSigns.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("flashcards");
                setCardIndex(0);
                setRevealed(false);
              }}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === "flashcards"
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Mode Flashcards
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setPlancheIndex(0);
              setPlancheZoom(false);
              setPlanchesOpen(true);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <FileText className="h-3.5 w-3.5" />
            Voir les planches (13 p.)
          </button>

          <button
            type="button"
            onClick={onStartSignsQuiz}
            className="cursor-pointer whitespace-nowrap rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            Quiz de panneaux
          </button>
        </div>
      </div>

      {/* Category Filter + Search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setCardIndex(0);
                  setRevealed(false);
                }}
                className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {cat === "all" ? "Tous" : SIGN_CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Code (AB4, B14, AK5) ou nom..."
            aria-label="Filtrer les panneaux"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Mode 1: Catalog Grid */}
      {mode === "catalog" && (
        <>
          {filteredSigns.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Aucun panneau trouvé pour ce filtre.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredSigns.map((sign) => {
                const isMastered = masteredSigns.includes(sign.id);
                return (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={() => setSelectedSign(sign)}
                    className="group flex cursor-pointer flex-col items-center rounded-xl border border-slate-200 bg-white p-5 text-center transition-colors hover:border-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
                  >
                    <SignImage
                      src={sign.imageUrl}
                      alt={sign.name}
                      code={sign.code}
                      sizeClass="h-24 w-24"
                    />
                    <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {SIGN_CATEGORY_LABELS[sign.category]}
                      {sign.code ? ` · ${sign.code}` : ""}
                      {isMastered ? " · Acquis" : ""}
                    </p>
                    <h2 className="mt-1 font-display text-sm font-semibold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                      {sign.name}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                      {sign.explanation}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Mode 2: Interactive Flashcards */}
      {mode === "flashcards" && currentCard && (
        <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Carte {(cardIndex % flashcardPool.length) + 1} / {flashcardPool.length}
            </span>
            <span>
              {SIGN_CATEGORY_LABELS[currentCard.category]}
              {currentCard.code ? ` · ${currentCard.code}` : ""}
            </span>
          </div>

          <div className="my-8 flex justify-center">
            <SignImage
              src={currentCard.imageUrl}
              alt={currentCard.name}
              code={currentCard.code}
              sizeClass="h-36 w-36"
            />
          </div>

          {!revealed ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Quelle est la signification de ce panneau et quelle règle impose-t-il ?
              </p>
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Eye className="h-4 w-4" />
                Afficher la réponse
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-lg bg-slate-50 p-4 text-left dark:bg-slate-800/70">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {currentCard.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {currentCard.explanation}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleFlashcardDecision(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                >
                  <RotateCw className="h-4 w-4" />
                  À revoir
                </button>
                <button
                  type="button"
                  onClick={() => handleFlashcardDecision(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Check className="h-4 w-4" />
                  Acquis
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* PDF Catalog Banner at Bottom */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Base complète des signaux routiers (13 planches PDF)
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Feuilletez les 13 planches directement dans l’application (sans lecteur externe) ou téléchargez le fichier PDF vérifié.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPlancheIndex(0);
                setPlancheZoom(false);
                setPlanchesOpen(true);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <FileText className="h-4 w-4" />
              Ouvrir les planches ici
            </button>
            <button
              type="button"
              disabled={downloadingPdf}
              onClick={handleDownloadPdf}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
              {downloadingPdf ? "Vérification..." : "Télécharger le PDF"}
            </button>
          </div>
        </div>
        {pdfFeedback && (
          <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
            {pdfFeedback}
          </p>
        )}
      </div>

      {/* In-App 13-Page PDF Plate Viewer Modal */}
      {planchesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="planches-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-6"
          onClick={() => setPlanchesOpen(false)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Viewer Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6 dark:border-slate-800">
              <div>
                <h2
                  id="planches-modal-title"
                  className="font-display text-base font-bold text-slate-900 dark:text-white"
                >
                  Planches officielles de signalisation ({currentPlanche.label})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Utilisez les flèches du clavier ou sélectionnez une page ci-dessous.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlancheZoom((z) => !z)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {plancheZoom ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                  {plancheZoom ? "Ajuster" : "Zoomer"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Imprimer
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={downloadingPdf}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  PDF
                </button>
                <button
                  type="button"
                  onClick={() => setPlanchesOpen(false)}
                  aria-label="Fermer la visionneuse"
                  className="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Plate Canvas */}
            <div className="flex-1 overflow-auto bg-slate-100 p-4 dark:bg-slate-950">
              <div className="flex justify-center">
                <img
                  src={currentPlanche.src}
                  alt={`Catalogue officiel des panneaux — ${currentPlanche.label}`}
                  referrerPolicy="no-referrer"
                  className={`rounded-lg border border-slate-200 bg-white shadow-sm ${
                    plancheZoom ? "w-[1150px] max-w-none" : "max-h-[68vh] w-auto max-w-full"
                  }`}
                />
              </div>
            </div>

            {/* Viewer Footer Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                disabled={plancheIndex === 0}
                onClick={() => setPlancheIndex((p) => Math.max(0, p - 1))}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" />
                Précédente
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1">
                {PDF_PLANCHES.map((pl, idx) => (
                  <button
                    key={pl.page}
                    type="button"
                    onClick={() => setPlancheIndex(idx)}
                    className={`h-7 min-w-[28px] cursor-pointer rounded px-2 font-mono text-xs font-semibold transition-colors ${
                      idx === plancheIndex
                        ? "bg-emerald-700 text-white dark:bg-emerald-600"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {pl.page}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={plancheIndex === PDF_PLANCHES.length - 1}
                onClick={() => setPlancheIndex((p) => Math.min(PDF_PLANCHES.length - 1, p + 1))}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Suivante
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedSign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sign-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setSelectedSign(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {SIGN_CATEGORY_LABELS[selectedSign.category]}
                {selectedSign.code ? ` · Code ${selectedSign.code}` : ""}
              </p>
              <button
                type="button"
                onClick={() => setSelectedSign(null)}
                aria-label="Fermer"
                className="cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-6 flex justify-center">
              <SignImage
                src={selectedSign.imageUrl}
                alt={selectedSign.name}
                code={selectedSign.code}
                sizeClass="h-32 w-32"
              />
            </div>

            <h2
              id="sign-modal-title"
              className="font-display text-xl font-bold text-slate-900 dark:text-white"
            >
              {selectedSign.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedSign.explanation}
            </p>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  const isKnown = masteredSigns.includes(selectedSign.id);
                  onMarkSignMastered(selectedSign.id, !isKnown);
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  masteredSigns.includes(selectedSign.id)
                    ? "bg-emerald-700 text-white dark:bg-emerald-600"
                    : "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
              >
                <Check className="h-4 w-4" />
                {masteredSigns.includes(selectedSign.id) ? "Marqué acquis" : "Marquer acquis"}
              </button>
              <button
                type="button"
                onClick={() => setSelectedSign(null)}
                className="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
