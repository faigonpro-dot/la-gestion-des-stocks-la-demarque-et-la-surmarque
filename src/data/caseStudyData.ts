import { DemarqueCode } from '../types/stock';

export interface CaseStep1Item {
  id: string;
  ref: string;
  designation: string;
  incident: string;
  expectedCode: DemarqueCode;
  unitPrice: number;
  qty: number;
  expectedTotal: number;
}

export interface CaseStep2Row {
  id: string;
  designation: string;
  stockInitial: number;
  recu: number;
  vendu: number;
  expectedTheo: number;
  stockReel: number;
  expectedEcart: number;
  prixUnitaire: number;
  expectedMontant: number;
}

export const CASE_STUDY_META = {
  storeName: 'Parfumerie & Beauté L’Éclat',
  rayon: 'Rayon Soins & Maquillage',
  period: 'Inventaire trimestriel — 4e trimestre',
  role: 'Stagiaire Bac Pro Métiers du Commerce et de la Vente',
  chiffreAffaires: 7700,
};

export const CASE_STEP1_ITEMS: CaseStep1Item[] = [
  {
    id: 'cs1',
    ref: 'PA104',
    designation: 'Eau de Parfum Ambre 50 ml',
    incident: '1 flacon tombé et brisé lors du réassort',
    expectedCode: 'AC',
    unitPrice: 52,
    qty: 1,
    expectedTotal: 52,
  },
  {
    id: 'cs2',
    ref: 'CV208',
    designation: 'Crème Visage Éclat Jour',
    incident: '4 pots retirés car date limite dépassée',
    expectedCode: 'PP',
    unitPrice: 24,
    qty: 4,
    expectedTotal: 96,
  },
  {
    id: 'cs3',
    ref: 'BL019',
    designation: 'Baume Lèvres Douceur',
    incident: '2 baumes prélevés pour le présentoir testeur',
    expectedCode: 'AT',
    unitPrice: 11,
    qty: 2,
    expectedTotal: 22,
  },
];

export const CASE_STEP1_EXPECTED_TOTAL = 170;

export const CASE_STEP2_ROWS: CaseStep2Row[] = [
  {
    id: 'r1',
    designation: 'Eau de Parfum Ambre 50 ml',
    stockInitial: 15,
    recu: 10,
    vendu: 15,
    expectedTheo: 10,
    stockReel: 9,
    expectedEcart: -1,
    prixUnitaire: 52,
    expectedMontant: -52,
  },
  {
    id: 'r2',
    designation: 'Crème Visage Éclat Jour',
    stockInitial: 20,
    recu: 12,
    vendu: 20,
    expectedTheo: 12,
    stockReel: 10,
    expectedEcart: -2,
    prixUnitaire: 24,
    expectedMontant: -48,
  },
  {
    id: 'r3',
    designation: 'Baume Lèvres Douceur',
    stockInitial: 30,
    recu: 20,
    vendu: 30,
    expectedTheo: 20,
    stockReel: 22,
    expectedEcart: 2,
    prixUnitaire: 11,
    expectedMontant: 22,
  },
  {
    id: 'r4',
    designation: 'Sérum Nuit Intense 30 ml',
    stockInitial: 10,
    recu: 8,
    vendu: 9,
    expectedTheo: 9,
    stockReel: 7,
    expectedEcart: -2,
    prixUnitaire: 38,
    expectedMontant: -76,
  },
];

export const CASE_STEP2_NET_VALUE = -154; // -52 - 48 + 22 - 76 = -154 € (154 € de perte nette)
export const CASE_EXPECTED_RATE = 2; // (154 / 7700) * 100 = 2.00 %

export const CASE_ACTION_OPTIONS = [
  {
    id: 'a1',
    label: 'Poser des pastilles antivol sur les sérums et parfums exposés en libre-service',
    isRecommended: true,
    feedback: 'Pertinent : réduit directement la démarque inconnue liée au vol à l’étalage sur les produits chers.',
  },
  {
    id: 'a2',
    label: 'Supprimer complètement l’inventaire physique pour gagner du temps',
    isRecommended: false,
    feedback: 'Contre-productif : sans inventaire physique (stock réel), il est impossible de détecter la démarque inconnue.',
  },
  {
    id: 'a3',
    label: 'Rappeler à l’équipe caisse de biper chaque variante individuellement (éviter la touche « ×2 » sur un autre parfum)',
    isRecommended: true,
    feedback: 'Pertinent : élimine les erreurs de scannage qui créent à la fois des surmarques et des démarques artificielles.',
  },
  {
    id: 'a4',
    label: 'Mettre en place un contrôle systématique des dates (rotation FIFO) pour éviter les crèmes périmées',
    isRecommended: true,
    feedback: 'Pertinent : limite la démarque connue liée aux produits périmés (PP) en plaçant les plus anciens devant.',
  },
];
