export type Direction = "N" | "S" | "E" | "W";

export interface SimVehicle {
  id: string;
  label: string;
  color: string;
  from: Direction;
  intent: "straight" | "left" | "right";
  badge?: string;
}

export interface SimSign {
  arm: Direction;
  type: "stop" | "yield" | "priority" | "right_priority" | "roundabout" | "green_light" | "red_light" | "blinking_orange";
}

export interface IntersectionScenario {
  id: string;
  title: string;
  difficulty: "Essentiel" | "Intermédiaire" | "Piège fréquent";
  layout: "cross" | "roundabout";
  situation: string;
  vehicles: SimVehicle[];
  signs: SimSign[];
  hasAgentStopForNS?: boolean;
  correctOrder: string[][];
  explanation: string;
  lawRef: string;
}

export const INTERSECTION_SCENARIOS: IntersectionScenario[] = [
  {
    id: "sim-1",
    title: "Carrefour sans signalisation : priorité à droite",
    difficulty: "Essentiel",
    layout: "cross",
    situation:
      "Aucun panneau ni feu n'est installé à cette intersection. Trois véhicules arrivent simultanément pour continuer tout droit.",
    vehicles: [
      { id: "A", label: "Voiture A (Sud)", color: "#0284C7", from: "S", intent: "straight" },
      { id: "B", label: "Voiture B (Est)", color: "#D97706", from: "E", intent: "straight" },
      { id: "C", label: "Voiture C (Nord)", color: "#059669", from: "N", intent: "straight" },
    ],
    signs: [],
    correctOrder: [["C", "B", "A"]],
    explanation:
      "En l'absence de panneau, la priorité à droite s'applique. La voiture C (Nord) n'a personne à sa droite (l'Ouest est libre) : C passe en premier. Ensuite la voiture B (Est) a sa droite (Nord) libérée par C : B passe en deuxième. Enfin A (Sud) passe en dernier.",
    lawRef: "Chapitre 2 · Règle générale d'intersection",
  },
  {
    id: "sim-2",
    title: "Panneau STOP face à une route prioritaire",
    difficulty: "Essentiel",
    layout: "cross",
    situation:
      "La voie Est-Ouest est marquée « Route prioritaire » (losange jaune). Le véhicule A arrive du Sud face à un panneau STOP.",
    vehicles: [
      { id: "A", label: "Voiture A (STOP)", color: "#DC2626", from: "S", intent: "straight" },
      { id: "B", label: "Voiture B (Route prio)", color: "#0284C7", from: "E", intent: "straight" },
      { id: "C", label: "Moto C (Route prio)", color: "#059669", from: "W", intent: "straight" },
    ],
    signs: [
      { arm: "S", type: "stop" },
      { arm: "E", type: "priority" },
      { arm: "W", type: "priority" },
    ],
    correctOrder: [
      ["B", "C", "A"],
      ["C", "B", "A"],
    ],
    explanation:
      "Les usagers B et C circulent sur l'axe prioritaire et passent ensemble ou l'un avant l'autre (leurs trajectoires parallèles ne se croisent pas). Le véhicule A doit marquer un arrêt complet au STOP et ne repartir qu'une fois la voie libre.",
    lawRef: "Chapitre 2 · Panneau AB4 (STOP) et AB6",
  },
  {
    id: "sim-3",
    title: "Deux véhicules face à face : virage à gauche",
    difficulty: "Piège fréquent",
    layout: "cross",
    situation:
      "A et B arrivent face à face sur une route prioritaire (A va tout droit, B veut tourner à gauche). C attend au Cédez-le-passage.",
    vehicles: [
      { id: "A", label: "Voiture A (Tout droit)", color: "#0284C7", from: "S", intent: "straight" },
      { id: "B", label: "Voiture B (Tourne à gauche)", color: "#D97706", from: "N", intent: "left" },
      { id: "C", label: "Voiture C (Cédez)", color: "#64748B", from: "E", intent: "straight" },
    ],
    signs: [
      { arm: "S", type: "priority" },
      { arm: "N", type: "priority" },
      { arm: "E", type: "yield" },
    ],
    correctOrder: [["A", "B", "C"]],
    explanation:
      "A et B sont tous deux sur la route prioritaire (avant C). Comme B tourne à gauche, il coupe la trajectoire de A qui arrive en face et va tout droit : B doit donc céder le passage à A. C passe en dernier après le Cédez-le-passage.",
    lawRef: "Chapitre 2 · Règle du tourne-à-gauche",
  },
  {
    id: "sim-4",
    title: "Sens giratoire (Rond-point)",
    difficulty: "Essentiel",
    layout: "roundabout",
    situation:
      "La voiture B circule déjà dans l'anneau du rond-point. Les voitures A (Sud) et C (Est) souhaitent s'y engager avec un panneau Cédez-le-passage.",
    vehicles: [
      { id: "B", label: "Voiture B (Dans l'anneau)", color: "#059669", from: "N", intent: "straight" },
      { id: "A", label: "Voiture A (Entrée Sud)", color: "#0284C7", from: "S", intent: "straight" },
      { id: "C", label: "Voiture C (Entrée Est)", color: "#D97706", from: "E", intent: "straight" },
    ],
    signs: [
      { arm: "S", type: "roundabout" },
      { arm: "E", type: "roundabout" },
    ],
    correctOrder: [
      ["B", "C", "A"],
      ["B", "A", "C"],
    ],
    explanation:
      "Dans un sens giratoire, priorité absolue aux véhicules déjà engagés sur l'anneau (B passe en premier). Ensuite A et C peuvent s'engager selon leur créneau disponible sans couper la route à l'anneau.",
    lawRef: "Chapitre 2 · Carrefour à sens giratoire",
  },
  {
    id: "sim-5",
    title: "Véhicule d'urgence (sirène + gyrophare) au feu rouge",
    difficulty: "Piège fréquent",
    layout: "cross",
    situation:
      "La voiture A a le feu vert. Une ambulance (B) arrive de l'Est avec gyrophare et sirène activés alors que son feu est rouge.",
    vehicles: [
      { id: "A", label: "Voiture A (Feu vert)", color: "#0284C7", from: "S", intent: "straight" },
      { id: "B", label: "Ambulance B (Urgence)", color: "#DC2626", from: "E", intent: "straight", badge: "URGENCE" },
      { id: "C", label: "Voiture C (Feu rouge)", color: "#64748B", from: "W", intent: "straight" },
    ],
    signs: [
      { arm: "S", type: "green_light" },
      { arm: "E", type: "red_light" },
      { arm: "W", type: "red_light" },
    ],
    correctOrder: [["B", "A", "C"]],
    explanation:
      "Les véhicules d'intérêt général prioritaires (ambulance, pompiers, police) utilisant leurs avertisseurs sonores et lumineux ont priorité absolue même face à un feu vert adverse. A doit dégager et laisser passer B en premier, puis A passe au vert, et C attend le passage au vert.",
    lawRef: "Chapitre 2 · Véhicules prioritaires en intervention",
  },
  {
    id: "sim-6",
    title: "Agent de circulation face à un feu vert",
    difficulty: "Piège fréquent",
    layout: "cross",
    situation:
      "Le feu est vert pour l'axe Nord-Sud (A), mais l'agent au centre du carrefour présente les bras tendus pour bloquer l'axe Nord-Sud et autoriser l'axe Est-Ouest (B).",
    vehicles: [
      { id: "A", label: "Voiture A (Feu vert, agent stop)", color: "#0284C7", from: "S", intent: "straight" },
      { id: "B", label: "Voiture B (Feu rouge, agent passe)", color: "#059669", from: "E", intent: "straight" },
    ],
    signs: [
      { arm: "S", type: "green_light" },
      { arm: "E", type: "red_light" },
    ],
    hasAgentStopForNS: true,
    correctOrder: [["B", "A"]],
    explanation:
      "Règle hiérarchique absolue : Agent > Feux > Panneaux > Marquage. Même si le feu est vert pour A, l'injonction de l'agent prime et autorise B tout en arrêtant A.",
    lawRef: "Chapitre 1 & 2 · Hiérarchie de la signalisation",
  },
  {
    id: "sim-7",
    title: "Feu orange clignotant + panneau Cédez-le-passage",
    difficulty: "Intermédiaire",
    layout: "cross",
    situation:
      "Les feux tricolores sont en panne (orange clignotant). Des panneaux restent en place : A est sur la route prioritaire, B et C ont un Cédez-le-passage.",
    vehicles: [
      { id: "A", label: "Voiture A (Losange prioritaire)", color: "#059669", from: "S", intent: "straight" },
      { id: "B", label: "Voiture B (Cédez)", color: "#D97706", from: "E", intent: "straight" },
      { id: "C", label: "Voiture C (Cédez)", color: "#0284C7", from: "W", intent: "straight" },
    ],
    signs: [
      { arm: "S", type: "priority" },
      { arm: "E", type: "yield" },
      { arm: "W", type: "yield" },
      { arm: "N", type: "blinking_orange" },
    ],
    correctOrder: [
      ["A", "B", "C"],
      ["A", "C", "B"],
    ],
    explanation:
      "Lorsque les feux clignotent à l'orange, il faut lire les panneaux situés en dessous. Ici A est sur l'axe prioritaire : il passe en premier. B et C passent ensuite après avoir cédé le passage.",
    lawRef: "Chapitre 3 · Feux orange clignotant",
  },
];

