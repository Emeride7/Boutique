export type SignCategory =
  | "priorite"
  | "danger"
  | "interdiction"
  | "obligation"
  | "indication"
  | "services"
  | "direction"
  | "localisation"
  | "panonceau";

export interface RoadSign {
  id: string;
  code: string;
  category: SignCategory;
  name: string;
  explanation: string;
  imageUrl: string;
}

export const SIGN_CATEGORY_LABELS: Record<SignCategory, string> = {
  priorite: "Priorité",
  danger: "Danger",
  interdiction: "Interdiction",
  obligation: "Obligation",
  indication: "Indication",
  services: "Services",
  direction: "Direction",
  localisation: "Localisation",
  panonceau: "Panonceaux",
};

export const ROAD_SIGNS: RoadSign[] = [
  {
    "id": "AB4",
    "code": "AB4",
    "category": "priorite",
    "name": "STOP — arrêt obligatoire",
    "explanation": "Arrêt absolu obligatoire à la ligne d'arrêt. Vous ne repartez qu'après avoir cédé le passage à tous les usagers (véhicules, motos, vélos, piétons).",
    "imageUrl": "/src/assets/panneaux/AB4.png"
  },
  {
    "id": "AB3a",
    "code": "AB3a",
    "category": "priorite",
    "name": "Cédez le passage",
    "explanation": "Ralentissez et cédez le passage aux usagers de la route que vous vous apprêtez à croiser. L'arrêt n'est obligatoire que si nécessaire.",
    "imageUrl": "/src/assets/panneaux/AB3a.png"
  },
  {
    "id": "AB1",
    "code": "AB1",
    "category": "danger",
    "name": "Priorité à droite",
    "explanation": "À l'intersection, les véhicules venant de la droite sont prioritaires. Règle générale en agglomération sans signalisation.",
    "imageUrl": "/src/assets/panneaux/AB1.png"
  },
  {
    "id": "AB2",
    "code": "AB2",
    "category": "danger",
    "name": "Intersection avec une route prioritaire",
    "explanation": "Vous abordez une route dont les usagers sont prioritaires : cédez-leur le passage.",
    "imageUrl": "/src/assets/panneaux/AB2.png"
  },
  {
    "id": "AB6",
    "code": "AB6",
    "category": "priorite",
    "name": "Route prioritaire",
    "explanation": "Vous circulez sur une route prioritaire : à chaque croisement, vous passez avant les véhicules des routes secondaires.",
    "imageUrl": "/src/assets/panneaux/AB6.png"
  },
  {
    "id": "AB7",
    "code": "AB7",
    "category": "priorite",
    "name": "Fin de route prioritaire",
    "explanation": "Vous perdez la priorité : aux prochains croisements, la priorité à droite s'applique de nouveau.",
    "imageUrl": "/src/assets/panneaux/AB7.png"
  },
  {
    "id": "A1a",
    "code": "A1a",
    "category": "danger",
    "name": "Virage à droite",
    "explanation": "Un virage à droite se présente : ralentissez avant, restez à droite, ne coupez pas la trajectoire.",
    "imageUrl": "/src/assets/panneaux/A1a.png"
  },
  {
    "id": "A1b",
    "code": "A1b",
    "category": "danger",
    "name": "Virage à gauche",
    "explanation": "Un virage à gauche se présente : ralentissez et méfiez-vous des véhicules qui arrivent en sens inverse.",
    "imageUrl": "/src/assets/panneaux/A1b.png"
  },
  {
    "id": "A3a",
    "code": "A3a",
    "category": "danger",
    "name": "Chaussée rétrécie par la droite",
    "explanation": "La chaussée perd de la largeur côté droit : adaptez votre vitesse et laissez la place.",
    "imageUrl": "/src/assets/panneaux/A3a.png"
  },
  {
    "id": "A18",
    "code": "A18",
    "category": "danger",
    "name": "Circulation dans les deux sens",
    "explanation": "Vous entrez dans une chaussée à double sens : méfiez-vous des véhicules qui arrivent face à vous.",
    "imageUrl": "/src/assets/panneaux/A18.png"
  },
  {
    "id": "SIGN_10",
    "code": "",
    "category": "danger",
    "name": "Passage de piétons / zone piétonne",
    "explanation": "Des piétons traversent fréquemment : réduisez la vitesse et soyez prêt à vous arrêter.",
    "imageUrl": "/src/assets/panneaux/A13b.png"
  },
  {
    "id": "A13a",
    "code": "A13a",
    "category": "danger",
    "name": "Enfants (proximité d'école)",
    "explanation": "Zone fréquentée par des enfants : prudence maximale, vitesse réduite (30 km/h à l'approche des écoles au Bénin).",
    "imageUrl": "/src/assets/panneaux/A13a.png"
  },
  {
    "id": "A15a1",
    "code": "A15a1",
    "category": "danger",
    "name": "Passage d'animaux",
    "explanation": "Des animaux domestiques peuvent traverser la route : ralentissez et anticipez.",
    "imageUrl": "/src/assets/panneaux/A15a1.png"
  },
  {
    "id": "K2",
    "code": "K2",
    "category": "danger",
    "name": "Chantier / travaux",
    "explanation": "Zone de travaux : circulation perturbée, vitesse réduite, ouvriers et engins à proximité.",
    "imageUrl": "/src/assets/panneaux/K2.png"
  },
  {
    "id": "B14",
    "code": "B14",
    "category": "interdiction",
    "name": "Limitation de vitesse (60 km/h)",
    "explanation": "Vitesse maximale autorisée à partir de ce panneau, jusqu'au panneau de fin de limitation.",
    "imageUrl": "/src/assets/panneaux/B14-60.png"
  },
  {
    "id": "B33",
    "code": "B33",
    "category": "interdiction",
    "name": "Fin de limitation de vitesse",
    "explanation": "La limitation prend fin : adaptez votre vitesse à la réglementation générale (ex. 50 km/h en agglomération au Bénin).",
    "imageUrl": "/src/assets/panneaux/B33.png"
  },
  {
    "id": "B1",
    "code": "B1",
    "category": "interdiction",
    "name": "Sens interdit",
    "explanation": "Circulation interdite dans votre sens de marche. Pénétrer dans une voie à sens interdit est une infraction grave.",
    "imageUrl": "/src/assets/panneaux/B1.png"
  },
  {
    "id": "B3",
    "code": "B3",
    "category": "interdiction",
    "name": "Dépassement interdit",
    "explanation": "Interdit de dépasser les véhicules à moteur : vous pouvez seulement dépasser les motos et vélos à vitesse réduite selon la réglementation locale.",
    "imageUrl": "/src/assets/panneaux/B3.png"
  },
  {
    "id": "B2b",
    "code": "B2b",
    "category": "interdiction",
    "name": "Interdiction de tourner à droite",
    "explanation": "La manœuvre de tourner à droite est interdite à la prochaine intersection.",
    "imageUrl": "/src/assets/panneaux/B2b.png"
  },
  {
    "id": "B16",
    "code": "B16",
    "category": "interdiction",
    "name": "Usage du klaxon interdit",
    "explanation": "Avertissement sonore interdit (proximité d'hôpitaux, de zones résidentielles calmes…).",
    "imageUrl": "/src/assets/panneaux/B16.png"
  },
  {
    "id": "B0",
    "code": "B0",
    "category": "interdiction",
    "name": "Circulation interdite à tout véhicule",
    "explanation": "Accès interdit à tous les véhicules dans les deux sens (zone piétonne, rue fermée).",
    "imageUrl": "/src/assets/panneaux/B0.png"
  },
  {
    "id": "B21-1",
    "code": "B21-1",
    "category": "obligation",
    "name": "Direction obligatoire à droite",
    "explanation": "À la prochaine intersection, vous devez obligatoirement tourner à droite.",
    "imageUrl": "/src/assets/panneaux/B21-1.png"
  },
  {
    "id": "B21-2",
    "code": "B21-2",
    "category": "obligation",
    "name": "Direction obligatoire à gauche",
    "explanation": "À la prochaine intersection, vous devez obligatoirement tourner à gauche.",
    "imageUrl": "/src/assets/panneaux/B21-2.png"
  },
  {
    "id": "B21b",
    "code": "B21b",
    "category": "obligation",
    "name": "Passage obligatoire tout droit",
    "explanation": "Vous devez continuer tout droit : ni à droite, ni à gauche.",
    "imageUrl": "/src/assets/panneaux/B21b.png"
  },
  {
    "id": "SIGN_24",
    "code": "",
    "category": "obligation",
    "name": "Rond-point — sens giratoire",
    "explanation": "Vous devez tourner dans le sens des flèches (généralement anti-horaire) et céder le passage aux véhicules déjà engagés.",
    "imageUrl": "/src/assets/panneaux/B21-GIR.png"
  },
  {
    "id": "B21a1",
    "code": "B21a1",
    "category": "obligation",
    "name": "Contournement obligatoire par la droite",
    "explanation": "Vous devez passer à droite de l'îlot ou de l'obstacle.",
    "imageUrl": "/src/assets/panneaux/B21a1.png"
  },
  {
    "id": "B22a",
    "code": "B22a",
    "category": "obligation",
    "name": "Piste cyclable obligatoire",
    "explanation": "Les cyclistes doivent emprunter cette voie. En voiture : ne pas y circuler ni s'y garer.",
    "imageUrl": "/src/assets/panneaux/B22a.png"
  },
  {
    "id": "B25",
    "code": "B25",
    "category": "obligation",
    "name": "Vitesse minimale obligatoire (30 km/h)",
    "explanation": "Rouler à au moins 30 km/h : interdit aux véhicules trop lents sur cette section.",
    "imageUrl": "/src/assets/panneaux/B25.png"
  },
  {
    "id": "C12",
    "code": "C12",
    "category": "indication",
    "name": "Sens unique",
    "explanation": "La rue est à sens unique dans le sens de la flèche : dépassements et stationnement selon les règles locales.",
    "imageUrl": "/src/assets/panneaux/C12.png"
  },
  {
    "id": "C20a",
    "code": "C20a",
    "category": "indication",
    "name": "Passage piéton",
    "explanation": "Emplacement réservé à la traversée des piétons : s'arrêter dès qu'un piéton s'engage.",
    "imageUrl": "/src/assets/panneaux/C20a.png"
  },
  {
    "id": "C1a",
    "code": "C1a",
    "category": "indication",
    "name": "Stationnement autorisé",
    "explanation": "Zone de stationnement : respectez les panonceaux (durée, payant, réservé).",
    "imageUrl": "/src/assets/panneaux/C1a.png"
  },
  {
    "id": "SIGN_31",
    "code": "",
    "category": "indication",
    "name": "Voie express / autoroute",
    "explanation": "Accès réservé aux véhicules à moteur rapides : piétons, motos, engins agricoles et véhicules trop lents interdits.",
    "imageUrl": "/src/assets/panneaux/SC17.png"
  },
  {
    "id": "A1c",
    "code": "A1c",
    "category": "danger",
    "name": "Succession de virages",
    "explanation": "Plusieurs virages d’affilée (le premier à droite ici). Ralentissez ; un panonceau peut donner la longueur de la zone.",
    "imageUrl": "/src/assets/panneaux/A1c.png"
  },
  {
    "id": "A2b",
    "code": "A2b",
    "category": "danger",
    "name": "Ralentisseur",
    "explanation": "Surélévation de la chaussée, souvent près des piétons : réduisez votre vitesse.",
    "imageUrl": "/src/assets/panneaux/A2b.png"
  },
  {
    "id": "A2a",
    "code": "A2a",
    "category": "danger",
    "name": "Dos d’âne",
    "explanation": "Bosse sur la chaussée (le cassis est un creux). Adaptez la vitesse pour éviter les à-coups.",
    "imageUrl": "/src/assets/panneaux/A2a.png"
  },
  {
    "id": "A4",
    "code": "A4",
    "category": "danger",
    "name": "Chaussée particulièrement glissante",
    "explanation": "Pluie, verglas, gravillons : allongez les distances et évitez les freinages brusques.",
    "imageUrl": "/src/assets/panneaux/A4.png"
  },
  {
    "id": "A17",
    "code": "A17",
    "category": "danger",
    "name": "Annonce de feux tricolores",
    "explanation": "Des feux pourraient vous surprendre : soyez prêt à vous arrêter.",
    "imageUrl": "/src/assets/panneaux/A17.png"
  },
  {
    "id": "A21",
    "code": "A21",
    "category": "danger",
    "name": "Débouché de cyclistes",
    "explanation": "Des cyclistes ou cyclomotoristes peuvent déboucher de droite ou de gauche.",
    "imageUrl": "/src/assets/panneaux/A21.png"
  },
  {
    "id": "A15c",
    "code": "A15c",
    "category": "danger",
    "name": "Passage de cavaliers",
    "explanation": "Réduisez votre allure et gardez de la distance avec les chevaux.",
    "imageUrl": "/src/assets/panneaux/A15c.png"
  },
  {
    "id": "A19",
    "code": "A19",
    "category": "danger",
    "name": "Risque de chute de pierres",
    "explanation": "Des pierres peuvent tomber ou être déjà sur la chaussée.",
    "imageUrl": "/src/assets/panneaux/A19.png"
  },
  {
    "id": "A24",
    "code": "A24",
    "category": "danger",
    "name": "Vent latéral",
    "explanation": "Rafales possibles : tenez bien le volant et anticipez les écarts de trajectoire.",
    "imageUrl": "/src/assets/panneaux/A24.png"
  },
  {
    "id": "A8",
    "code": "A8",
    "category": "danger",
    "name": "Passage à niveau sans barrière",
    "explanation": "Ralentissez et vérifiez qu’aucun train n’arrive avant de vous engager.",
    "imageUrl": "/src/assets/panneaux/A8.png"
  },
  {
    "id": "A9",
    "code": "A9",
    "category": "danger",
    "name": "Traversée de voies de tramway",
    "explanation": "Les tramways sont prioritaires : restez vigilant et ralentissez.",
    "imageUrl": "/src/assets/panneaux/A9.png"
  },
  {
    "id": "A16",
    "code": "A16",
    "category": "danger",
    "name": "Descente dangereuse",
    "explanation": "Pente de 10 % : 10 m de dénivelé pour 100 m parcourus. Rétrogradez pour utiliser le frein moteur.",
    "imageUrl": "/src/assets/panneaux/A16.png"
  },
  {
    "id": "A14",
    "code": "A14",
    "category": "danger",
    "name": "Autres dangers",
    "explanation": "Danger non représenté par un pictogramme ; un panonceau en précise souvent la nature.",
    "imageUrl": "/src/assets/panneaux/A14.png"
  },
  {
    "id": "B7b",
    "code": "B7b",
    "category": "interdiction",
    "name": "Accès interdit à tous les véhicules",
    "explanation": "Cercle rouge vide : aucun véhicule ne peut passer.",
    "imageUrl": "/src/assets/panneaux/B7b.png"
  },
  {
    "id": "B6a1",
    "code": "B6a1",
    "category": "interdiction",
    "name": "Stationnement interdit",
    "explanation": "Fond bleu, une barre rouge : le stationnement est interdit, l’arrêt reste possible.",
    "imageUrl": "/src/assets/panneaux/B6a1.png"
  },
  {
    "id": "B6d",
    "code": "B6d",
    "category": "interdiction",
    "name": "Arrêt et stationnement interdits",
    "explanation": "Fond bleu, croix rouge : ni arrêt ni stationnement.",
    "imageUrl": "/src/assets/panneaux/B6d.png"
  },
  {
    "id": "B9a",
    "code": "B9a",
    "category": "interdiction",
    "name": "Accès interdit aux piétons",
    "explanation": "Les piétons ne peuvent pas emprunter cette voie.",
    "imageUrl": "/src/assets/panneaux/B9a.png"
  },
  {
    "id": "B9b",
    "code": "B9b",
    "category": "interdiction",
    "name": "Accès interdit aux cycles",
    "explanation": "Les cycles ne peuvent pas emprunter cette voie.",
    "imageUrl": "/src/assets/panneaux/B9b.png"
  },
  {
    "id": "B34",
    "code": "B34",
    "category": "interdiction",
    "name": "Fin d’interdiction de dépasser",
    "explanation": "Blanc barré de noir : le dépassement est de nouveau possible.",
    "imageUrl": "/src/assets/panneaux/B34.png"
  },
  {
    "id": "B26",
    "code": "B26",
    "category": "obligation",
    "name": "Chaînes à neige obligatoires",
    "explanation": "Chaînes sur au moins deux roues motrices (zones de montagne).",
    "imageUrl": "/src/assets/panneaux/B26.png"
  },
  {
    "id": "SIGN_59",
    "code": "",
    "category": "obligation",
    "name": "Sens giratoire obligatoire",
    "explanation": "Vous devez tourner dans le sens de circulation du rond-point.",
    "imageUrl": "/src/assets/panneaux/AB25.png"
  },
  {
    "id": "C13a",
    "code": "C13a",
    "category": "indication",
    "name": "Impasse",
    "explanation": "Rue sans issue.",
    "imageUrl": "/src/assets/panneaux/C13a.png"
  },
  {
    "id": "C1c",
    "code": "C1c",
    "category": "indication",
    "name": "Stationnement payant",
    "explanation": "Le stationnement est payant à cet endroit.",
    "imageUrl": "/src/assets/panneaux/C1c.png"
  },
  {
    "id": "CE15a",
    "code": "CE15a",
    "category": "services",
    "name": "Distribution de carburant",
    "explanation": "Station-service.",
    "imageUrl": "/src/assets/panneaux/CE15a.png"
  },
  {
    "id": "CE16",
    "code": "CE16",
    "category": "services",
    "name": "Restauration",
    "explanation": "Restaurant ou point de restauration.",
    "imageUrl": "/src/assets/panneaux/CE16.png"
  },
  {
    "id": "CE12",
    "code": "CE12",
    "category": "services",
    "name": "Toilettes publiques",
    "explanation": "Toilettes ouvertes au public.",
    "imageUrl": "/src/assets/panneaux/CE12.png"
  },
  {
    "id": "CE1",
    "code": "CE1",
    "category": "services",
    "name": "Poste de secours",
    "explanation": "Localise un poste de secours.",
    "imageUrl": "/src/assets/panneaux/CE1.png"
  },
  {
    "id": "M9e",
    "code": "M9e",
    "category": "services",
    "name": "Poste d’appel d’urgence",
    "explanation": "Permet d’alerter les secours (route, autoroute).",
    "imageUrl": "/src/assets/panneaux/M9e.png"
  },
  {
    "id": "M4n",
    "code": "M4n",
    "category": "services",
    "name": "Installations pour personnes à mobilité réduite",
    "explanation": "Équipements accessibles aux personnes à mobilité réduite.",
    "imageUrl": "/src/assets/panneaux/M4n.png"
  },
  {
    "id": "SIGN_70",
    "code": "",
    "category": "direction",
    "name": "Direction autoroutière",
    "explanation": "Panneau bleu : direction d’une autoroute.",
    "imageUrl": "/src/assets/panneaux/DIR_AUTO.png"
  },
  {
    "id": "SIGN_71",
    "code": "",
    "category": "direction",
    "name": "Itinéraire principal",
    "explanation": "Panneau vert : direction d’une grande agglomération.",
    "imageUrl": "/src/assets/panneaux/DIR_PRINC.png"
  },
  {
    "id": "SIGN_72",
    "code": "",
    "category": "direction",
    "name": "Itinéraire secondaire",
    "explanation": "Panneau blanc : localités proches ou itinéraires secondaires.",
    "imageUrl": "/src/assets/panneaux/DIR_SEC.png"
  },
  {
    "id": "K8",
    "code": "K8",
    "category": "direction",
    "name": "Déviation temporaire",
    "explanation": "Panneau jaune : signalisation temporaire.",
    "imageUrl": "/src/assets/panneaux/K8.png"
  },
  {
    "id": "EB10",
    "code": "EB10",
    "category": "localisation",
    "name": "Entrée d’agglomération",
    "explanation": "Fond blanc, bord rouge : les règles de l’agglomération s’appliquent (50 km/h).",
    "imageUrl": "/src/assets/panneaux/EB10.png"
  },
  {
    "id": "EB20",
    "code": "EB20",
    "category": "localisation",
    "name": "Sortie d’agglomération",
    "explanation": "Même panneau barré de rouge : fin des règles de l’agglomération.",
    "imageUrl": "/src/assets/panneaux/EB20.png"
  },
  {
    "id": "SIGN_76",
    "code": "",
    "category": "localisation",
    "name": "Localisation d’un site touristique",
    "explanation": "Panneau marron : site, parc, lieu-dit.",
    "imageUrl": "/src/assets/panneaux/LOC_TOUR.png"
  },
  {
    "id": "M1",
    "code": "M1",
    "category": "panonceau",
    "name": "Panonceau de distance",
    "explanation": "Indique la distance à laquelle s’applique ou se trouve le danger.",
    "imageUrl": "/src/assets/panneaux/M1.png"
  },
  {
    "id": "M9z",
    "code": "M9z",
    "category": "panonceau",
    "name": "Panonceau « verglas »",
    "explanation": "Complète le panneau de chaussée glissante.",
    "imageUrl": "/src/assets/panneaux/M9z.png"
  },
  {
    "id": "A1d",
    "code": "A1d",
    "category": "danger",
    "name": "Succession de virages (1er à gauche)",
    "explanation": "Annonce plusieurs virages rapprochés dont le premier tourne à gauche. Réduisez votre vitesse avant l'entrée.",
    "imageUrl": "/src/assets/panneaux/A1d.png"
  },
  {
    "id": "A3",
    "code": "A3",
    "category": "danger",
    "name": "Chaussée rétrécie",
    "explanation": "La largeur de la chaussée diminue des deux côtés. Adaptez votre vitesse et gardez vos distances.",
    "imageUrl": "/src/assets/panneaux/A3.png"
  },
  {
    "id": "A3b",
    "code": "A3b",
    "category": "danger",
    "name": "Chaussée rétrécie par la gauche",
    "explanation": "La voie se rétrécit sur le côté gauche. Surveillez les véhicules qui se rabattent.",
    "imageUrl": "/src/assets/panneaux/A3b.png"
  },
  {
    "id": "A6",
    "code": "A6",
    "category": "danger",
    "name": "Pont mobile",
    "explanation": "Annonce un pont mobile susceptible d'être ouvert à la navigation. Préparez-vous à vous arrêter.",
    "imageUrl": "/src/assets/panneaux/A6.png"
  },
  {
    "id": "A7",
    "code": "A7",
    "category": "danger",
    "name": "Passage à niveau avec barrières",
    "explanation": "Passage à niveau muni de barrières à fonctionnement manuel lors du passage des trains.",
    "imageUrl": "/src/assets/panneaux/A7.png"
  },
  {
    "id": "A15b",
    "code": "A15b",
    "category": "danger",
    "name": "Passage d'animaux sauvages",
    "explanation": "Zone exposée au passage d'animaux sauvages, surtout à l'aube et au crépuscule.",
    "imageUrl": "/src/assets/panneaux/A15b.png"
  },
  {
    "id": "A20",
    "code": "A20",
    "category": "danger",
    "name": "Débouché sur un quai ou une berge",
    "explanation": "La route longe ou aboutit directement à un plan d'eau sans protection continue.",
    "imageUrl": "/src/assets/panneaux/A20.png"
  },
  {
    "id": "A23",
    "code": "A23",
    "category": "danger",
    "name": "Aire de danger aérien",
    "explanation": "Proximité d'un aérodrome avec survol d'avions à basse altitude.",
    "imageUrl": "/src/assets/panneaux/A23.png"
  },
  {
    "id": "AB3b",
    "code": "AB3b",
    "category": "priorite",
    "name": "Cédez le passage à 150 m",
    "explanation": "Signal avancé annonçant un panneau Cédez-le-passage à 150 mètres.",
    "imageUrl": "/src/assets/panneaux/AB3b.png"
  },
  {
    "id": "AB5",
    "code": "AB5",
    "category": "priorite",
    "name": "STOP à 150 m",
    "explanation": "Signal avancé annonçant un arrêt obligatoire STOP à la distance indiquée.",
    "imageUrl": "/src/assets/panneaux/AB5.png"
  },
  {
    "id": "AB25",
    "code": "AB25",
    "category": "priorite",
    "name": "Carrefour à sens giratoire",
    "explanation": "Annonce un giratoire où les véhicules déjà engagés sur l'anneau sont prioritaires.",
    "imageUrl": "/src/assets/panneaux/AB25.png"
  },
  {
    "id": "B2a",
    "code": "B2a",
    "category": "interdiction",
    "name": "Interdiction de tourner à gauche",
    "explanation": "Il est interdit de tourner à gauche à la prochaine intersection.",
    "imageUrl": "/src/assets/panneaux/B2a.png"
  },
  {
    "id": "B2c",
    "code": "B2c",
    "category": "interdiction",
    "name": "Interdiction de faire demi-tour",
    "explanation": "Demi-tour interdit jusqu'à la prochaine intersection.",
    "imageUrl": "/src/assets/panneaux/B2c.png"
  },
  {
    "id": "B3a",
    "code": "B3a",
    "category": "interdiction",
    "name": "Dépassement interdit aux poids lourds (> 3,5 t)",
    "explanation": "Interdit aux véhicules de transport de marchandises > 3,5 t de dépasser.",
    "imageUrl": "/src/assets/panneaux/B3a.png"
  },
  {
    "id": "B4",
    "code": "B4",
    "category": "interdiction",
    "name": "Arrêt au poste de douane",
    "explanation": "Arrêt obligatoire au poste de douane.",
    "imageUrl": "/src/assets/panneaux/B4.png"
  },
  {
    "id": "B5a",
    "code": "B5a",
    "category": "interdiction",
    "name": "Arrêt au poste de gendarmerie",
    "explanation": "Arrêt obligatoire au contrôle de gendarmerie.",
    "imageUrl": "/src/assets/panneaux/B5a.png"
  },
  {
    "id": "B5b",
    "code": "B5b",
    "category": "interdiction",
    "name": "Arrêt au poste de police",
    "explanation": "Arrêt obligatoire au poste de police.",
    "imageUrl": "/src/assets/panneaux/B5b.png"
  },
  {
    "id": "B6b1",
    "code": "B6b1",
    "category": "interdiction",
    "name": "Entrée de zone à stationnement interdit",
    "explanation": "Le stationnement est interdit dans toute la zone jusqu'au panneau de sortie.",
    "imageUrl": "/src/assets/panneaux/B6b1.png"
  },
  {
    "id": "B7a",
    "code": "B7a",
    "category": "interdiction",
    "name": "Accès interdit aux véhicules à moteur (sauf cyclos)",
    "explanation": "Interdit aux voitures, camions et motos ; autorisé aux cyclomoteurs et cycles.",
    "imageUrl": "/src/assets/panneaux/B7a.png"
  },
  {
    "id": "B8",
    "code": "B8",
    "category": "interdiction",
    "name": "Accès interdit aux véhicules de marchandises",
    "explanation": "Interdit aux camions et véhicules affectés au transport de marchandises.",
    "imageUrl": "/src/assets/panneaux/B8.png"
  },
  {
    "id": "B9c",
    "code": "B9c",
    "category": "interdiction",
    "name": "Accès interdit aux véhicules à traction animale",
    "explanation": "Interdit aux charrettes et véhicules tirés par des animaux.",
    "imageUrl": "/src/assets/panneaux/B9c.png"
  },
  {
    "id": "B9f",
    "code": "B9f",
    "category": "interdiction",
    "name": "Accès interdit aux autobus",
    "explanation": "Accès interdit aux véhicules de transport en commun de personnes.",
    "imageUrl": "/src/assets/panneaux/B9f.png"
  },
  {
    "id": "B9g",
    "code": "B9g",
    "category": "interdiction",
    "name": "Accès interdit aux cyclomoteurs",
    "explanation": "Accès interdit aux deux-roues motorisés légers (≤ 50 cm³).",
    "imageUrl": "/src/assets/panneaux/B9g.png"
  },
  {
    "id": "B9h",
    "code": "B9h",
    "category": "interdiction",
    "name": "Accès interdit aux motocyclettes",
    "explanation": "Accès interdit aux motos et motocyclettes légères.",
    "imageUrl": "/src/assets/panneaux/B9h.png"
  },
  {
    "id": "B11",
    "code": "B11",
    "category": "interdiction",
    "name": "Limitation de largeur (2,5 m)",
    "explanation": "Accès interdit aux véhicules dont la largeur, chargement compris, dépasse 2,5 m.",
    "imageUrl": "/src/assets/panneaux/B11.png"
  },
  {
    "id": "B12",
    "code": "B12",
    "category": "interdiction",
    "name": "Limitation de hauteur (3,5 m)",
    "explanation": "Accès interdit aux véhicules dont la hauteur totale dépasse 3,5 m.",
    "imageUrl": "/src/assets/panneaux/B12.png"
  },
  {
    "id": "B13",
    "code": "B13",
    "category": "interdiction",
    "name": "Limitation de tonnage (5,5 t)",
    "explanation": "Accès interdit aux véhicules dont le poids total excède 5,5 tonnes.",
    "imageUrl": "/src/assets/panneaux/B13.png"
  },
  {
    "id": "B13a",
    "code": "B13a",
    "category": "interdiction",
    "name": "Limitation de charge par essieu (2,5 t)",
    "explanation": "Interdit aux véhicules pesant plus de 2,5 tonnes sur un essieu.",
    "imageUrl": "/src/assets/panneaux/B13a.png"
  },
  {
    "id": "B14-30",
    "code": "B14",
    "category": "interdiction",
    "name": "Limitation de vitesse à 30 km/h",
    "explanation": "Vitesse maximale autorisée : 30 km/h (abords d'écoles, hôpitaux, marchés au Bénin).",
    "imageUrl": "/src/assets/panneaux/B14-30.png"
  },
  {
    "id": "B14-50",
    "code": "B14",
    "category": "interdiction",
    "name": "Limitation de vitesse à 50 km/h",
    "explanation": "Vitesse maximale autorisée : 50 km/h (vitesse générale en agglomération au Bénin).",
    "imageUrl": "/src/assets/panneaux/B14-50.png"
  },
  {
    "id": "B14-90",
    "code": "B14",
    "category": "interdiction",
    "name": "Limitation de vitesse à 90 km/h",
    "explanation": "Vitesse maximale autorisée : 90 km/h (routes interurbaines au Bénin).",
    "imageUrl": "/src/assets/panneaux/B14-90.png"
  },
  {
    "id": "B15",
    "code": "B15",
    "category": "priorite",
    "name": "Cédez le passage au sens inverse",
    "explanation": "Passage étroit : vous devez céder le passage aux véhicules arrivant en face.",
    "imageUrl": "/src/assets/panneaux/B15.png"
  },
  {
    "id": "B17",
    "code": "B17",
    "category": "interdiction",
    "name": "Intervalle minimal obligatoire (70 m)",
    "explanation": "Interdiction de suivre le véhicule précédent à moins de la distance indiquée.",
    "imageUrl": "/src/assets/panneaux/B17.png"
  },
  {
    "id": "B21a2",
    "code": "B21a2",
    "category": "obligation",
    "name": "Contournement obligatoire par la gauche",
    "explanation": "Vous devez passer à gauche de l'îlot ou du terre-plein.",
    "imageUrl": "/src/assets/panneaux/B21a2.png"
  },
  {
    "id": "B21c1",
    "code": "B21c1",
    "category": "obligation",
    "name": "Direction obligatoire à la prochaine intersection : à droite",
    "explanation": "À la prochaine intersection, vous devez obligatoirement tourner à droite.",
    "imageUrl": "/src/assets/panneaux/B21c1.png"
  },
  {
    "id": "B21c2",
    "code": "B21c2",
    "category": "obligation",
    "name": "Direction obligatoire à la prochaine intersection : à gauche",
    "explanation": "À la prochaine intersection, vous devez obligatoirement tourner à gauche.",
    "imageUrl": "/src/assets/panneaux/B21c2.png"
  },
  {
    "id": "B21d1",
    "code": "B21d1",
    "category": "obligation",
    "name": "Tout droit ou à droite obligatoire",
    "explanation": "Seules les directions tout droit et à droite sont autorisées à la prochaine intersection.",
    "imageUrl": "/src/assets/panneaux/B21d1.png"
  },
  {
    "id": "B21d2",
    "code": "B21d2",
    "category": "obligation",
    "name": "Tout droit ou à gauche obligatoire",
    "explanation": "Seules les directions tout droit et à gauche sont autorisées à la prochaine intersection.",
    "imageUrl": "/src/assets/panneaux/B21d2.png"
  },
  {
    "id": "B21e",
    "code": "B21e",
    "category": "obligation",
    "name": "À droite ou à gauche obligatoire",
    "explanation": "Interdit d'aller tout droit : tournez obligatoirement à droite ou à gauche.",
    "imageUrl": "/src/assets/panneaux/B21e.png"
  },
  {
    "id": "B22b",
    "code": "B22b",
    "category": "obligation",
    "name": "Chemin obligatoire pour piétons",
    "explanation": "Chemin réservé aux piétons ; interdit aux autres usagers.",
    "imageUrl": "/src/assets/panneaux/B22b.png"
  },
  {
    "id": "B27a",
    "code": "B27a",
    "category": "obligation",
    "name": "Voie réservée aux transports en commun",
    "explanation": "Voie réservée aux autobus et services réguliers de transport en commun.",
    "imageUrl": "/src/assets/panneaux/B27a.png"
  },
  {
    "id": "B29",
    "code": "B29",
    "category": "obligation",
    "name": "Allumez vos feux (obligation)",
    "explanation": "Obligation d'allumer les feux de croisement (tunnel, zone sombre).",
    "imageUrl": "/src/assets/panneaux/B29.png"
  },
  {
    "id": "B30",
    "code": "B30",
    "category": "interdiction",
    "name": "Entrée d'une zone 30",
    "explanation": "Entrée d'une zone où la vitesse maximale est limitée à 30 km/h.",
    "imageUrl": "/src/assets/panneaux/B30.png"
  },
  {
    "id": "B31",
    "code": "B31",
    "category": "interdiction",
    "name": "Fin de toutes les interdictions",
    "explanation": "Met fin à toutes les interdictions précédemment signalées (vitesse, dépassement, klaxon…).",
    "imageUrl": "/src/assets/panneaux/B31.png"
  },
  {
    "id": "B35",
    "code": "B35",
    "category": "interdiction",
    "name": "Fin d'interdiction d'usage du klaxon",
    "explanation": "Met fin à l'interdiction d'utiliser l'avertisseur sonore.",
    "imageUrl": "/src/assets/panneaux/B35.png"
  },
  {
    "id": "B51",
    "code": "B51",
    "category": "interdiction",
    "name": "Sortie de zone 30",
    "explanation": "Fin de la zone limitée à 30 km/h.",
    "imageUrl": "/src/assets/panneaux/B51.png"
  },
  {
    "id": "B52",
    "code": "B52",
    "category": "indication",
    "name": "Entrée d'une zone de rencontre",
    "explanation": "Zone partagée où les piétons sont prioritaires et la vitesse est limitée à 20 km/h.",
    "imageUrl": "/src/assets/panneaux/B52.png"
  },
  {
    "id": "B53",
    "code": "B53",
    "category": "indication",
    "name": "Sortie d'une zone de rencontre",
    "explanation": "Fin de la zone de rencontre.",
    "imageUrl": "/src/assets/panneaux/B53.png"
  },
  {
    "id": "B54",
    "code": "B54",
    "category": "indication",
    "name": "Entrée d'aire piétonne",
    "explanation": "Zone réservée principalement aux piétons ; circulation motorisée très restreinte.",
    "imageUrl": "/src/assets/panneaux/B54.png"
  },
  {
    "id": "C5",
    "code": "C5",
    "category": "indication",
    "name": "Station de taxis",
    "explanation": "Arrêt et stationnement réservés aux taxis en service.",
    "imageUrl": "/src/assets/panneaux/C5.png"
  },
  {
    "id": "C6",
    "code": "C6",
    "category": "indication",
    "name": "Arrêt d'autobus",
    "explanation": "Emplacement réservé à l'arrêt des bus ; arrêt et stationnement interdits aux autres véhicules.",
    "imageUrl": "/src/assets/panneaux/C6.png"
  },
  {
    "id": "C8",
    "code": "C8",
    "category": "indication",
    "name": "Emplacement d'arrêt d'urgence",
    "explanation": "Zone aménagée sur l'accotement exclusivement pour les pannes ou urgences.",
    "imageUrl": "/src/assets/panneaux/C8.png"
  },
  {
    "id": "C18",
    "code": "C18",
    "category": "priorite",
    "name": "Priorité par rapport au sens inverse",
    "explanation": "Dans un passage étroit, vous avez la priorité sur les véhicules venant en sens inverse (flèche blanche).",
    "imageUrl": "/src/assets/panneaux/C18.png"
  },
  {
    "id": "AK3",
    "code": "AK3",
    "category": "danger",
    "name": "Chaussée rétrécie (temporaire)",
    "explanation": "Panneau jaune de chantier annonçant un rétrécissement temporaire de la chaussée.",
    "imageUrl": "/src/assets/panneaux/AK3.png"
  },
  {
    "id": "AK4",
    "code": "AK4",
    "category": "danger",
    "name": "Chaussée glissante (temporaire)",
    "explanation": "Signalisation temporaire annonçant une chaussée rendue glissante par des travaux.",
    "imageUrl": "/src/assets/panneaux/AK4.png"
  },
  {
    "id": "AK5",
    "code": "AK5",
    "category": "danger",
    "name": "Travaux",
    "explanation": "Annonce une zone de chantier : ralentissez et protégez le personnel au sol.",
    "imageUrl": "/src/assets/panneaux/AK5.png"
  },
  {
    "id": "AK17",
    "code": "AK17",
    "category": "danger",
    "name": "Feux tricolores temporaires",
    "explanation": "Annonce des feux de chantier réglant la circulation alternée.",
    "imageUrl": "/src/assets/panneaux/AK17.png"
  },
  {
    "id": "AK22",
    "code": "AK22",
    "category": "danger",
    "name": "Projection de gravillons",
    "explanation": "Ralentissez et augmentez les distances pour éviter les éclats de gravillons.",
    "imageUrl": "/src/assets/panneaux/AK22.png"
  },
  {
    "id": "AK30",
    "code": "AK30",
    "category": "danger",
    "name": "Risque de bouchon",
    "explanation": "Annonce un ralentissement ou une file de véhicules à l'arrêt : allumez les feux de détresse si nécessaire.",
    "imageUrl": "/src/assets/panneaux/AK30.png"
  },
  {
    "id": "AK31",
    "code": "AK31",
    "category": "danger",
    "name": "Accident",
    "explanation": "Signale un accident en aval : réduisez fortement votre allure et restez vigilant.",
    "imageUrl": "/src/assets/panneaux/AK31.png"
  },
  {
    "id": "K10",
    "code": "K10",
    "category": "direction",
    "name": "Signal manuel de circulation alternée",
    "explanation": "Palette rouge/verte manipulée par un agent de chantier : arrêt au rouge, passage au vert.",
    "imageUrl": "/src/assets/panneaux/K10.png"
  },
  {
    "id": "M4c",
    "code": "M4c",
    "category": "panonceau",
    "name": "Panonceau motocyclettes",
    "explanation": "Précise que le panneau au-dessus s'applique aux motocyclettes.",
    "imageUrl": "/src/assets/panneaux/M4c.png"
  },
  {
    "id": "M4d1",
    "code": "M4d1",
    "category": "panonceau",
    "name": "Panonceau cycles",
    "explanation": "Précise que la signalisation concerne les cyclistes.",
    "imageUrl": "/src/assets/panneaux/M4d1.png"
  },
  {
    "id": "M4f",
    "code": "M4f",
    "category": "panonceau",
    "name": "Panonceau tonnage (5,5 t)",
    "explanation": "La règle s'applique uniquement aux véhicules dépassant le tonnage indiqué.",
    "imageUrl": "/src/assets/panneaux/M4f.png"
  },
  {
    "id": "M4p",
    "code": "M4p",
    "category": "panonceau",
    "name": "Panonceau piétons",
    "explanation": "Précise que la règle s'applique aux piétons.",
    "imageUrl": "/src/assets/panneaux/M4p.png"
  },
  {
    "id": "M8a",
    "code": "M8a",
    "category": "panonceau",
    "name": "Panonceau d'application après le panneau",
    "explanation": "La prescription de stationnement/arrêt s'applique après le panneau.",
    "imageUrl": "/src/assets/panneaux/M8a.png"
  },
  {
    "id": "M9v1",
    "code": "M9v1",
    "category": "panonceau",
    "name": "Sauf cyclistes",
    "explanation": "Indique que l'interdiction (ex : sens interdit) ne s'applique pas aux vélos.",
    "imageUrl": "/src/assets/panneaux/M9v1.png"
  }
];
