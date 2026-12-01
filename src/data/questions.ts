export interface ExamQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  category: string;
  seriesId: "serie1" | "serie2" | "serie3" | "serie4" | "serie5";
  imageUrl?: string;
  signCode?: string;
}

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    "id": "q15csqe1",
    "question": "Le nouveau Code de la route du Bénin a été promulgué en novembre 2026 sous le numéro :",
    "options": [
      "Loi n° 1956-12",
      "Loi n° 2026-18",
      "Loi n° 2010-08",
      "Loi n° 2020-05"
    ],
    "answerIndex": 1,
    "explanation": "Loi n° 2026-18 du 10 novembre 2026 : 122 articles, elle remplace le texte de 1956.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "qnqvzlc",
    "question": "Le taux d’alcool dans le sang à partir duquel la conduite devient un délit est de :",
    "options": [
      "0,2 g/L",
      "0,5 g/L",
      "0,8 g/L",
      "1,5 g/L"
    ],
    "answerIndex": 2,
    "explanation": "Conduire avec 0,8 g/L ou plus est un délit routier.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "qd4vhjz",
    "question": "À partir de quel excès de vitesse au-dessus de la limite parle-t-on de délit ?",
    "options": [
      "10 km/h",
      "20 km/h",
      "30 km/h",
      "50 km/h"
    ],
    "answerIndex": 3,
    "explanation": "Un excès de 50 km/h ou plus est un délit routier.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "qzj8woc",
    "question": "Combien de comportements graves le nouveau code érige-t-il en délits routiers ?",
    "options": [
      "4",
      "8",
      "14",
      "30"
    ],
    "answerIndex": 2,
    "explanation": "Quatorze comportements sont qualifiés de délits (alcool, stupéfiants, grand excès de vitesse, délit de fuite…).",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "q1sjzqik",
    "question": "Vitesse maximale pour un véhicule léger hors agglomération (d’après la presse sur la loi 2026-18) :",
    "options": [
      "50 km/h",
      "70 km/h",
      "90 km/h",
      "130 km/h"
    ],
    "answerIndex": 2,
    "explanation": "90 km/h hors agglomération pour les véhicules légers. Les décrets d’application peuvent préciser les cas particuliers.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "qwhng10",
    "question": "Aux abords des écoles, la vitesse est limitée à :",
    "options": [
      "20 km/h",
      "30 km/h",
      "50 km/h",
      "70 km/h"
    ],
    "answerIndex": 1,
    "explanation": "30 km/h aux abords des écoles (la presse cite aussi les hôpitaux et marchés).",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "qv25m2s",
    "question": "Qui doit porter la ceinture de sécurité ?",
    "options": [
      "Le conducteur seul",
      "Le conducteur et le passager avant",
      "Tous les occupants du véhicule",
      "Seulement hors agglomération"
    ],
    "answerIndex": 2,
    "explanation": "La ceinture s’impose à tous les occupants.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "q9x7p9b",
    "question": "Conduire sans permis ou sans assurance est désormais :",
    "options": [
      "Une simple contravention",
      "Un délit",
      "Toléré en agglomération",
      "Sans sanction"
    ],
    "answerIndex": 1,
    "explanation": "Défaut de permis ou d’assurance fait partie des délits routiers.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "q10vap8b",
    "question": "Que prévoit le nouveau code après tout accident de la circulation ?",
    "options": [
      "Rien de particulier",
      "Un dépistage systématique (alcool, stupéfiants)",
      "Une amende fixe seulement",
      "Un test de vue"
    ],
    "answerIndex": 1,
    "explanation": "Le dépistage est systématique après tout accident.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "q1s08a3r",
    "question": "Le permis de conduire est obligatoire :",
    "options": [
      "Pour les voitures uniquement",
      "Pour tous les véhicules à moteur, y compris les deux-roues",
      "Seulement pour les camions",
      "Seulement en ville"
    ],
    "answerIndex": 1,
    "explanation": "Le permis est obligatoire pour toutes les catégories de véhicules à moteur, deux-roues compris.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "q12lqbxd",
    "question": "Utiliser un téléphone tenu en main au volant est :",
    "options": [
      "Autorisé en ville",
      "Autorisé à faible vitesse",
      "Interdit",
      "Autorisé pour les appels courts"
    ],
    "answerIndex": 2,
    "explanation": "Interdit, et cité parmi les comportements sanctionnés.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "q579qbh",
    "question": "Le nouveau code introduit notamment :",
    "options": [
      "Le permis à points et le contrôle technique périodique",
      "La conduite à gauche",
      "La suppression du permis",
      "La limitation à 130 km/h en ville"
    ],
    "answerIndex": 0,
    "explanation": "Permis à points, contrôle technique périodique, éducation routière à l’école.",
    "category": "Loi 2026-18",
    "seriesId": "serie1"
  },
  {
    "id": "qkfbrzw",
    "question": "Que signifie ce panneau ?",
    "options": [
      "Arrêt absolu obligatoire (STOP)",
      "Cédez le passage",
      "Vitesse minimale obligatoire",
      "Route prioritaire"
    ],
    "answerIndex": 0,
    "explanation": "L'octogone rouge « STOP » impose un arrêt absolu avant de repartir.",
    "category": "Code de la route",
    "seriesId": "serie1",
    "imageUrl": "/src/assets/panneaux/AB4.png",
    "signCode": "AB4"
  },
  {
    "id": "qqohy57",
    "question": "Ce panneau impose :",
    "options": [
      "Un arrêt obligatoire",
      "De céder le passage aux usagers croisés",
      "La priorité à droite",
      "Un danger : virage"
    ],
    "answerIndex": 1,
    "explanation": "Le triangle inversé « cédez le passage » oblige à laisser passer, sans arrêt obligatoire si la voie est libre.",
    "category": "Code de la route",
    "seriesId": "serie1",
    "imageUrl": "/src/assets/panneaux/AB3a.png",
    "signCode": "AB3a"
  },
  {
    "id": "qr52h43",
    "question": "Que signifie ce panneau ?",
    "options": [
      "Priorité à gauche",
      "Priorité à droite",
      "Route à sens unique",
      "Passage protégé"
    ],
    "answerIndex": 1,
    "explanation": "« Priorité à droite » : les véhicules venant de la droite passent avant vous.",
    "category": "Code de la route",
    "seriesId": "serie1",
    "imageUrl": "/src/assets/panneaux/AB1.png",
    "signCode": "AB1"
  },
  {
    "id": "qwx7pff",
    "question": "Vous abordez ce panneau. Que devez-vous faire ?",
    "options": [
      "Accélérer pour passer vite",
      "Céder le passage aux usagers de la route prioritaire",
      "Klaxonner puis passer",
      "Rester arrêté 5 secondes"
    ],
    "answerIndex": 1,
    "explanation": "Il annonce une intersection avec une route prioritaire : cédez le passage.",
    "category": "Code de la route",
    "seriesId": "serie1",
    "imageUrl": "/src/assets/panneaux/AB2.png",
    "signCode": "AB2"
  },
  {
    "id": "qr6c31v",
    "question": "Ce panneau signifie :",
    "options": [
      "Je suis prioritaire à chaque croisement",
      "Je dois céder le passage à droite",
      "Début de sens unique",
      "Priorité aux piétons"
    ],
    "answerIndex": 0,
    "explanation": "Le losange jaune indique que vous circulez sur une route prioritaire.",
    "category": "Code de la route",
    "seriesId": "serie1",
    "imageUrl": "/src/assets/panneaux/AB6.png",
    "signCode": "AB6"
  },
  {
    "id": "q1b0oden",
    "question": "Ce losange barré signifie :",
    "options": [
      "Fin de la route prioritaire",
      "Fin de toutes les interdictions",
      "Route fermée",
      "Fin de sens unique"
    ],
    "answerIndex": 0,
    "explanation": "Vous perdez la priorité : la règle de la priorité à droite s'applique de nouveau.",
    "category": "Code de la route",
    "seriesId": "serie1",
    "imageUrl": "/src/assets/panneaux/AB7.png",
    "signCode": "AB7"
  },
  {
    "id": "q1p6sem",
    "question": "Ce panneau annonce :",
    "options": [
      "Un virage à droite",
      "Une intersection",
      "Un virage à gauche",
      "Une chaussée glissante"
    ],
    "answerIndex": 0,
    "explanation": "Triangle de danger : un virage à droite se présente, ralentissez avant le virage.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/A1a.png",
    "signCode": "A1a"
  },
  {
    "id": "qlmm6x",
    "question": "Que vous annonce ce panneau ?",
    "options": [
      "Une école",
      "Des travaux (chantier)",
      "Un passage d'animaux",
      "Un hôpital"
    ],
    "answerIndex": 1,
    "explanation": "Triangle de danger temporaire : zone de travaux, prudence et vitesse réduite.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/K2.png",
    "signCode": "K2"
  },
  {
    "id": "q7kw384",
    "question": "Ce panneau signifie :",
    "options": [
      "Passage d'animaux",
      "Zone de passage de piétons : prudence",
      "Piste cyclable",
      "Chaussée rétrécie"
    ],
    "answerIndex": 1,
    "explanation": "Des piétons traversent fréquemment : réduisez la vitesse et soyez prêt à vous arrêter.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/A13b.png"
  },
  {
    "id": "q1f2mslt",
    "question": "Ce panneau est généralement placé :",
    "options": [
      "Près des écoles et zones de jeux",
      "Aux entrées d'autoroute",
      "Sur les voies express",
      "Aux passages à niveau"
    ],
    "answerIndex": 0,
    "explanation": "Il signale une zone fréquentée par des enfants : prudence maximale (30 km/h à l'approche des écoles au Bénin).",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/A13a.png",
    "signCode": "A13a"
  },
  {
    "id": "qign740",
    "question": "Ce panneau annonce :",
    "options": [
      "Un zoo",
      "Le passage possible d'animaux sur la route",
      "Une zone agricole interdite",
      "Une ferme-restaurant"
    ],
    "answerIndex": 1,
    "explanation": "Des animaux peuvent traverser : ralentissez et anticipez.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/A15a1.png",
    "signCode": "A15a1"
  },
  {
    "id": "q1t791in",
    "question": "Ce panneau signifie :",
    "options": [
      "Sens interdit",
      "Circulation dans les deux sens",
      "Dépassement autorisé",
      "Voie de gauche obligatoire"
    ],
    "answerIndex": 1,
    "explanation": "Vous entrez dans une chaussée à double sens : attention aux véhicules en sens inverse.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/A18.png",
    "signCode": "A18"
  },
  {
    "id": "q1c35ipw",
    "question": "Ce panneau annonce une chaussée :",
    "options": [
      "Élargie",
      "Rétrécie (par la droite ici)",
      "Glissante",
      "En travaux"
    ],
    "answerIndex": 1,
    "explanation": "La chaussée perd de la largeur : adaptez votre vitesse et votre position.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/A3a.png",
    "signCode": "A3a"
  },
  {
    "id": "qdc82i7",
    "question": "Ce panneau :",
    "options": [
      "Interdit de rouler à moins de 60 km/h",
      "Limite la vitesse à 60 km/h",
      "Annonce une agglomération à 60 km",
      "Concerne uniquement les camions"
    ],
    "answerIndex": 1,
    "explanation": "Panneau d'interdiction : vitesse maximale 60 km/h jusqu'à la fin de limitation.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B14-60.png"
  },
  {
    "id": "q1pw0pxs",
    "question": "Que signifie ce panneau ?",
    "options": [
      "Début d'une limitation",
      "Fin de toutes les interdictions",
      "Fin de la limitation de vitesse",
      "Route glissante"
    ],
    "answerIndex": 2,
    "explanation": "Le rond barré indique la fin de la limitation de vitesse.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B33.png",
    "signCode": "B33"
  },
  {
    "id": "qyp78fw",
    "question": "Ce panneau signifie :",
    "options": [
      "Circulation interdite dans les deux sens",
      "Sens interdit devant vous",
      "Double sens circulaire",
      "Sens unique"
    ],
    "answerIndex": 1,
    "explanation": "Rond rouge à barre blanche horizontale = sens interdit dans votre direction.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B1.png",
    "signCode": "B1"
  },
  {
    "id": "qm6y0wm",
    "question": "Ce panneau signifie :",
    "options": [
      "Dépassement interdit",
      "Dépassement obligatoire à droite",
      "Vitesse minimale",
      "Interdiction aux camions"
    ],
    "answerIndex": 0,
    "explanation": "Le rond avec deux véhicules interdit le dépassement des véhicules à moteur.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B3.png",
    "signCode": "B3"
  },
  {
    "id": "q1k13nr1",
    "question": "Ce panneau signifie :",
    "options": [
      "Direction obligatoire à droite",
      "Interdiction de tourner à droite",
      "Sortie à droite",
      "Passage à droite obligatoire"
    ],
    "answerIndex": 1,
    "explanation": "La flèche barrée du trait rouge : tourner à droite est interdit à la prochaine intersection.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B2b.png",
    "signCode": "B2b"
  },
  {
    "id": "q1mo0dgb",
    "question": "Ce panneau interdit :",
    "options": [
      "Le klaxon",
      "Le dépassement",
      "Le stationnement",
      "La marche arrière"
    ],
    "answerIndex": 0,
    "explanation": "Usage de l'avertisseur sonore interdit (zones calmes, hôpitaux…).",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B16.png",
    "signCode": "B16"
  },
  {
    "id": "qa7wxoc",
    "question": "Ce panneau signifie :",
    "options": [
      "Stationnement interdit",
      "Circulation interdite à tout véhicule",
      "Sens interdit aux camions uniquement",
      "Route prioritaire"
    ],
    "answerIndex": 1,
    "explanation": "Accès interdit à tous les véhicules dans les deux sens (rue piétonne ou fermée).",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B0.png",
    "signCode": "B0"
  },
  {
    "id": "qnleqdc",
    "question": "Ce panneau oblige à :",
    "options": [
      "Tourner à droite à la prochaine intersection",
      "Tourner à gauche",
      "Passer tout droit",
      "Faire demi-tour"
    ],
    "answerIndex": 0,
    "explanation": "Rond bleu flèche à droite = direction obligatoire à droite.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B21-1.png",
    "signCode": "B21-1"
  },
  {
    "id": "q14tfzsj",
    "question": "Ce panneau oblige à :",
    "options": [
      "Tourner à droite",
      "Tourner à gauche à la prochaine intersection",
      "Ralentir",
      "Céder le passage à gauche"
    ],
    "answerIndex": 1,
    "explanation": "Rond bleu flèche à gauche = direction obligatoire à gauche.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B21-2.png",
    "signCode": "B21-2"
  },
  {
    "id": "qdzeki9",
    "question": "Ce panneau oblige à :",
    "options": [
      "Passer tout droit",
      "Tourner",
      "Reculer",
      "S'arrêter"
    ],
    "answerIndex": 0,
    "explanation": "Rond bleu flèche vers le haut : continuation obligatoire tout droit.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B21b.png",
    "signCode": "B21b"
  },
  {
    "id": "qfzuofv",
    "question": "Dans un rond-point indiqué par ce panneau, vous devez :",
    "options": [
      "Passer le premier",
      "Céder le passage aux véhicules déjà engagés et tourner dans le sens des flèches",
      "Klaxonner avant d'entrer",
      "Toujours rester au centre"
    ],
    "answerIndex": 1,
    "explanation": "Sens giratoire obligatoire et priorité aux usagers déjà engagés dans le rond-point.",
    "category": "Code de la route",
    "seriesId": "serie2",
    "imageUrl": "/src/assets/panneaux/B21-GIR.png"
  },
  {
    "id": "qz6iway",
    "question": "Ce panneau oblige à :",
    "options": [
      "Passer à gauche de l'obstacle",
      "Contourner par la droite",
      "Tourner à droite",
      "S'arrêter"
    ],
    "answerIndex": 1,
    "explanation": "Rond bleu flèche courbée : contournement obligatoire par la droite de l'îlot.",
    "category": "Code de la route",
    "seriesId": "serie3",
    "imageUrl": "/src/assets/panneaux/B21a1.png",
    "signCode": "B21a1"
  },
  {
    "id": "q147awey",
    "question": "Ce panneau signifie :",
    "options": [
      "Voie réservée aux cyclistes (obligatoire pour eux)",
      "Interdit aux vélos",
      "Passage piéton",
      "Voie de bus"
    ],
    "answerIndex": 0,
    "explanation": "Rond bleu vélo : piste cyclable obligatoire pour les cyclistes.",
    "category": "Code de la route",
    "seriesId": "serie3",
    "imageUrl": "/src/assets/panneaux/B22a.png",
    "signCode": "B22a"
  },
  {
    "id": "q16jlm03",
    "question": "Ce panneau bleu impose :",
    "options": [
      "Une vitesse maximale de 30 km/h",
      "Une vitesse minimale de 30 km/h",
      "Un arrêt à 30 m",
      "Un ralenti à 30 km/h près des écoles"
    ],
    "answerIndex": 1,
    "explanation": "Rond bleu chiffré = vitesse minimale obligatoire : les véhicules trop lents ne peuvent pas y circuler.",
    "category": "Code de la route",
    "seriesId": "serie3",
    "imageUrl": "/src/assets/panneaux/B25.png",
    "signCode": "B25"
  },
  {
    "id": "q18fvms8",
    "question": "Ce panneau indique :",
    "options": [
      "Une voie à sens unique (dans le sens de la flèche)",
      "Une voie interdite",
      "Un double sens",
      "Une sortie d'autoroute"
    ],
    "answerIndex": 0,
    "explanation": "Rectangle bleu à grande flèche : rue à sens unique.",
    "category": "Code de la route",
    "seriesId": "serie3",
    "imageUrl": "/src/assets/panneaux/C12.png",
    "signCode": "C12"
  },
  {
    "id": "qco51mo",
    "question": "Ce panneau indique :",
    "options": [
      "Un arrêt de bus",
      "Un passage piéton",
      "Une zone scolaire",
      "Un trottoir"
    ],
    "answerIndex": 1,
    "explanation": "Carré bleu : emplacement réservé à la traversée des piétons, s'arrêter dès qu'un piéton s'engage.",
    "category": "Code de la route",
    "seriesId": "serie3",
    "imageUrl": "/src/assets/panneaux/C20a.png",
    "signCode": "C20a"
  },
  {
    "id": "qxfahl",
    "question": "Ce panneau indique :",
    "options": [
      "Stationnement interdit",
      "Stationnement autorisé",
      "Garage",
      "Arrêt de bus"
    ],
    "answerIndex": 1,
    "explanation": "Carré bleu avec « P » : zone de stationnement, respectez les panonceaux.",
    "category": "Code de la route",
    "seriesId": "serie3",
    "imageUrl": "/src/assets/panneaux/C1a.png",
    "signCode": "C1a"
  },
  {
    "id": "q1crh6yn",
    "question": "Ce panneau annonce :",
    "options": [
      "La fin d'une agglomération",
      "Une voie express / autoroute",
      "Un pont",
      "Un péage"
    ],
    "answerIndex": 1,
    "explanation": "Accès réservé aux véhicules à moteur rapides : piétons, motos et engins agricoles interdits.",
    "category": "Code de la route",
    "seriesId": "serie3",
    "imageUrl": "/src/assets/panneaux/SC17.png"
  },
  {
    "id": "qmj5tly",
    "question": "À une intersection sans aucun panneau ni feu, en agglomération, qui est prioritaire ?",
    "options": [
      "Le véhicule le plus rapide",
      "Le véhicule venant de la droite",
      "Le véhicule venant de la gauche",
      "Le véhicule le plus lourd"
    ],
    "answerIndex": 1,
    "explanation": "Sans signalisation, s'applique la règle de la priorité à droite.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "q1ldawvh",
    "question": "Vous arrivez en même temps qu'un véhicule placé à votre droite à une intersection : que faites-vous ?",
    "options": [
      "Je passe le premier",
      "Je m'arrête et je le laisse passer",
      "Je klaxonne et je passe",
      "J'accélère"
    ],
    "answerIndex": 1,
    "explanation": "Il vient de la droite : il est prioritaire, je dois lui céder le passage.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "qw74cqk",
    "question": "Le feu tricolore est orange fixe. Que faites-vous ?",
    "options": [
      "J'accélère pour passer",
      "Je m'arrête avant la ligne, sauf si impossible en sécurité",
      "Je recule",
      "Je tourne à droite librement"
    ],
    "answerIndex": 1,
    "explanation": "L'orange fixe annonce le rouge : arrêt avant la ligne d'arrêt, sauf imprudence de freiner brutalement.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "qqwa4bb",
    "question": "À un carrefour à l'indication « STOP », un agent de la circulation vous fait signe de passer malgré le panneau. Que faites-vous ?",
    "options": [
      "J'obéis au panneau",
      "J'obéis à l'agent",
      "Je m'arrête et j'attends que l'agent parte",
      "Je klaxonne"
    ],
    "answerIndex": 1,
    "explanation": "En cas de contradiction, l'agent de la circulation a toujours priorité sur la signalisation.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "qjx54s7",
    "question": "Deux véhicules roulent sur des routes de même importance et arrivent face à face en sens inverse. Qui cède le passage ?",
    "options": [
      "Celui qui va le plus vite",
      "Aucun : chacun reste dans son sens",
      "Celui qui tourne à sa droite",
      "Les deux s'arrêtent définitivement"
    ],
    "answerIndex": 1,
    "explanation": "En sens inverse, chacun conserve son côté (la droite au Bénin).",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "qe2wbdu",
    "question": "En agglomération au Bénin, la vitesse maximale générale est de :",
    "options": [
      "30 km/h",
      "50 km/h",
      "80 km/h",
      "110 km/h"
    ],
    "answerIndex": 1,
    "explanation": "50 km/h en agglomération, et 30 km/h dans les zones scolaires.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "qm1fnu4",
    "question": "À l'approche d'une école, d'un hôpital ou d'un marché, la vitesse doit être réduite à environ :",
    "options": [
      "30 km/h",
      "50 km/h",
      "70 km/h",
      "90 km/h"
    ],
    "answerIndex": 0,
    "explanation": "30 km/h dans les zones sensibles : écoles, hôpitaux, marchés.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "qnssmpl",
    "question": "Sur une route interurbaine (hors agglomération), la vitesse maximale usuelle est d'environ :",
    "options": [
      "50 km/h",
      "70 km/h",
      "90 km/h",
      "130 km/h"
    ],
    "answerIndex": 2,
    "explanation": "Environ 90 km/h sur les routes interurbaines ; limite différente possible sur voies express et autoroutes, selon la signalisation.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "q1nmp8ox",
    "question": "Au Bénin, on roule :",
    "options": [
      "À gauche de la chaussée",
      "Au centre de la chaussée",
      "À droite de la chaussée",
      "N'importe où si la route est libre"
    ],
    "answerIndex": 2,
    "explanation": "La conduite se fait à droite de la chaussée.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "qc6mvo7",
    "question": "Le dépassement est interdit :",
    "options": [
      "Sur route droite",
      "À l'approche d'un carrefour, d'un virage sans visibilité ou d'un passage à niveau",
      "Quand la route est large",
      "Jamais en agglomération"
    ],
    "answerIndex": 1,
    "explanation": "On ne dépasse pas là où la visibilité ou la circulation rend la manœuvre dangereuse.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "qa716zn",
    "question": "La distance de sécurité avec le véhicule qui vous précède :",
    "options": [
      "N'existe pas",
      "Doit être suffisante pour éviter tout choc en cas de freinage brusque",
      "Est fixée à 10 cm",
      "Concerne seulement les camions"
    ],
    "answerIndex": 1,
    "explanation": "Vous devez toujours pouvoir vous arrêter sans percuter le véhicule qui précède.",
    "category": "Code de la route",
    "seriesId": "serie3"
  },
  {
    "id": "q12cjfkh",
    "question": "Vous croisez un véhicule prioritaire (ambulance sirène et gyrophare allumés) : que faites-vous ?",
    "options": [
      "Je continue normalement",
      "Je libère la route et je m'arrête si nécessaire",
      "J'accélère pour le devancer",
      "Je le suis de près"
    ],
    "answerIndex": 1,
    "explanation": "Les véhicules d'urgence en mission ont la priorité : leur laisser libre passage.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q1fgi7lr",
    "question": "Sur une voie express au Bénin, il est interdit :",
    "options": [
      "De rouler à 100 km/h",
      "De circuler à pied, en moto ou en tracteur agricole",
      "De doubler",
      "De rouler la nuit"
    ],
    "answerIndex": 1,
    "explanation": "Les piétons, engins agricoles et véhicules trop lents n'ont pas accès à la voie express.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q1ye9mn7",
    "question": "Le stationnement est interdit :",
    "options": [
      "Sur un passage piéton",
      "Sur un trottoir",
      "À proximité d'un virage ou d'un pont",
      "Toutes ces réponses"
    ],
    "answerIndex": 3,
    "explanation": "Stationnement interdit sur les passages piétons, trottoirs, ponts, tunnels, virages, croisements, et devant les sorties de véhicules.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q963o6k",
    "question": "Quelle est la différence entre l'arrêt et le stationnement ?",
    "options": [
      "Aucune",
      "L'arrêt est de courte durée (montée/descente, chargement), le stationnement est prolongé",
      "Le stationnement se fait sur la chaussée seulement",
      "L'arrêt est interdit partout"
    ],
    "answerIndex": 1,
    "explanation": "Arrêt : immobilisation brève avec le conducteur présent. Stationnement : immobilisation au-delà de cet arrêt.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "qg6dt6c",
    "question": "L'alcool au volant :",
    "options": [
      "Est autorisé en petite quantité le week-end",
      "Dégrade les réflexes et la vision : la conduite en souffre toujours",
      "N'affecte que les conducteurs âgés",
      "Disparaît avec le café"
    ],
    "answerIndex": 1,
    "explanation": "L'alcool allonge le temps de réaction et altère le jugement, même à faible dose. Le café n'élimine pas l'alcool.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q1xmb7q3",
    "question": "Utiliser un téléphone tenu en main en conduisant :",
    "options": [
      "Est autorisé à vitesse réduite",
      "Est interdit car il détourne l'attention",
      "Est autorisé aux arrêts au feu",
      "Concerne seulement les novices"
    ],
    "answerIndex": 1,
    "explanation": "Téléphoner en tenant le combiné est interdit : utiliser un kit main-libre et rester vigilant.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q1bcl4bz",
    "question": "La ceinture de sécurité :",
    "options": [
      "Ne sert qu'en ville",
      "Est obligatoire à l'avant comme à l'arrière quand le véhicule en est équipé",
      "Ne sert que sur autoroute",
      "Est facultative pour les passagers"
    ],
    "answerIndex": 1,
    "explanation": "Ceinture obligatoire pour tous les occupants des places équipées.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "qkcm9wz",
    "question": "La distance de freinage augmente :",
    "options": [
      "Quand la route est mouillée ou le pneu usé",
      "Quand on roule plus lentement",
      "Qu'il fait jour",
      "Jamais"
    ],
    "answerIndex": 0,
    "explanation": "Pluie, pneus usés et vitesse élevée allongent fortement la distance d'arrêt.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q17s29x9",
    "question": "Vous vous sentez fatigué en conduisant de nuit :",
    "options": [
      "J'ouvre la fenêtre et je continue",
      "Je m'arrête dans un lieu sûr pour me reposer",
      "J'accélère pour arriver plus vite",
      "Je chante fort"
    ],
    "answerIndex": 1,
    "explanation": "Seul le sommeil supprime la fatigue : faites une pause dans un endroit sécurisé.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q1djsw5e",
    "question": "Avant de changer de voie, l'ordre correct est :",
    "options": [
      "Klaxonner, changer, signaler",
      "Vérifier les rétroviseurs, activer le clignotant, vérifier l'angle mort, puis changer",
      "Changer vite puis signaler",
      "Signaler et changer immédiatement"
    ],
    "answerIndex": 1,
    "explanation": "Rétroviseur → clignotant → angle mort → manœuvre progressive.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "qi0335v",
    "question": "Pour conduire au Bénin, vous devez être en règle avec :",
    "options": [
      "Uniquement le permis",
      "Le permis, la carte grise, l'assurance et le contrôle technique selon le véhicule",
      "Uniquement l'assurance",
      "Rien si on connaît l'agent"
    ],
    "answerIndex": 1,
    "explanation": "Ces documents doivent être présentés lors d'un contrôle.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q1heq8u2",
    "question": "L'assurance responsabilité civile :",
    "options": [
      "Est optionnelle",
      "Est obligatoire et couvre les dommages causés aux tiers",
      "Couvre toujours aussi votre propre véhicule",
      "Sert seulement en cas de vol"
    ],
    "answerIndex": 1,
    "explanation": "L'assurance minimale obligatoire indemnise les victimes que vous pourriez blesser ou priver de biens.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "qgxi7rb",
    "question": "Vos feux de croisement doivent être utilisés :",
    "options": [
      "Seulement quand il n'y a personne",
      "La nuit en agglomération et lorsque la visibilité est réduite",
      "Jamais de jour",
      "Uniquement sur voie express"
    ],
    "answerIndex": 1,
    "explanation": "De nuit en ville et dès que la visibilité baisse (pluie, brume, poussière) : feux de croisement.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q12pj7lx",
    "question": "Un véhicule immobile sur la chaussée la nuit, en panne :",
    "options": [
      "Rien à faire",
      "Doit être signalé : feux de détresse et placement hors de la chaussée si possible",
      "Doit garder ses feux éteints",
      "Doit être poussé au milieu de la route"
    ],
    "answerIndex": 1,
    "explanation": "Signalez le véhicule pour éviter le sur-accident.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q5tiorh",
    "question": "Les sanctions possibles pour une infraction au Code de la route incluent :",
    "options": [
      "L'amende et l'immobilisation du véhicule",
      "La mise en fourrière",
      "Le retrait ou la suspension du permis",
      "Toutes ces réponses"
    ],
    "answerIndex": 3,
    "explanation": "Selon la gravité : amende, immobilisation, fourrière, retrait/suspension du permis, voire des peines pénales.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q50h5p9",
    "question": "Un délit de fuite après un accident est :",
    "options": [
      "Une simple erreur",
      "Une infraction grave pouvant entraîner le retrait du permis et des poursuites pénales",
      "Autorisé si l'accident est léger",
      "Sanctionné seulement si un agent vous voit"
    ],
    "answerIndex": 1,
    "explanation": "Fuir les lieux d'un accident est une infraction très grave : restez sur place et portez secours.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q1fmyag7",
    "question": "En cas d'accident, la première action est de :",
    "options": [
      "Secourir immédiatement les blessés",
      "Protéger les lieux pour éviter un sur-accident",
      "Prendre des photos",
      "Appeler sa famille"
    ],
    "answerIndex": 1,
    "explanation": "Règle PROTÉGER – ALERTER – SECOURIR : on protège d'abord la zone (feux de détresse, balisage), on alerte ensuite les secours.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "q1bdzfrc",
    "question": "Un blessé est inconscient mais respire : il faut le placer :",
    "options": [
      "Debout contre un arbre",
      "En position latérale de sécurité",
      "Sur le dos sans rien faire",
      "Dans votre voiture pour l'emmener"
    ],
    "answerIndex": 1,
    "explanation": "La position latérale de sécurité (PLS) maintient les voies respiratoires dégagées en attendant les secours.",
    "category": "Code de la route",
    "seriesId": "serie4"
  },
  {
    "id": "qnxrh8u",
    "question": "Face à un blessé, il est interdit de :",
    "options": [
      "Le couvrir",
      "Lui donner à boire ou à manger",
      "Lui parler",
      "Écarter les curieux"
    ],
    "answerIndex": 1,
    "explanation": "Ne jamais donner à boire ni à manger à un blessé, et ne pas le déplacer sauf danger immédiat (incendie…).",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q166gi5e",
    "question": "Un panneau triangulaire à bord rouge signale :",
    "options": [
      "Une interdiction",
      "Un danger",
      "Une obligation",
      "Une indication"
    ],
    "answerIndex": 1,
    "explanation": "Le triangle avertit d’un danger. Les cinq panneaux de priorité sont des exceptions.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q125oiin",
    "question": "La fin d’une interdiction se reconnaît par un panneau :",
    "options": [
      "Barré de rouge",
      "Blanc barré de noir",
      "Bleu barré de rouge",
      "Jaune"
    ],
    "answerIndex": 1,
    "explanation": "Le blanc barré de noir reprend le symbole de l’interdiction, en noir.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "qn0eqvq",
    "question": "Au panneau STOP, où faut-il s’arrêter ?",
    "options": [
      "À la limite de la ligne continue",
      "Après la ligne si la voie est libre",
      "Au ralenti si personne ne vient",
      "Là où la visibilité est la meilleure"
    ],
    "answerIndex": 0,
    "explanation": "L’arrêt est complet, à la limite de la ligne continue.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "qyll9gu",
    "question": "La distance de sécurité minimale correspond à :",
    "options": [
      "1 seconde",
      "2 secondes",
      "5 secondes",
      "10 secondes"
    ],
    "answerIndex": 1,
    "explanation": "Au moins 2 secondes entre vous et le véhicule qui précède.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q1je4950",
    "question": "Qui doit attacher sa ceinture dans une voiture ?",
    "options": [
      "Le conducteur seul",
      "Le conducteur et le passager avant",
      "Tous les occupants",
      "Seulement hors agglomération"
    ],
    "answerIndex": 2,
    "explanation": "La ceinture est obligatoire pour tous les occupants, à l’avant comme à l’arrière.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q167vdec",
    "question": "Que signifie PAS en secourisme ?",
    "options": [
      "Protéger, Alerter, Secourir",
      "Prévenir, Aider, Sauver",
      "Placer, Appeler, Soigner",
      "Prudence, Attention, Sécurité"
    ],
    "answerIndex": 0,
    "explanation": "Protéger la zone, alerter les secours, puis secourir la victime.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q126hygt",
    "question": "Le panneau triangulaire à croix noire signifie :",
    "options": [
      "Cédez aux véhicules venant de droite",
      "Cédez aux véhicules venant de gauche",
      "Vous êtes prioritaire",
      "Arrêt obligatoire"
    ],
    "answerIndex": 0,
    "explanation": "C’est la priorité à droite.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q1gnj755",
    "question": "À l’entrée d’un giratoire avec « Cédez le passage », vous devez :",
    "options": [
      "Céder aux véhicules déjà sur l’anneau",
      "Passer en priorité",
      "Céder seulement à droite",
      "Vous arrêter complètement"
    ],
    "answerIndex": 0,
    "explanation": "La priorité est à ceux qui circulent déjà sur l’anneau.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q64xjuu",
    "question": "Face à un feu orange fixe :",
    "options": [
      "Accélérer",
      "S’arrêter si on peut le faire sans danger",
      "Passer toujours",
      "Klaxonner"
    ],
    "answerIndex": 1,
    "explanation": "L’orange fixe impose de s’arrêter, sauf si l’arrêt est trop brusque donc dangereux.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q1n7omxz",
    "question": "Peut-on franchir une ligne continue ?",
    "options": [
      "Oui, pour doubler un vélo",
      "Non, il est interdit de la franchir ou de la chevaucher",
      "Oui si la visibilité est bonne",
      "Oui la nuit"
    ],
    "answerIndex": 1,
    "explanation": "Le franchissement d’une ligne continue est éliminatoire à l’examen.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q1t8rcxx",
    "question": "La distance d’arrêt est égale à :",
    "options": [
      "Distance de réaction + distance de freinage",
      "Distance de freinage seule",
      "Distance de réaction seule",
      "Deux secondes de route"
    ],
    "answerIndex": 0,
    "explanation": "Réaction (≈ 1 s) puis freinage.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "qvwp8sl",
    "question": "À 90 km/h, en 1 seconde de réaction, on parcourt environ :",
    "options": [
      "10 m",
      "25 m",
      "50 m",
      "90 m"
    ],
    "answerIndex": 1,
    "explanation": "90 ÷ 3,6 = 25 m par seconde.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "qjs358t",
    "question": "Sur route mouillée, la distance de freinage est environ :",
    "options": [
      "Identique",
      "Doublée",
      "Divisée par deux",
      "Réduite de 10 %"
    ],
    "answerIndex": 1,
    "explanation": "L’adhérence diminue : prévoyez environ le double.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q3tozrs",
    "question": "Utiliser un téléphone tenu en main en conduisant est :",
    "options": [
      "Toléré en agglomération",
      "Interdit",
      "Autorisé sous 30 km/h",
      "Autorisé aux feux rouges"
    ],
    "answerIndex": 1,
    "explanation": "Interdit, avec amende et retrait de points.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q1j65f03",
    "question": "En cas de somnolence au volant, il faut :",
    "options": [
      "Ouvrir la fenêtre et continuer",
      "S’arrêter dès que possible et se reposer",
      "Monter le son de la radio",
      "Boire un café et rouler"
    ],
    "answerIndex": 1,
    "explanation": "Seule une pause (sieste) traite la fatigue ; les astuces ne suffisent pas.",
    "category": "Code de la route",
    "seriesId": "serie5"
  },
  {
    "id": "q1uxnydg",
    "question": "Le panneau en losange jaune à bordure blanche signifie :",
    "options": [
      "Vous êtes prioritaire à toutes les intersections",
      "Vous devez céder le passage",
      "Arrêt obligatoire",
      "Fin de zone urbaine"
    ],
    "answerIndex": 0,
    "explanation": "Route prioritaire, jusqu’au panneau de fin (même symbole barré de noir).",
    "category": "Code de la route",
    "seriesId": "serie5"
  }
];