export interface ChecklistItem {
  id: string;
  group: "Extérieur" | "Intérieur & Poste" | "Documents & Secours";
  title: string;
  detail: string;
}

export const VEHICLE_CHECKLIST: ChecklistItem[] = [
  {
    id: "chk-1",
    group: "Extérieur",
    title: "État et pression des 4 pneumatiques",
    detail: "Profondeur des sculptures ≥ 1,6 mm (vérifier le témoin d'usure), absence de hernie ou coupure sur les flancs.",
  },
  {
    id: "chk-2",
    group: "Extérieur",
    title: "Feux avant et arrière propres et fonctionnels",
    detail: "Feux de position, croisement, route, stop, clignotants et feux de détresse en parfait état.",
  },
  {
    id: "chk-3",
    group: "Extérieur",
    title: "Vitrage, essuie-glaces et plaques d'immatriculation",
    detail: "Pare-brise propre sans fissure gênant la vision ; plaques lisibles et fixées.",
  },
  {
    id: "chk-4",
    group: "Intérieur & Poste",
    title: "Réglage siège, appuie-tête et rétroviseurs",
    detail: "Régler d'abord l'assise et le dossier, puis l'appuie-tête (haut au niveau du sommet du crâne) et les 3 rétroviseurs.",
  },
  {
    id: "chk-5",
    group: "Intérieur & Poste",
    title: "Ceinture de sécurité pour tous les passagers",
    detail: "Vérifier que chaque occupant est attaché avant de démarrer (obligation légale Art. 14).",
  },
  {
    id: "chk-6",
    group: "Intérieur & Poste",
    title: "Témoins lumineux du tableau de bord",
    detail: "Aucun voyant rouge allumé moteur tournant (pression d'huile, batterie, freins, température).",
  },
  {
    id: "chk-7",
    group: "Documents & Secours",
    title: "Documents obligatoires à bord (Art. 21)",
    detail: "Permis de conduire valide, carte grise, attestation d'assurance en cours, certificat de visite technique.",
  },
  {
    id: "chk-8",
    group: "Documents & Secours",
    title: "Équipements de sécurité et d'urgence",
    detail: "Triangle de présignalisation, gilet réfléchissant accessible, roue de secours ou kit anti-crevaison, extincteur selon véhicule.",
  },
];

