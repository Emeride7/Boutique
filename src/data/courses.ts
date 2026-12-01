export interface CourseSection {
  title: string;
  items: string[];
  note?: string;
}

export interface ChapterQuizQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface CourseChapter {
  id: string;
  number: string;
  title: string;
  durationMin: number;
  summary: string[];
  sections: CourseSection[];
  relatedSignCategories?: string[];
  miniQuiz: ChapterQuizQuestion[];
}

export const COURSE_CHAPTERS: CourseChapter[] = [
  {
    id: "ch-00",
    number: "00",
    title: "Le nouveau Code de la route du Bénin (loi n° 2026-18)",
    durationMin: 6,
    summary: [
      "Adoptée le 26 octobre 2026 par l’Assemblée nationale et promulguée le 10 novembre 2026, la loi n° 2026-18 compte 122 articles et remplace le texte de 1956.",
      "Elle instaure le permis à points, généralise le permis aux deux-roues motorisés et qualifie 14 comportements graves de délits routiers.",
      "Limitations repères : 30 km/h aux abords des écoles, 50 km/h en agglomération, 90 km/h hors agglomération pour les véhicules légers.",
    ],
    sections: [
      {
        title: "Repères de vitesse",
        items: [
          "50 km/h : vitesse maximale générale en agglomération.",
          "30 km/h : aux abords des écoles (et zones sensibles : hôpitaux, marchés).",
          "90 km/h : hors agglomération pour les véhicules légers.",
        ],
      },
      {
        title: "Les 14 délits routiers (extraits de l'article 117)",
        items: [
          "Alcoolémie égale ou supérieure à 0,8 g/L de sang (ou 0,40 mg/L d'air expiré).",
          "Conduite sous l'empire de stupéfiants ou refus de dépistage.",
          "Excès de vitesse de 50 km/h ou plus au-dessus de la limite autorisée.",
          "Conduite sans permis réglementaire, sans assurance valide ou sans visite technique à jour.",
          "Délit de fuite, refus d'obtempérer mettant autrui en danger, blessures ou homicide involontaires.",
        ],
      },
      {
        title: "Autres obligations majeures",
        items: [
          "Ceinture de sécurité obligatoire pour tous les occupants équipés (Art. 14).",
          "Port du casque obligatoire pour conducteur et passagers de deux-roues motorisés (Art. 13).",
          "Permis obligatoire pour les deux-roues motorisés et mise en place du permis à points.",
          "Interdiction de tenir un téléphone mobile ou de consulter un écran vidéo en conduisant (Art. 15).",
          "Dépistage systématique après tout accident de la circulation.",
        ],
        note: "Les décrets d’application fixent les modalités pratiques et barèmes détaillés : vérifiez les mises à jour sur LEGIS/CDIJ et auprès de l'ANaTT.",
      },
    ],
    miniQuiz: [
      {
        id: "mq-00-1",
        question: "Combien d'articles compte la loi n° 2026-18 du 10 novembre 2026 ?",
        options: ["56 articles", "92 articles", "122 articles", "180 articles"],
        answerIndex: 2,
        explanation: "La loi n° 2026-18 comporte 122 articles et remplace l'ancien texte de 1956.",
      },
      {
        id: "mq-00-2",
        question: "Quelle est la vitesse maximale aux abords des écoles selon la loi 2026-18 ?",
        options: ["20 km/h", "30 km/h", "40 km/h", "50 km/h"],
        answerIndex: 1,
        explanation: "La vitesse est abaissée à 30 km/h aux abords des écoles.",
      },
      {
        id: "mq-00-3",
        question: "À partir de quel taux d'alcool dans le sang la conduite devient-elle un délit routier ?",
        options: ["0,2 g/L", "0,5 g/L", "0,8 g/L", "1,2 g/L"],
        answerIndex: 2,
        explanation: "L'article 117 qualifie de délit la conduite à partir de 0,8 g/L de sang (0,40 mg/L d'air expiré).",
      },
    ],
  },
  {
    id: "ch-01",
    number: "01",
    title: "La signalisation verticale",
    durationMin: 7,
    summary: [
      "Panneaux de danger (triangles à bord rouge) : annoncés avant le danger (50 m en ville, 150 m hors agglomération).",
      "Panneaux d'interdiction (ronds à bord rouge) : limitation de vitesse, sens interdit, dépassement interdit.",
      "Panneaux d'obligation (ronds bleus) : direction, voie réservée ou vitesse minimale imposée.",
      "Panneaux d'indication (carrés/rectangles bleus, verts ou blancs) : renseignent sans obliger ni interdire.",
    ],
    relatedSignCategories: ["danger", "interdiction", "obligation", "indication", "panonceau"],
    sections: [
      {
        title: "Les 4 grandes familles de panneaux",
        items: [
          "Danger (A) : triangle à bord rouge, fond blanc. Placé avant le danger, d'autant plus loin que la vitesse est élevée.",
          "Interdiction (B) : rond à bord rouge. Valable dès le panneau jusqu'au panneau de fin d'interdiction ou la prochaine intersection.",
          "Obligation (B) : rond bleu. Impose une direction, une voie réservée ou un équipement.",
          "Indication (C) : carré ou rectangle bleu/vert. Informe sur les services, sens uniques ou directions.",
        ],
      },
      {
        title: "Reconnaître vite grâce aux formes et couleurs",
        items: [
          "Formes : triangle = danger ; octogone = STOP ; pointe en bas = cédez le passage ; losange = route prioritaire ; rond = prescription.",
          "Couleurs : rouge = interdiction ou danger ; bleu = obligation ou indication ; jaune = signalisation temporaire (chantier).",
        ],
      },
      {
        title: "Panonceaux et hiérarchie",
        items: [
          "Les panonceaux placés sous un panneau précisent la distance, l'étendue, la catégorie concernée ou un risque particulier (verglas, pluie).",
          "Hiérarchie en cas de contradiction : Agent de circulation > Feux tricolores > Panneaux > Marquage au sol.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-01-1",
        question: "Quelle forme identifie systématiquement un panneau de danger ?",
        options: ["Un cercle bleu", "Un triangle pointe en haut à bord rouge", "Un carré bleu", "Un octogone rouge"],
        answerIndex: 1,
        explanation: "Les panneaux de danger (famille A) sont des triangles pointe en haut bordés de rouge.",
      },
      {
        id: "mq-01-2",
        question: "En présence d'un feu vert et d'un agent qui vous fait signe de vous arrêter, que faites-vous ?",
        options: ["Je passe car le feu est vert", "Je m'arrête sur ordre de l'agent", "Je klaxonne et j'avance", "J'applique la priorité à droite"],
        answerIndex: 1,
        explanation: "Les injonctions d'un agent de la circulation priment toujours sur les feux, panneaux et marquages.",
      },
      {
        id: "mq-01-3",
        question: "Quelle couleur signale une déviation ou un chantier temporaire ?",
        options: ["Bleu", "Vert", "Jaune", "Marron"],
        answerIndex: 2,
        explanation: "La couleur jaune est réservée à la signalisation temporaire (travaux, déviations).",
      },
    ],
  },
  {
    id: "ch-02",
    number: "02",
    title: "Les règles de priorité",
    durationMin: 8,
    summary: [
      "Priorité à droite : règle générale à toute intersection dépourvue de signalisation.",
      "Panneau STOP : arrêt absolu à la ligne, puis céder le passage à tous les usagers.",
      "Cédez le passage : ralentir et laisser passer sans arrêt obligatoire si la voie est libre.",
      "Véhicules d'urgence (gyrophare + sirène) et piétons engagés : toujours prioritaires.",
    ],
    relatedSignCategories: ["priorite"],
    sections: [
      {
        title: "Ordre de priorité aux intersections",
        items: [
          "1. Agent de la circulation : ses gestes annulent feux et panneaux.",
          "2. Feux tricolores en fonctionnement normal.",
          "3. Panneaux de priorité (STOP, Cédez le passage, Route prioritaire).",
          "4. Priorité à droite (règle par défaut sans signalisation ou feu orange clignotant).",
        ],
      },
      {
        title: "STOP, Cédez le passage et Rond-point",
        items: [
          "STOP : arrêt complet obligatoire à la ligne d'arrêt (même si la route semble déserte). Contrôler droite, gauche, puis droite.",
          "Cédez le passage : vous devez laisser passer les véhicules sur la route croisée sans jamais les obliger à freiner.",
          "Sens giratoire : cédez le passage aux véhicules déjà engagés sur l'anneau ; activez le clignotant droit avant de sortir.",
        ],
      },
      {
        title: "Usagers vulnérables et véhicules prioritaires",
        items: [
          "Piétons : tout piéton engagé ou manifestant l'intention de traverser sur un passage piéton est prioritaire.",
          "Deux-roues : surveillez les motos et vélos qui remontent sur votre droite aux carrefours — cause majeure d'accidents urbains.",
          "Véhicules d'urgence : sirène + gyrophares = dégagez le passage calmement à droite sans manœuvre brutale.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-02-1",
        question: "À un panneau STOP, si aucune voiture n'est visible à gauche ni à droite :",
        options: ["Je ralentis seulement et je passe", "Je m'arrête complètement puis je repars", "Je passe en 2e vitesse", "Je klaxonne avant de traverser"],
        answerIndex: 1,
        explanation: "Le panneau STOP impose un arrêt absolu des roues, même par visibilité parfaite et route vide.",
      },
      {
        id: "mq-02-2",
        question: "Dans un carrefour à sens giratoire (panneau bleu avec flèches), qui est prioritaire ?",
        options: ["Le véhicule qui entre sur l'anneau", "Les véhicules déjà engagés dans le rond-point", "Le véhicule le plus rapide", "Toujours les poids lourds"],
        answerIndex: 1,
        explanation: "Les véhicules circulant déjà sur l'anneau ont la priorité sur ceux qui s'y engagent.",
      },
      {
        id: "mq-02-3",
        question: "À une intersection sans aucun panneau ni feu, qui passe en premier ?",
        options: ["Le véhicule venant de gauche", "Le véhicule venant de droite", "Le véhicule roulant tout droit", "Le véhicule le plus lourd"],
        answerIndex: 1,
        explanation: "En l'absence de signalisation, la règle générale de priorité à droite s'applique.",
      },
    ],
  },
  {
    id: "ch-03",
    number: "03",
    title: "Les feux tricolores",
    durationMin: 5,
    summary: [
      "Vert : passage autorisé si la chaussée est dégagée.",
      "Orange fixe : signal d'arrêt avant la ligne (sauf impossibilité de freiner en sécurité).",
      "Rouge : arrêt absolu derrière la ligne d'arrêt.",
      "Orange clignotant : prudence, le carrefour fonctionne aux panneaux ou à la priorité à droite.",
    ],
    sections: [
      {
        title: "Chaque feu en détail",
        items: [
          "Vert : vous passez après avoir laissé sortir les usagers déjà engagés. Interdiction de bloquer le carrefour si l'aval est saturé.",
          "Orange fixe : annonce le rouge, donc arrêt obligatoire sauf si un freinage brutal provoque une collision par l'arrière.",
          "Rouge fixe : arrêt total devant la ligne d'arrêt (jamais sur le passage piéton). Virage à droite interdit au rouge sauf flèche autorisante.",
          "Orange clignotant : feux hors service ou carrefour dangereux ; respectez les panneaux en place ou la priorité à droite.",
        ],
      },
      {
        title: "Feux fléchés et lignes d'arrêt",
        items: [
          "Une flèche verte allumée autorise uniquement la direction indiquée, tout en cédant aux piétons et véhicules traversant.",
          "Ne jamais empiéter sur le passage piéton ni sur le sas vélo lors d'un arrêt au feu.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-03-1",
        question: "Que signifie un feu orange fixe ?",
        options: ["Accélérer pour passer avant le rouge", "Arrêt obligatoire sauf danger immédiat à freiner", "Passage libre avec prudence", "Priorité à droite"],
        answerIndex: 1,
        explanation: "Le feu orange fixe commande l'arrêt avant la ligne, sauf si freiner est dangereux.",
      },
      {
        id: "mq-03-2",
        question: "Lorsque les feux clignotent à l'orange et qu'aucun panneau n'est présent :",
        options: ["Personne n'est prioritaire", "La priorité à droite s'applique", "La voie la plus large est prioritaire", "Il faut s'arrêter comme au STOP"],
        answerIndex: 1,
        explanation: "Au feu orange clignotant sans panneau de priorité, la règle par défaut (priorité à droite) s'applique.",
      },
      {
        id: "mq-03-3",
        question: "Le feu est vert mais la file devant vous bloque le milieu du carrefour :",
        options: ["Vous vous engagez quand même", "Vous attendez avant le carrefour qu'une place se libère", "Vous klaxonnez pour avancer", "Vous contournez par la voie opposée"],
        answerIndex: 1,
        explanation: "Il est interdit de s'engager dans une intersection si l'on risque d'y rester immobilisé.",
      },
    ],
  },
  {
    id: "ch-04",
    number: "04",
    title: "Vitesse et distances",
    durationMin: 7,
    summary: [
      "Distance d'arrêt = distance de réaction (environ 1 s) + distance de freinage.",
      "Sous la pluie ou sur chaussée glissante, la distance de freinage est multipliée par deux.",
      "Gardez au minimum 2 secondes d'intervalle avec le véhicule qui vous précède.",
    ],
    sections: [
      {
        title: "Repères de limitation au Bénin",
        items: [
          "30 km/h : abords des écoles, hôpitaux et marchés.",
          "50 km/h : agglomération.",
          "90 km/h : routes interurbaines hors agglomération.",
          "Pluie, poussière ou nuit : ces plafonds sont des maximums à réduire selon la visibilité.",
        ],
      },
      {
        title: "Les 3 distances à maîtriser",
        items: [
          "Distance de réaction (~1 s) : 14 m à 50 km/h ; 25 m à 90 km/h (calcul rapide : dizaine × 3).",
          "Distance de freinage : dépend de la vitesse au carré, des pneus, des freins et de l'adhérence (×2 sur route mouillée).",
          "Distance d'arrêt = réaction + freinage : environ 28 m à 50 km/h sur route sèche, et plus de 70 m à 90 km/h.",
        ],
      },
      {
        title: "Distance de sécurité",
        items: [
          "Méthode pratique : comptez « un, deux » entre le passage d'un repère par le véhicule de devant et votre passage au même repère.",
          "Augmentez l'intervalle à 3 ou 4 secondes de nuit, sous la pluie ou derrière un poids lourd.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-04-1",
        question: "Comment calcule-t-on la distance d'arrêt ?",
        options: ["Distance de freinage seule", "Distance de réaction + distance de freinage", "Vitesse divisée par 2", "Distance de sécurité × 2"],
        answerIndex: 1,
        explanation: "La distance d'arrêt additionne la distance parcourue pendant la seconde de réaction et la distance de freinage.",
      },
      {
        id: "mq-04-2",
        question: "Sur chaussée mouillée, la distance de freinage :",
        options: ["Diminue légèrement", "Reste identique", "Double environ", "Est divisée par deux"],
        answerIndex: 2,
        explanation: "L'eau réduit l'adhérence des pneus et double environ la distance de freinage.",
      },
      {
        id: "mq-04-3",
        question: "Quel intervalle minimum de temps faut-il garder derrière le véhicule qui précède ?",
        options: ["0,5 seconde", "1 seconde", "2 secondes", "5 secondes"],
        answerIndex: 2,
        explanation: "La règle de sécurité impose au minimum 2 secondes d'intervalle sur route sèche.",
      },
    ],
  },
  {
    id: "ch-05",
    number: "05",
    title: "Dépassement et changement de voie",
    durationMin: 6,
    summary: [
      "Dépassement interdit à l'approche des carrefours, sommets de côte, virages sans visibilité et passages à niveau.",
      "Procédure en 5 temps : rétroviseurs → clignotant → angle mort → déboîter → rabattre au rétro intérieur.",
      "Laissez au moins 1 m en ville (1,50 m hors agglomération) pour dépasser un deux-roues.",
    ],
    sections: [
      {
        title: "Zones d'interdiction de dépasser",
        items: [
          "À l'approche d'un carrefour ou d'un passage piéton.",
          "Dans un virage sans visibilité ou au sommet d'une côte.",
          "Sur un passage à niveau et avant un tunnel.",
          "Si le véhicule derrière vous a déjà enclenché son dépassement, ou si vous forcez le dépassé à ralentir.",
        ],
      },
      {
        title: "Les 5 temps d'un dépassement sûr",
        items: [
          "1. Contrôler les rétroviseurs intérieur et extérieur gauche.",
          "2. Signaler avec le clignotant gauche.",
          "3. Vérifier l'angle mort par un coup d'œil direct par-dessus l'épaule.",
          "4. Déboîter progressivement avec une réserve franche d'accélération.",
          "5. Se rabattre à droite dès que le véhicule dépassé apparaît en entier dans le rétroviseur intérieur.",
        ],
      },
      {
        title: "Règles pour le dépassé et les deux-roues",
        items: [
          "Le conducteur dépassé doit conserver son allure et serrer à droite — jamais accélérer.",
          "Ne jamais dépasser un camion ou bus qui met son clignotant gauche avant un carrefour.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-05-1",
        question: "Quand pouvez-vous vous rabattre après un dépassement ?",
        options: ["Dès que le pare-chocs avant dépasse l'autre voiture", "Quand vous voyez le véhicule dépassé entier dans votre rétroviseur intérieur", "Immédiatement après 2 secondes", "Au coup de klaxon de l'autre conducteur"],
        answerIndex: 1,
        explanation: "Voir le véhicule entier dans le rétroviseur intérieur garantit une marge suffisante pour se rabattre.",
      },
      {
        id: "mq-05-2",
        question: "Quelle distance latérale minimale laisser pour dépasser un cycliste en agglomération ?",
        options: ["0,50 m", "1,00 m minimum", "3,00 m", "Aucune règle précise"],
        answerIndex: 1,
        explanation: "Il faut laisser au moins 1 mètre en agglomération (et 1,50 m hors agglomération).",
      },
      {
        id: "mq-05-3",
        question: "Un véhicule commence à vous dépasser. Que devez-vous faire ?",
        options: ["Accélérer pour l'empêcher de passer", "Maintenir votre allure et serrer à droite", "Freiner brusquement", "Allumer vos feux de route"],
        answerIndex: 1,
        explanation: "Le véhicule dépassé doit maintenir sa vitesse stable et faciliter la manœuvre en serrant à droite.",
      },
    ],
  },
  {
    id: "ch-06",
    number: "06",
    title: "Le conducteur et le véhicule",
    durationMin: 6,
    summary: [
      "Documents obligatoires à bord : permis valide, carte grise, attestation d'assurance, visite technique à jour.",
      "Alcool, fatigue et téléphone sont les trois causes majeures d'accidents graves.",
      "Ceinture obligatoire à toutes les places équipées ; pneus et éclairage vérifiés régulièrement.",
    ],
    sections: [
      {
        title: "Documents exigibles lors d'un contrôle (Art. 21)",
        items: [
          "Permis de conduire valide correspondant à la catégorie du véhicule.",
          "Certificat d'immatriculation (carte grise).",
          "Attestation d'assurance en cours de validité.",
          "Certificat de visite technique à jour pour les véhicules assujettis.",
        ],
      },
      {
        title: "Les 3 ennemis du conducteur",
        items: [
          "Alcool : allonge le temps de réaction et rétrécit le champ visuel. Ni café ni douche froide n'éliminent l'alcool : seul le temps agit.",
          "Fatigue : pause obligatoire toutes les 2 heures sur long trajet pour prévenir les micro-sommeils.",
          "Téléphone : lire un message à 50 km/h revient à parcourir ~30 m les yeux fermés. Interdit en main par l'article 15.",
        ],
      },
      {
        title: "Ceinture et équipements",
        items: [
          "Ceinture attachée à l'avant comme à l'arrière ; dispositifs de retenue adaptés pour les enfants.",
          "Pneus avec sculptures ≥ 1,6 mm, feux complets, triangle de présignalisation et gilet réfléchissant.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-06-1",
        question: "Qu'est-ce qui permet d'éliminer l'alcool dans le sang plus rapidement ?",
        options: ["Un café fort", "De l'eau glacée", "Rien, seul le temps élimine l'alcool", "Courir 15 minutes"],
        answerIndex: 2,
        explanation: "Seul le foie élimine l'alcool au fil du temps (environ 0,10 à 0,15 g/L par heure).",
      },
      {
        id: "mq-06-2",
        question: "À quelle fréquence faire une pause sur long trajet ?",
        options: ["Toutes les 2 heures", "Toutes les 5 heures", "Uniquement en cas de panne", "Toutes les 30 minutes"],
        answerIndex: 0,
        explanation: "Une pause de 15 à 20 minutes toutes les 2 heures prévient la somnolence au volant.",
      },
      {
        id: "mq-06-3",
        question: "Qui doit attacher sa ceinture de sécurité dans la voiture ?",
        options: ["Le conducteur uniquement", "Les passagers avant uniquement", "Tous les occupants aux places équipées", "Uniquement hors agglomération"],
        answerIndex: 2,
        explanation: "L'article 14 impose la ceinture à tous les occupants (avant et arrière).",
      },
    ],
  },
  {
    id: "ch-07",
    number: "07",
    title: "Arrêt et stationnement",
    durationMin: 5,
    summary: [
      "Arrêt : immobilisation brève (monter/descendre ou charger) avec le conducteur à bord ou juste à côté.",
      "Stationnement : immobilisation prolongée ou véhicule laissé sans conducteur.",
      "Interdictions absolues : passages piétons, trottoirs, ponts, tunnels, virages, intersections.",
    ],
    sections: [
      {
        title: "Distinguer arrêt et stationnement",
        items: [
          "Arrêt : courte durée pour prise/dépose de passagers ou chargement rapide, conducteur prêt à déplacer le véhicule.",
          "Stationnement : véhicule quitté par son conducteur ou immobilisé de façon prolongée.",
        ],
      },
      {
        title: "Lieux où arrêt ET stationnement sont interdits",
        items: [
          "Sur les passages piétons et à moins de 5 m en amont.",
          "Sur les trottoirs (sauf emplacements matérialisés).",
          "Sur les ponts, dans les tunnels, aux abords de virages ou sommets de côte sans visibilité.",
          "Devant les entrées charretières, bouches d'incendie et sur les voies rapides (hors bande d'arrêt d'urgence en panne).",
        ],
      },
      {
        title: "Bonnes pratiques de stationnement",
        items: [
          "Toujours se garer dans le sens de la circulation, au bord droit de la chaussée.",
          "Serrer le frein à main, engager une vitesse (ou P), braquer les roues vers le trottoir en pente.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-07-1",
        question: "Vous vous immobilisez 30 secondes au volant pour déposer un passager :",
        options: ["C'est un stationnement", "C'est un arrêt", "C'est toléré sur un passage piéton", "C'est un délit"],
        answerIndex: 1,
        explanation: "Une immobilisation brève avec le conducteur au volant pour déposer quelqu'un est un arrêt.",
      },
      {
        id: "mq-07-2",
        question: "Dans quel endroit est-il interdit de s'arrêter ET de stationner ?",
        options: ["Sur une aire de repos", "Sur un passage pour piétons ou dans un tunnel", "Au bord droit d'une rue large éclairée", "Sur un parking payant"],
        answerIndex: 1,
        explanation: "Les passages piétons, ponts, tunnels et sommets de côte interdisent à la fois l'arrêt et le stationnement.",
      },
      {
        id: "mq-07-3",
        question: "En agglomération, de quel côté stationne-t-on dans une rue à double sens ?",
        options: ["À droite, dans le sens de la marche", "À gauche face au trafic", "Indifféremment", "À cheval sur le trottoir"],
        answerIndex: 0,
        explanation: "On stationne toujours à droite dans le sens de la circulation en double sens.",
      },
    ],
  },
  {
    id: "ch-08",
    number: "08",
    title: "Infractions et sanctions",
    durationMin: 6,
    summary: [
      "Sanctions progressives : amende, immobilisation, mise en fourrière, retrait de points ou suspension/annulation du permis.",
      "Les 14 délits routiers de la loi 2026-18 relèvent du tribunal et du Code pénal.",
      "Contrôle routier : courtoisie, présentation des papiers et refus catégorique de toute corruption.",
    ],
    sections: [
      {
        title: "Gradation des sanctions",
        items: [
          "Amende : pour les contraventions simples (montants fixés par décret en Conseil des ministres).",
          "Immobilisation : véhicule dangereux (freins, pneus lisses, éclairage défectueux) ou conducteur non en règle.",
          "Mise en fourrière : défaut d'assurance, stationnement très gênant ou conduite sans permis.",
          "Suspension ou annulation du permis et peines pénales : grands excès de vitesse (+50 km/h), alcoolémie ≥ 0,8 g/L, délit de fuite.",
        ],
      },
      {
        title: "Attitude réglementaire lors d'un contrôle",
        items: [
          "Couper le moteur, garder les mains visibles, présenter permis, carte grise, assurance et visite technique.",
          "Exiger un reçu réglementaire pour toute verbalisation officielle ; refuser tout arrangement illégal.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-08-1",
        question: "Un véhicule circulant sans assurance valide risque :",
        options: ["Un simple avertissement oral", "Un délit routier avec mise en fourrière possible", "Une amende symbolique sans suite", "Rien si c'est un trajet court"],
        answerIndex: 1,
        explanation: "La conduite sans assurance est un délit routier (art. 117) entraînant poursuites et fourrière.",
      },
      {
        id: "mq-08-2",
        question: "Lors d'un contrôle routier, quel document est exigé en plus du permis et de la carte grise ?",
        options: ["La facture d'achat du véhicule", "L'attestation d'assurance valide", "Le livret de famille", "Le carnet de vidange"],
        answerIndex: 1,
        explanation: "L'attestation d'assurance en cours de validité (et la visite technique selon le véhicule) est obligatoire.",
      },
      {
        id: "mq-08-3",
        question: "Que risque-t-on en cas de délit de fuite après un accident ?",
        options: ["Rien s'il n'y a pas de témoin", "Des poursuites pénales lourdes et le retrait du permis", "Une simple contravention de stationnement", "Un rappel à l'ordre"],
        answerIndex: 1,
        explanation: "Le délit de fuite est l'un des délits routiers graves sanctionnés par le Code pénal.",
      },
    ],
  },
  {
    id: "ch-09",
    number: "09",
    title: "Premiers secours en cas d'accident",
    durationMin: 6,
    summary: [
      "Règle d'or en 3 étapes dans l'ordre : PROTÉGER → ALERTER → SECOURIR.",
      "Numéros d'urgence au Bénin : Police-secours 117 · Sapeurs-pompiers 118.",
      "Ne jamais retirer le casque d'un motard ni donner à boire à un blessé.",
    ],
    sections: [
      {
        title: "1. PROTÉGER (toujours en premier)",
        items: [
          "Enfiler le gilet réfléchissant avant de sortir du véhicule et surveiller la circulation.",
          "Allumer les feux de détresse, placer le triangle de présignalisation à distance et couper le contact des véhicules accidentés.",
          "Interdire de fumer près des véhicules (risque d'incendie). Ne déplacer un blessé qu'en cas de danger mortel immédiat (feu, explosion).",
        ],
      },
      {
        title: "2. ALERTER les secours",
        items: [
          "Appeler la Police-secours (117) ou les Sapeurs-pompiers (118).",
          "Préciser : localisation exacte (axe, repère), nombre de véhicules et de blessés, état apparent et risques (fuite de carburant).",
          "Ne jamais raccrocher avant que l'opérateur ne vous y autorise.",
        ],
      },
      {
        title: "3. SECOURIR sans aggraver",
        items: [
          "Parler au blessé pour le rassurer et le couvrir (un blessé se refroidit rapidement).",
          "Blessé inconscient qui respire normalement : placer en Position Latérale de Sécurité (PLS).",
          "Interdits absolus : ne jamais retirer le casque d'un motard, ne jamais donner à boire ou à manger, ne pas mobiliser un membre fracturé.",
        ],
      },
    ],
    miniQuiz: [
      {
        id: "mq-09-1",
        question: "Dans quel ordre agir sur le lieu d'un accident ?",
        options: ["Secourir → Alerter → Protéger", "Alerter → Secourir → Protéger", "Protéger → Alerter → Secourir", "Prendre des photos → Alerter → Partir"],
        answerIndex: 2,
        explanation: "Toujours PROTÉGER pour éviter le suraccident, puis ALERTER les secours, puis SECOURIR.",
      },
      {
        id: "mq-09-2",
        question: "Un motard blessé est allongé au sol avec son casque :",
        options: ["Je retire vite son casque", "Je ne retire jamais son casque moi-même", "Je lui donne de l'eau", "Je le fais asseoir immédiatement"],
        answerIndex: 1,
        explanation: "Retirer le casque risque d'aggraver une lésion cervicale ; seuls les secours qualifiés le font.",
      },
      {
        id: "mq-09-3",
        question: "Quels sont les numéros d'urgence de la Police et des Pompiers au Bénin ?",
        options: ["15 et 18", "117 (Police) et 118 (Pompiers)", "911 et 112", "100 et 101"],
        answerIndex: 1,
        explanation: "Au Bénin, la Police-secours répond au 117 et les Sapeurs-pompiers au 118.",
      },
    ],
  },
];
