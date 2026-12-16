export type AppTab =
  | 'cours'
  | 'simulateur'
  | 'exercices'
  | 'etude-de-cas'
  | 'evaluation';

export type DemarqueCode = 'AO' | 'PP' | 'AC' | 'AT';

export interface SimulatorScenario {
  id: string;
  title: string;
  sector: string;
  description: string;
  stockInitial: number;
  entrees: number;
  ventes: number;
  demarqueConnue: number;
  stockReel: number;
  prixUnitaire: number;
  chiffreAffaires: number;
  deductKnownFromTheo: boolean;
}

export type ProductIllustrationType =
  | 'eyeshadow'
  | 'perfume-zoe'
  | 'lipstick'
  | 'perfume-storm'
  | 'capsules'
  | 'cream-jar'
  | 'mascara'
  | 'nail-polish'
  | 'jam-jar'
  | 'chocolate'
  | 'olive-oil'
  | 'coffee'
  | 'juice'
  | 'biscuits'
  | 'honey'
  | 'tshirt'
  | 'sweater'
  | 'jeans'
  | 'belt'
  | 'scarf'
  | 'socks'
  | 'cap'
  | 'shower-gel'
  | 'shampoo'
  | 'toothpaste'
  | 'deodorant'
  | 'hand-cream'
  | 'lip-balm'
  | 'soap';

export interface CahierProduct {
  id: string;
  name: string;
  reference: string;
  incidentLabel: string;
  expectedCode: DemarqueCode;
  unitPrice: number;
  quantity: number;
  expectedTotal: number;
  illustration: ProductIllustrationType;
}

export interface InventoryMiaRow {
  id: string;
  designation: string;
  shadeColor: string;
  illustration?: ProductIllustrationType;
  stockInitial: number;
  recu: number;
  vendu: number;
  demarqueConnue: number;
  stockTheorique: number;
  expectedStockReel: number;
  expectedEcart: number;
  prixUnitaire: number;
  expectedMontant: number;
}

export interface MixedEcartCase {
  id: string;
  rayon: string;
  produit: string;
  stockInitial: number;
  entrees: number;
  ventes: number;
  demarqueConnue: number;
  stockReel: number;
  prixUnitaire: number;
  expectedTheo: number;
  expectedEcart: number;
  expectedMontant: number;
  expectedNature: 'demarque' | 'surmarque' | 'equilibre';
  causeExplication: string;
}

export type CompetencyId = 'C1' | 'C2' | 'C3' | 'C4';

export interface CompetencyInfo {
  id: CompetencyId;
  code: string;
  title: string;
  description: string;
}

export type EvalSkillId = 'S1' | 'S2' | 'S3' | 'S4' | 'S5';

export interface EvalSkillInfo {
  id: EvalSkillId;
  label: string;
}

export interface EvaluationCaseQuestion {
  id: string;
  competency: CompetencyId;
  skillId: EvalSkillId;
  label: string;
  type: 'numeric' | 'radio';
  placeholder?: string;
  unit?: string;
  options?: { value: string; label: string }[];
  correctValue?: number;
  acceptNegativeEquivalent?: boolean;
  tolerance?: number;
  correctOptionValue?: string;
  expectedDisplay: string;
  explanation: string;
}

export interface EvaluationCase {
  id: string;
  title: string;
  subtitle: string;
  metrics: { label: string; value: string }[];
  highlightNote: string;
  questions: EvaluationCaseQuestion[];
}