export const BENIN_DELITS_ART117 = [
  "Conduite avec une alcoolémie ≥ 0,8 g/L de sang (ou ≥ 0,40 mg/L d'air expiré).",
  "Excès de vitesse ≥ 50 km/h au-dessus de la limitation autorisée.",
  "Conduite sous l'empire de stupéfiants ou refus de se soumettre au dépistage.",
  "Conduite avec alcoolémie positive après consommation de stupéfiants.",
  "Conduite sans permis réglementaire ou avec un permis non réglementaire.",
  "Conduite malgré une décision judiciaire définitive de suspension ou d'annulation du permis.",
  "Conduite sans attestation d'assurance valide.",
  "Conduite sans certificat de visite technique à jour.",
  "Refus d'obtempérer exposant autrui à un risque de mort ou de blessures.",
  "Entrave à l'immobilisation ou à la mise en fourrière d'un véhicule.",
  "Délit de fuite pour tenter d'échapper à sa responsabilité après un accident.",
  "Blessures involontaires ou homicide involontaire commis à l'occasion de la conduite.",
];

export const BENIN_OBLIGATIONS_TABLE = [
  { obligation: "Ne pas conduire en état alcoolique ou sous stupéfiants", ref: "Article 9" },
  { obligation: "Port du casque pour conducteur et passagers de deux-roues motorisés", ref: "Article 13" },
  { obligation: "Port de la ceinture de sécurité et dispositif de retenue enfant", ref: "Article 14" },
  { obligation: "Interdiction du téléphone tenu en main ou d'un écran vidéo en conduisant", ref: "Article 15" },
  { obligation: "Présentation immédiate des documents obligatoires lors d'un contrôle", ref: "Article 21" },
  { obligation: "Respect des limitations de vitesse et adaptation aux circonstances", ref: "Articles 22 à 24" },
];

