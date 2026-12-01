import { useState } from "react";
import { CheckSquare, ExternalLink, Square } from "lucide-react";
import {
  BENIN_AUTO_ECOLES,
  BENIN_DELITS_ART117,
  BENIN_OBLIGATIONS_TABLE,
  DASHBOARD_WARNING_LIGHTS,
  VEHICLE_CHECKLIST,
  type WarningLightColor,
} from "../data/simulatorScenarios";

interface BeninInfoViewProps {
  checkedVehicleItems: string[];
  onToggleChecklistItem: (itemId: string) => void;
}

function WarningLightIcon({ id, color }: { id: string; color: WarningLightColor }) {
  const stroke =
    color === "red"
      ? "#EF4444"
      : color === "orange"
        ? "#F59E0B"
        : color === "green"
          ? "#22C55E"
          : "#3B82F6";

  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-slate-950 p-2 ring-1 ring-slate-800">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        {id === "wl-oil" && (
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 25h18l5-8h5l-2 4" />
            <path d="M11 25v-6h8l2 6" />
            <path d="M13 15h6M16 15v4" />
            <circle cx="33" cy="26" r="2" fill={stroke} />
          </g>
        )}
        {id === "wl-temp" && (
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round">
            <path d="M20 8v15" />
            <circle cx="20" cy="26" r="3.5" fill={stroke} />
            <path d="M20 12h5M20 16h4M20 20h4" />
            <path d="M9 32c2.5-2 5 0 7.5-2s5 0 7.5-2 4.5 0 7-2" />
          </g>
        )}
        {id === "wl-battery" && (
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="7" y="13" width="26" height="17" rx="2" />
            <path d="M11 10h4M25 10h4M11 21h5M24 21h5M26.5 18.5v5" />
          </g>
        )}
        {id === "wl-brake" && (
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round">
            <circle cx="20" cy="20" r="9" />
            <path d="M9 12a14 14 0 0 0 0 16M31 12a14 14 0 0 1 0 16" />
            <path d="M20 15v6" />
            <circle cx="20" cy="24.5" r="1.2" fill={stroke} />
          </g>
        )}
        {id === "wl-airbag" && (
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="25" cy="11" r="2.8" />
            <path d="M24 16l-3 9h9M22 25l-4 7" />
            <circle cx="13" cy="17" r="5" />
          </g>
        )}
        {id === "wl-abs" && (
          <g fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round">
            <circle cx="20" cy="20" r="10" />
            <path d="M8 12a14 14 0 0 0 0 16M32 12a14 14 0 0 1 0 16" />
            <text x="20" y="23" textAnchor="middle" fontSize="8" fontWeight="bold" fill={stroke} stroke="none">
              ABS
            </text>
          </g>
        )}
        {id === "wl-engine" && (
          <g fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 13h11M18 13v3M10 19v8M10 23h3l2 4h11l3-3v-6l-3-2h-9l-2 3z" />
            <path d="M31 19v6" />
          </g>
        )}
        {id === "wl-tpms" && (
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 11c-3 3-3 14 2 18h12c5-4 5-15 2-18" />
            <path d="M14 29v3M20 29v3M26 29v3" />
            <path d="M20 14v7" />
            <circle cx="20" cy="24.5" r="1.2" fill={stroke} />
          </g>
        )}
        {id === "wl-fuel" && (
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="11" y="10" width="13" height="20" rx="2" />
            <path d="M14 14h7v5h-7zM9 30h17" />
            <path d="M24 14l4 3v9a2 2 0 0 1-4 0v-4" />
          </g>
        )}
        {id === "wl-preheat" && (
          <g fill="none" stroke={stroke} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 23h7c2 0 3-8 0-8s-1 8 2 8 3-8 0-8-1 8 2 8 3-8 0-8-1 8 2 8h7" />
          </g>
        )}
        {(id === "wl-dipped" || id === "wl-highbeam") && (
          <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11c5 0 8 4 8 9s-3 9-8 9v-18z" />
            {id === "wl-dipped" ? (
              <>
                <path d="M18 14l-9 3M18 20l-9 3M18 26l-9 3" />
              </>
            ) : (
              <>
                <path d="M18 14H8M18 20H8M18 26H8" />
              </>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}

export function BeninInfoView({
  checkedVehicleItems,
  onToggleChecklistItem,
}: BeninInfoViewProps) {
  const [tab, setTab] = useState<"permis" | "checklist" | "voyants" | "loi" | "ecoles">("permis");
  const [lightFilter, setLightFilter] = useState<"all" | WarningLightColor>("all");

  const groups: ("Extérieur" | "Intérieur & Poste" | "Documents & Secours")[] = [
    "Extérieur",
    "Intérieur & Poste",
    "Documents & Secours",
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Permis B & Réglementation au Bénin
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Vérifications pratiques, dispositions vérifiées de la loi n° 2026-18 et répertoire indicatif ANaTT.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {[
            { id: "permis" as const, label: "Permis B" },
            { id: "checklist" as const, label: `Vérifications (${checkedVehicleItems.length}/${VEHICLE_CHECKLIST.length})` },
            { id: "voyants" as const, label: "Voyants tableau de bord" },
            { id: "loi" as const, label: "Infractions & Loi 2026-18" },
            { id: "ecoles" as const, label: "Auto-écoles" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab === t.id
                  ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: PERMIS B */}
      {tab === "permis" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Ce que change la loi n° 2026-18
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Le Bénin s’est doté d’un nouveau Code de la route (loi n° 2026-18 du 10 novembre 2026) qui rend le permis obligatoire pour tous les véhicules à moteur, deux-roues motorisés compris, et introduit le permis à points.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Les modalités détaillées (âges, volumes d’heures, tarifs administratifs et calendrier d’épreuve) relèvent des décrets d’application et des auto-écoles agréées par l’ANaTT.
            </p>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Méthode de préparation efficace
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li>1. Lire un chapitre du cours puis valider ses 3 questions de synthèse.</li>
              <li>2. Réviser la catégorie de panneaux correspondante en mode Flashcards.</li>
              <li>3. Tester les priorités et distances dans le simulateur interactif.</li>
              <li>4. Enchaîner les séries en mode examen puis éliminer 100 % de « Mes erreurs ».</li>
              <li>5. Atteindre au moins 14/20 à l’examen blanc plusieurs fois de suite.</li>
            </ul>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Fautes éliminatoires typiques à l’épreuve pratique
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              À titre de repère comparatif (standard international / examen pratique), les comportements suivants entraînent une élimination immédiate :
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Franchir une ligne blanche continue",
                "Ne pas marquer l'arrêt complet au STOP ou au feu rouge",
                "S'engager dans un sens interdit",
                "Refuser la priorité à un piéton engagé ou mettre en danger",
              ].map((fault) => (
                <div
                  key={fault}
                  className="rounded-lg border border-red-200 bg-red-50/70 p-3.5 text-xs font-medium text-red-950 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200"
                >
                  {fault}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: VEHICLE INSPECTION CHECKLIST */}
      {tab === "checklist" && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Cochez chaque point de vérification intérieure, extérieure et documentaire avant de prendre la route ou de passer l’épreuve pratique.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {groups.map((grp) => (
              <section
                key={grp}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {grp}
                </h2>
                <div className="mt-4 space-y-3">
                  {VEHICLE_CHECKLIST.filter((item) => item.group === grp).map((item) => {
                    const checked = checkedVehicleItems.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleChecklistItem(item.id)}
                        className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border p-3 text-left transition-colors ${
                          checked
                            ? "border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30"
                            : "border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {item.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2B: VOYANTS TABLEAU DE BORD */}
      {tab === "voyants" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Témoins lumineux du tableau de bord
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Rouge = danger et arrêt immédiat · Orange = contrôle ou anomalie à vérifier · Vert / Bleu = feux en service.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "all" as const, label: "Tous (12)" },
                { id: "red" as const, label: "Rouges" },
                { id: "orange" as const, label: "Oranges" },
                { id: "green" as const, label: "Verts" },
                { id: "blue" as const, label: "Bleus" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setLightFilter(f.id)}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    lightFilter === f.id
                      ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {DASHBOARD_WARNING_LIGHTS.filter(
              (w) => lightFilter === "all" || w.color === lightFilter
            ).map((light) => {
              const urgencyClass =
                light.color === "red"
                  ? "text-red-700 dark:text-red-400"
                  : light.color === "orange"
                    ? "text-amber-700 dark:text-amber-400"
                    : light.color === "green"
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-sky-700 dark:text-sky-400";

              return (
                <div
                  key={light.id}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <WarningLightIcon id={light.id} color={light.color} />
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-semibold ${urgencyClass}`}>
                      {light.urgency}
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-white">
                      {light.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {light.meaning}
                    </p>
                    <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      <span className="font-semibold">Conduite à tenir :</span> {light.action}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CONTRAVENTIONS & LOI 2026-18 */}
      {tab === "loi" && (
        <div className="space-y-6">
          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-6 dark:border-amber-800 dark:bg-amber-950/30">
            <h2 className="font-display text-lg font-bold text-amber-950 dark:text-amber-200">
              Important : tarifs des contraventions non confirmés
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-amber-950/90 dark:text-amber-100/90">
              La loi n° 2026-18 du 10 novembre 2026 prévoit, à son article 118, qu’un décret pris en Conseil des ministres fixe la liste des contraventions et les peines applicables. En l’absence de confirmation de ce barème officiel complet dans les sources consultées au 1er décembre 2026, TROPTOP Code Bénin n’affiche aucun montant d’amende non vérifié. Exigez toujours un fondement légal et un reçu réglementaire.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Délits routiers cités par l’article 117
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Ces infractions sont qualifiées de délits (renvoi au Code pénal) et non de simples contraventions.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {BENIN_DELITS_ART117.map((delit) => (
                  <li key={delit} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                    <span>{delit}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Obligations clés dans la loi
                </h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                        <th className="py-2 pr-4 font-semibold">Obligation</th>
                        <th className="py-2 font-semibold">Référence</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {BENIN_OBLIGATIONS_TABLE.map((row) => (
                        <tr key={row.ref}>
                          <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-300">
                            {row.obligation}
                          </td>
                          <td className="py-2.5 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap dark:text-white">
                            {row.ref}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Sources officielles à consulter
                </h2>
                <div className="mt-3 flex flex-col gap-2 text-sm">
                  <a
                    href="https://legis.cdij.bj/ressources"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    Base officielle des textes de loi (LEGIS / CDIJ)
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://www.anatt.bj/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    Agence Nationale des Transports Terrestres (ANaTT)
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* TAB 4: AUTO-ECOLES */}
      {tab === "ecoles" && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Indépendance et vérification d’agrément
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              TROPTOP Code Bénin est une plateforme pédagogique indépendante. Aucune auto-école listée ici n’est partenaire ou sponsor. Avant toute inscription ou tout versement, vérifiez l’autorisation d’ouverture et la licence d’exploitation en cours de validité auprès de l’ANaTT.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <a
                href="https://simveb.anatt.bj/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                Annuaire public ANaTT (SIMVeB)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://sigpcb.anatt.bj/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                Portail SIGPCB de l’ANaTT
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENIN_AUTO_ECOLES.map((school) => (
              <div
                key={school.name}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {school.source}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  {school.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{school.city}</p>
                <p className="mt-3 font-mono text-xs font-medium text-slate-800 tabular-nums dark:text-slate-200">
                  {school.phone}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
