import { DemarqueCode, SimulatorScenario } from '../types/stock';

export interface CodeInfo {
  code: DemarqueCode;
  label: string;
  description: string;
  example: string;
}

export const DEMARQUE_CODES: CodeInfo[] = [
  {
    code: 'AO',
    label: 'Article Ouvert',
    description:
      'Produit dont l’emballage a été ouvert ou déchiré par un client en rayon, le rendant invendable.',
    example:
      'Flacon de parfum « Storm » déballé en rayon = 1 article ouvert en démarque connue.',
  },
  {
    code: 'PP',
    label: 'Produit Périmé',
    description:
      'Article dont la date limite de consommation (DLC) ou d’utilisation (PAO/DLUO) est dépassée et qui doit être retiré.',
    example: 'Boîtes de gélules antioxydantes dépassant la date de validité.',
  },
  {
    code: 'AC',
    label: 'Article Cassé',
    description:
      'Produit abîmé, tombé, renversé ou détérioré lors de la mise en rayon, de la manutention ou par un client.',
    example: 'Fard à paupière renversé ou rouge à lèvres écrasé.',
  },
  {
    code: 'AT',
    label: 'Article Test',
    description:
      'Produit prélevé volontairement dans le stock marchand pour servir de testeur ou de modèle de démonstration.',
    example: 'Parfum Zoé posé sur le présentoir pour faire sentir la fragrance.',
  },
];

export const COURSE_QUIZ = [
  {
    id: 'q1',
    question:
      'Lors de l’inventaire, vous comptez 18 shampoings en rayon alors que l’ordinateur indique 21 unités. Que constatez-vous ?',
    options: [
      'Une surmarque de +3 produits',
      'Une démarque de -3 produits',
      'Un stock équilibré',
    ],
    correctIndex: 1,
    explanation:
      'Stock Réel (18) − Stock Théorique (21) = −3. Le résultat est négatif : il manque 3 produits, c’est donc une démarque.',
  },
  {
    id: 'q2',
    question:
      'Un client fait tomber un flacon de parfum qui se brise. Vous le notez dans le cahier de démarque. De quel type de démarque s’agit-il ?',
    options: [
      'Démarque inconnue (code PP)',
      'Surmarque (code AO)',
      'Démarque connue (code AC)',
    ],
    correctIndex: 2,
    explanation:
      'La cause de la perte est identifiée (casse en rayon) et enregistrée avec le code AC (Article Cassé) : c’est de la démarque connue.',
  },
  {
    id: 'q3',
    question:
      'Comment s’explique une surmarque (+2 produits en rayon par rapport à l’ordinateur) ?',
    options: [
      'Des vols à l’étalage non détectés',
      'Une erreur de caisse ou une livraison non enregistrée au PAD',
      'Des produits périmés jetés à la poubelle',
    ],
    correctIndex: 1,
    explanation:
      'Les vols et la casse diminuent le stock réel (démarque). Une surmarque (+ de stock réel que théorique) vient souvent d’une erreur de saisie à la réception (PAD) ou d’un mauvais code-barres scanné en caisse.',
  },
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'parfumerie-demarque',
    title: 'Parfumerie : Vol & casse en rayon',
    sector: 'Cosmétique',
    description:
      'Situation classique avec de la casse enregistrée et des vols de petits produits.',
    stockInitial: 20,
    entrees: 30,
    ventes: 25,
    demarqueConnue: 2,
    stockReel: 19,
    prixUnitaire: 15,
    chiffreAffaires: 3000,
    deductKnownFromTheo: false,
  },
  {
    id: 'epicerie-surmarque',
    title: 'Épicerie : Erreur de scan en caisse',
    sector: 'Alimentaire',
    description:
      'La caissière a passé 2 fois un autre parfum au lieu de celui-ci : il reste trop de stock réel.',
    stockInitial: 15,
    entrees: 20,
    ventes: 18,
    demarqueConnue: 0,
    stockReel: 20,
    prixUnitaire: 4.5,
    chiffreAffaires: 1200,
    deductKnownFromTheo: true,
  },
  {
    id: 'beaute-critique',
    title: 'Maquillage : Alerte démarque inconnue',
    sector: 'Beauté',
    description:
      'Taux de démarque supérieur à 2 % : un plan d’action antivol est nécessaire.',
    stockInitial: 25,
    entrees: 40,
    ventes: 35,
    demarqueConnue: 1,
    stockReel: 23,
    prixUnitaire: 12,
    chiffreAffaires: 2400,
    deductKnownFromTheo: true,
  },
  {
    id: 'equilibre',
    title: 'Stock maîtrisé : Écart nul',
    sector: 'Prêt-à-porter',
    description:
      'Toutes les entrées (PAD), ventes et démarques connues ont été rigoureusement saisies.',
    stockInitial: 12,
    entrees: 18,
    ventes: 19,
    demarqueConnue: 1,
    stockReel: 10,
    prixUnitaire: 29,
    chiffreAffaires: 4500,
    deductKnownFromTheo: true,
  },
];