export const BENIN_AUTO_ECOLES = [
  {
    name: "Auto-école Le Magnificat",
    city: "Cotonou",
    phone: "(+229) 21 33 23 83 / 95 96 44 28",
    source: "Annuaire public ANaTT",
  },
  {
    name: "Auto-école La Prudence",
    city: "Cotonou",
    phone: "(+229) 21 33 92 69 / 90 90 43 95",
    source: "Annuaire public ANaTT",
  },
  {
    name: "Auto-école Le Rédempteur",
    city: "Cotonou",
    phone: "(+229) 21 32 20 59 / 90 90 37 04",
    source: "Annuaire public ANaTT",
  },
  {
    name: "Auto-école Le Bonheur",
    city: "Cotonou",
    phone: "(+229) 21 31 61 46",
    source: "Annuaire public ANaTT",
  },
  {
    name: "Auto-école Saint Charbel",
    city: "Gbèdjromèdé, Cotonou",
    phone: "(+229) 01 21 32 18 74",
    source: "Annuaire professionnel",
  },
  {
    name: "Auto-école Sainte Thérèse",
    city: "Vodjè, Cotonou",
    phone: "(+229) 01 67 53 11 70",
    source: "Annuaire professionnel",
  },
  {
    name: "Auto-école Djibula",
    city: "Godomey Gare, Cotonou",
    phone: "(+229) 01 96 16 18 82",
    source: "Annuaire professionnel",
  },
  {
    name: "Auto-école Eloimé Conduite",
    city: "Cité Victoire, Abomey-Calavi",
    phone: "(+229) 01 95 25 49 81",
    source: "Annuaire professionnel",
  },
  {
    name: "Auto-école Éco-Conduite",
    city: "Saint-Michel, Cotonou",
    phone: "(+229) 01 94 48 88 88",
    source: "Annuaire professionnel",
  },
];

export type WarningLightColor = "red" | "orange" | "green" | "blue";

export interface DashboardWarningLight {
  id: string;
  name: string;
  color: WarningLightColor;
  urgency: string;
  meaning: string;
  action: string;
}

export const DASHBOARD_WARNING_LIGHTS: DashboardWarningLight[] = [
  {
    id: "wl-oil",
    name: "Pression d'huile moteur",
    color: "red",
    urgency: "Arrêt immédiat",
    meaning: "Niveau d'huile insuffisant ou chute de pression de lubrification.",
    action: "Coupez le moteur dès que possible en sécurité et contrôlez le niveau d'huile à froid.",
  },
  {
    id: "wl-temp",
    name: "Température du liquide de refroidissement",
    color: "red",
    urgency: "Arrêt immédiat",
    meaning: "Surchauffe du moteur ou manque de liquide de refroidissement.",
    action: "Arrêtez le véhicule, coupez le moteur et n'ouvrez jamais le vase d'expansion à chaud.",
  },
  {
    id: "wl-battery",
    name: "Charge batterie / Alternateur",
    color: "red",
    urgency: "Arrêt rapide",
    meaning: "La batterie ne se recharge plus (défaut d'alternateur ou courroie cassée).",
    action: "Limitez les équipements électriques et faites contrôler rapidement avant la panne totale.",
  },
  {
    id: "wl-brake",
    name: "Frein de parking / Niveau liquide de frein",
    color: "red",
    urgency: "Arrêt immédiat si frein desserré",
    meaning: "Frein à main resté serré ou chute critique du liquide de freinage.",
    action: "Si le voyant reste allumé frein à main baissé, immobilisez le véhicule et appelez un dépanneur.",
  },
  {
    id: "wl-airbag",
    name: "Défaut Airbag / Prétensionneurs",
    color: "orange",
    urgency: "Contrôle rapide",
    meaning: "Anomalie du système de coussins gonflables ou airbag passager désactivé volontairement.",
    action: "Vérifiez la clé de désactivation (siège bébé à l'avant) ou faites diagnostiquer le système.",
  },
  {
    id: "wl-abs",
    name: "Système antiblocage ABS",
    color: "orange",
    urgency: "Contrôle rapide",
    meaning: "L'ABS est hors service : les roues peuvent se bloquer lors d'un freinage d'urgence.",
    action: "Le freinage classique reste actif, mais adaptez votre vitesse et consultez un garage.",
  },
  {
    id: "wl-engine",
    name: "Anomalie moteur / Antipollution",
    color: "orange",
    urgency: "Contrôle rapide",
    meaning: "Défaillance détectée sur l'injection, l'allumage ou le système antipollution.",
    action: "Roulez modérément vers un garage ; s'il clignote, arrêtez-vous rapidement pour protéger le moteur.",
  },
  {
    id: "wl-tpms",
    name: "Pression des pneumatiques",
    color: "orange",
    urgency: "Vérification pression",
    meaning: "Sous-gonflage détecté sur au moins un pneu ou crevaison lente.",
    action: "Contrôlez et ajustez la pression des 4 pneus à froid dès que possible.",
  },
  {
    id: "wl-fuel",
    name: "Réserve de carburant",
    color: "orange",
    urgency: "Ravitaillement proche",
    meaning: "Le réservoir approche de la réserve (environ 50 à 70 km d'autonomie restante).",
    action: "Faites le plein rapidement pour éviter la panne sèche et l'encrassement du circuit.",
  },
  {
    id: "wl-preheat",
    name: "Préchauffage (moteur diesel)",
    color: "orange",
    urgency: "Attendre l'extinction",
    meaning: "Les bougies de préchauffage chauffent la chambre de combustion avant démarrage.",
    action: "Attendez qu'il s'éteigne avant de tourner la clé ; s'il clignote en roulant, défaut moteur.",
  },
  {
    id: "wl-dipped",
    name: "Feux de croisement",
    color: "green",
    urgency: "Information active",
    meaning: "Les feux de croisement (codes) éclairent jusqu'à 30 m sans éblouir.",
    action: "Obligatoires de nuit lorsque vous croisez ou suivez un usager, en tunnel ou par pluie/brouillard.",
  },
  {
    id: "wl-highbeam",
    name: "Feux de route (pleins phares)",
    color: "blue",
    urgency: "Attention à l'éblouissement",
    meaning: "Les feux de route éclairent à au moins 100 m sur route non éclairée.",
    action: "Repassez en feux de croisement dès qu'un véhicule arrive en face ou vous précède.",
  },
];

