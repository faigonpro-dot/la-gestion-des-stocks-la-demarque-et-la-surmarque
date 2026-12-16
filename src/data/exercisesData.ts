import {
  CahierProduct,
  DemarqueCode,
  InventoryMiaRow,
  MixedEcartCase,
  ProductIllustrationType,
} from '../types/stock';

export interface IncidentTemplate {
  code: DemarqueCode;
  singular: string;
  plural: string;
  minQty: number;
  maxQty: number;
}

export interface ProductTemplate {
  id: string;
  name: string;
  reference: string;
  unitPriceOptions: number[];
  illustration: ProductIllustrationType;
  incidents: IncidentTemplate[];
}

export interface CahierRayon {
  id: string;
  label: string;
  products: ProductTemplate[];
}

export const CAHIER_RAYONS: CahierRayon[] = [
  {
    id: 'parfumerie',
    label: 'Parfumerie & Beauté',
    products: [
      {
        id: 'p-eyeshadow',
        name: 'Fard à paupière bleu nuit',
        reference: 'M8945',
        unitPriceOptions: [12, 14, 15],
        illustration: 'eyeshadow',
        incidents: [
          { code: 'AC', singular: 'produit renversé', plural: 'produits renversés', minQty: 1, maxQty: 4 },
          { code: 'AT', singular: 'produit en testeur', plural: 'produits en testeur', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'p-zoe',
        name: 'Parfum Zoé 50 ml',
        reference: 'P1257',
        unitPriceOptions: [45, 48, 52],
        illustration: 'perfume-zoe',
        incidents: [
          { code: 'AT', singular: 'produit en test', plural: 'produits en test', minQty: 1, maxQty: 2 },
          { code: 'AC', singular: 'flacon cassé', plural: 'flacons cassés', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'p-lipstick',
        name: 'Rouge à lèvres Mia fuchsia',
        reference: 'M212',
        unitPriceOptions: [9.5, 10.5, 11.5],
        illustration: 'lipstick',
        incidents: [
          { code: 'AC', singular: 'produit cassé', plural: 'produits cassés', minQty: 1, maxQty: 4 },
          { code: 'AT', singular: 'produit utilisé en test', plural: 'produits utilisés en test', minQty: 1, maxQty: 3 },
        ],
      },
      {
        id: 'p-storm',
        name: 'Parfum Storm 75 ml',
        reference: 'P3410',
        unitPriceOptions: [64, 58, 62],
        illustration: 'perfume-storm',
        incidents: [
          { code: 'AO', singular: 'article ouvert', plural: 'articles ouverts', minQty: 1, maxQty: 3 },
          { code: 'AC', singular: 'flacon brisé', plural: 'flacons brisés', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'p-capsules',
        name: 'Gélules protection antioxydant',
        reference: 'D063',
        unitPriceOptions: [17, 15, 19],
        illustration: 'capsules',
        incidents: [
          { code: 'PP', singular: 'produit périmé', plural: 'produits périmés', minQty: 4, maxQty: 15 },
          { code: 'AO', singular: 'boîte ouverte', plural: 'boîtes ouvertes', minQty: 1, maxQty: 3 },
        ],
      },
      {
        id: 'p-cream',
        name: 'Crème hydratante visage 50 ml',
        reference: 'C408',
        unitPriceOptions: [22, 24, 26],
        illustration: 'cream-jar',
        incidents: [
          { code: 'PP', singular: 'pot périmé (DLC dépassée)', plural: 'pots périmés (DLC dépassée)', minQty: 2, maxQty: 8 },
          { code: 'AO', singular: 'pot ouvert en rayon', plural: 'pots ouverts en rayon', minQty: 1, maxQty: 3 },
        ],
      },
      {
        id: 'p-mascara',
        name: 'Mascara Volume Noir',
        reference: 'M518',
        unitPriceOptions: [13, 14.5, 16],
        illustration: 'mascara',
        incidents: [
          { code: 'AO', singular: 'tube ouvert par un client', plural: 'tubes ouverts par des clients', minQty: 1, maxQty: 4 },
          { code: 'AT', singular: 'article prélevé en test', plural: 'articles prélevés en test', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'p-nail',
        name: 'Vernis à ongles corail',
        reference: 'V109',
        unitPriceOptions: [6.5, 7.5, 8],
        illustration: 'nail-polish',
        incidents: [
          { code: 'AC', singular: 'flacon cassé au sol', plural: 'flacons cassés au sol', minQty: 1, maxQty: 5 },
          { code: 'PP', singular: 'flacon périmé', plural: 'flacons périmés', minQty: 3, maxQty: 10 },
        ],
      },
    ],
  },
  {
    id: 'epicerie',
    label: 'Épicerie & Boissons',
    products: [
      {
        id: 'e-jam',
        name: 'Confiture de fraises 350 g',
        reference: 'E204',
        unitPriceOptions: [4.5, 5, 5.5],
        illustration: 'jam-jar',
        incidents: [
          { code: 'AC', singular: 'pot cassé en rayon', plural: 'pots cassés en rayon', minQty: 1, maxQty: 4 },
          { code: 'PP', singular: 'pot périmé', plural: 'pots périmés', minQty: 3, maxQty: 10 },
        ],
      },
      {
        id: 'e-choco',
        name: 'Tablette chocolat noir 70 %',
        reference: 'E115',
        unitPriceOptions: [3, 3.5, 4],
        illustration: 'chocolate',
        incidents: [
          { code: 'AO', singular: 'emballage déchiré', plural: 'emballages déchirés', minQty: 1, maxQty: 5 },
          { code: 'PP', singular: 'tablette périmée', plural: 'tablettes périmées', minQty: 4, maxQty: 14 },
        ],
      },
      {
        id: 'e-oil',
        name: 'Huile d’olive vierge 75 cl',
        reference: 'E330',
        unitPriceOptions: [11, 12.5, 14],
        illustration: 'olive-oil',
        incidents: [
          { code: 'AC', singular: 'bouteille cassée', plural: 'bouteilles cassées', minQty: 1, maxQty: 3 },
          { code: 'AT', singular: 'bouteille en dégustation', plural: 'bouteilles en dégustation', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'e-coffee',
        name: 'Café moulu Arabica 250 g',
        reference: 'E418',
        unitPriceOptions: [5.5, 6, 6.5],
        illustration: 'coffee',
        incidents: [
          { code: 'AO', singular: 'paquet ouvert', plural: 'paquets ouverts', minQty: 1, maxQty: 4 },
          { code: 'PP', singular: 'paquet périmé', plural: 'paquets périmés', minQty: 3, maxQty: 9 },
        ],
      },
      {
        id: 'e-juice',
        name: 'Jus d’orange pressé 1 L',
        reference: 'B502',
        unitPriceOptions: [3.5, 4, 4.5],
        illustration: 'juice',
        incidents: [
          { code: 'PP', singular: 'bouteille périmée (DLC)', plural: 'bouteilles périmées (DLC)', minQty: 5, maxQty: 16 },
          { code: 'AC', singular: 'brique percée', plural: 'briques percées', minQty: 2, maxQty: 5 },
        ],
      },
      {
        id: 'e-biscuits',
        name: 'Boîte de sablés pur beurre',
        reference: 'E612',
        unitPriceOptions: [4, 4.5, 5],
        illustration: 'biscuits',
        incidents: [
          { code: 'AT', singular: 'boîte en dégustation client', plural: 'boîtes en dégustation client', minQty: 1, maxQty: 3 },
          { code: 'AO', singular: 'boîte ouverte', plural: 'boîtes ouvertes', minQty: 1, maxQty: 4 },
        ],
      },
      {
        id: 'e-honey',
        name: 'Pot de miel de lavande 500 g',
        reference: 'E705',
        unitPriceOptions: [9, 10.5, 12],
        illustration: 'honey',
        incidents: [
          { code: 'AC', singular: 'pot fissuré', plural: 'pots fissurés', minQty: 1, maxQty: 3 },
          { code: 'PP', singular: 'pot périmé', plural: 'pots périmés', minQty: 2, maxQty: 6 },
        ],
      },
    ],
  },
  {
    id: 'pret-a-porter',
    label: 'Prêt-à-porter & Accessoires',
    products: [
      {
        id: 'm-tshirt',
        name: 'T-shirt coton bio uni',
        reference: 'T104',
        unitPriceOptions: [15, 18, 20],
        illustration: 'tshirt',
        incidents: [
          { code: 'AC', singular: 'article taché au maquillage', plural: 'articles tachés au maquillage', minQty: 1, maxQty: 4 },
          { code: 'AO', singular: 'lot déballé incomplet', plural: 'lots déballés incomplets', minQty: 1, maxQty: 3 },
        ],
      },
      {
        id: 'm-sweater',
        name: 'Pull maille fine col V',
        reference: 'P218',
        unitPriceOptions: [35, 39, 42],
        illustration: 'sweater',
        incidents: [
          { code: 'AC', singular: 'pull accroché (maille filée)', plural: 'pulls accrochés (maille filée)', minQty: 1, maxQty: 3 },
          { code: 'AT', singular: 'modèle exposé en vitrine abîmé', plural: 'modèles exposés en vitrine abîmés', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'm-jeans',
        name: 'Jean coupe droite brut',
        reference: 'J305',
        unitPriceOptions: [45, 49, 55],
        illustration: 'jeans',
        incidents: [
          { code: 'AC', singular: 'article décousu en cabine', plural: 'articles décousus en cabine', minQty: 1, maxQty: 2 },
          { code: 'AT', singular: 'article modèle de démonstration', plural: 'articles modèles de démonstration', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'm-belt',
        name: 'Ceinture cuir véritable',
        reference: 'A412',
        unitPriceOptions: [24, 26, 29],
        illustration: 'belt',
        incidents: [
          { code: 'AC', singular: 'boucle cassée', plural: 'boucles cassées', minQty: 1, maxQty: 3 },
          { code: 'AO', singular: 'coffret ouvert', plural: 'coffrets ouverts', minQty: 1, maxQty: 3 },
        ],
      },
      {
        id: 'm-scarf',
        name: 'Foulard imprimé satin',
        reference: 'A520',
        unitPriceOptions: [16, 19, 22],
        illustration: 'scarf',
        incidents: [
          { code: 'AC', singular: 'foulard déchiré', plural: 'foulards déchirés', minQty: 1, maxQty: 3 },
          { code: 'AT', singular: 'foulard sur mannequin', plural: 'foulards sur mannequin', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'm-socks',
        name: 'Lot de 3 paires de chaussettes',
        reference: 'C608',
        unitPriceOptions: [10, 12, 14],
        illustration: 'socks',
        incidents: [
          { code: 'AO', singular: 'emballage ouvert', plural: 'emballages ouverts', minQty: 2, maxQty: 6 },
          { code: 'AC', singular: 'article abîmé', plural: 'articles abîmés', minQty: 1, maxQty: 4 },
        ],
      },
      {
        id: 'm-cap',
        name: 'Casquette toile coton',
        reference: 'A715',
        unitPriceOptions: [14, 15, 18],
        illustration: 'cap',
        incidents: [
          { code: 'AC', singular: 'visière déformée', plural: 'visières déformées', minQty: 1, maxQty: 4 },
          { code: 'AT', singular: 'modèle d’essayage usé', plural: 'modèles d’essayage usés', minQty: 1, maxQty: 2 },
        ],
      },
    ],
  },
  {
    id: 'hygiene',
    label: 'Hygiène & Parapharmacie',
    products: [
      {
        id: 'h-gel',
        name: 'Gel douche Monoï 250 ml',
        reference: 'H112',
        unitPriceOptions: [4.5, 5, 5.5],
        illustration: 'shower-gel',
        incidents: [
          { code: 'AC', singular: 'flacon renversé', plural: 'flacons renversés', minQty: 1, maxQty: 4 },
          { code: 'PP', singular: 'flacon périmé', plural: 'flacons périmés', minQty: 3, maxQty: 10 },
        ],
      },
      {
        id: 'h-shampoo',
        name: 'Shampoing doux fortifiant',
        reference: 'H225',
        unitPriceOptions: [7, 8.5, 9],
        illustration: 'shampoo',
        incidents: [
          { code: 'AC', singular: 'bouchon cassé en mise en rayon', plural: 'bouchons cassés en mise en rayon', minQty: 1, maxQty: 4 },
          { code: 'AO', singular: 'flacon ouvert en rayon', plural: 'flacons ouverts en rayon', minQty: 1, maxQty: 3 },
        ],
      },
      {
        id: 'h-tooth',
        name: 'Dentifrice fraîcheur menthe',
        reference: 'H304',
        unitPriceOptions: [3.5, 4, 4.5],
        illustration: 'toothpaste',
        incidents: [
          { code: 'AO', singular: 'étui ouvert', plural: 'étuis ouverts', minQty: 2, maxQty: 6 },
          { code: 'PP', singular: 'tube périmé', plural: 'tubes périmés', minQty: 4, maxQty: 12 },
        ],
      },
      {
        id: 'h-deo',
        name: 'Déodorant bille sans alcool',
        reference: 'H419',
        unitPriceOptions: [5, 5.5, 6],
        illustration: 'deodorant',
        incidents: [
          { code: 'AO', singular: 'article ouvert', plural: 'articles ouverts', minQty: 1, maxQty: 4 },
          { code: 'PP', singular: 'produit périmé', plural: 'produits périmés', minQty: 3, maxQty: 9 },
        ],
      },
      {
        id: 'h-hand',
        name: 'Crème mains Karité 75 ml',
        reference: 'H507',
        unitPriceOptions: [7.5, 8, 9],
        illustration: 'hand-cream',
        incidents: [
          { code: 'AT', singular: 'tube mis en testeur', plural: 'tubes mis en testeur', minQty: 1, maxQty: 3 },
          { code: 'PP', singular: 'tube périmé', plural: 'tubes périmés', minQty: 3, maxQty: 8 },
        ],
      },
      {
        id: 'h-balm',
        name: 'Baume à lèvres réparateur',
        reference: 'H614',
        unitPriceOptions: [4, 4.5, 5],
        illustration: 'lip-balm',
        incidents: [
          { code: 'AO', singular: 'stick ouvert par un client', plural: 'sticks ouverts par des clients', minQty: 1, maxQty: 5 },
          { code: 'AT', singular: 'stick en testeur caisse', plural: 'sticks en testeur caisse', minQty: 1, maxQty: 2 },
        ],
      },
      {
        id: 'h-soap',
        name: 'Savon surgras amande douce',
        reference: 'H720',
        unitPriceOptions: [5.5, 6, 7],
        illustration: 'soap',
        incidents: [
          { code: 'AC', singular: 'savon écrasé', plural: 'savons écrasés', minQty: 1, maxQty: 4 },
          { code: 'AT', singular: 'savon de démonstration', plural: 'savons de démonstration', minQty: 1, maxQty: 2 },
        ],
      },
    ],
  },
];

const pickRandom = <T,>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const shuffle = <T,>(arr: T[]): T[] => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export interface GeneratedCahierExercise {
  rayonId: string;
  rayonLabel: string;
  products: CahierProduct[];
  expectedTotal: number;
}

export const generateRandomCahierExercise = (
  rayonFilter = 'all',
  previousRayonId?: string
): GeneratedCahierExercise => {
  let chosenRayon: CahierRayon;
  if (rayonFilter !== 'all') {
    chosenRayon =
      CAHIER_RAYONS.find((r) => r.id === rayonFilter) ?? CAHIER_RAYONS[0];
  } else {
    const candidates =
      previousRayonId && CAHIER_RAYONS.length > 1
        ? CAHIER_RAYONS.filter((r) => r.id !== previousRayonId)
        : CAHIER_RAYONS;
    chosenRayon = pickRandom(candidates);
  }

  const pickedTemplates = shuffle(chosenRayon.products).slice(0, 5);
  const usedCodes = new Set<DemarqueCode>();

  const products: CahierProduct[] = pickedTemplates.map((tpl, index) => {
    // Prefer an incident whose code hasn't appeared yet so students practice varied codes
    const unseenIncidents = tpl.incidents.filter((inc) => !usedCodes.has(inc.code));
    const incident =
      unseenIncidents.length > 0
        ? pickRandom(unseenIncidents)
        : pickRandom(tpl.incidents);
    usedCodes.add(incident.code);

    const quantity = randomInt(incident.minQty, incident.maxQty);
    const unitPrice = pickRandom(tpl.unitPriceOptions);
    const expectedTotal = Math.round(unitPrice * quantity * 100) / 100;
    const incidentLabel = `${quantity} ${
      quantity > 1 ? incident.plural : incident.singular
    }`;

    return {
      id: `${tpl.id}-${index}-${Date.now()}`,
      name: tpl.name,
      reference: tpl.reference,
      incidentLabel,
      expectedCode: incident.code,
      unitPrice,
      quantity,
      expectedTotal,
      illustration: tpl.illustration,
    };
  });

  const expectedTotal =
    Math.round(products.reduce((acc, p) => acc + p.expectedTotal, 0) * 100) /
    100;

  return {
    rayonId: chosenRayon.id,
    rayonLabel: chosenRayon.label,
    products,
    expectedTotal,
  };
};

export const CAHIER_DEMARQUE_PRODUCTS: CahierProduct[] = [
  {
    id: 'p1',
    name: 'Fard à paupière bleu nuit',
    reference: 'M8945',
    incidentLabel: '1 produit renversé',
    expectedCode: 'AC',
    unitPrice: 12,
    quantity: 1,
    expectedTotal: 12,
    illustration: 'eyeshadow',
  },
  {
    id: 'p2',
    name: 'Parfum Zoé',
    reference: 'P1257',
    incidentLabel: '1 produit en test',
    expectedCode: 'AT',
    unitPrice: 45,
    quantity: 1,
    expectedTotal: 45,
    illustration: 'perfume-zoe',
  },
  {
    id: 'p3',
    name: 'Rouge à lèvres Mia fuchsia',
    reference: 'M212',
    incidentLabel: '1 produit cassé',
    expectedCode: 'AC',
    unitPrice: 9.5,
    quantity: 1,
    expectedTotal: 9.5,
    illustration: 'lipstick',
  },
  {
    id: 'p4',
    name: 'Parfum Storm',
    reference: 'P3410',
    incidentLabel: '1 article ouvert',
    expectedCode: 'AO',
    unitPrice: 64,
    quantity: 1,
    expectedTotal: 64,
    illustration: 'perfume-storm',
  },
  {
    id: 'p5',
    name: 'Gélules protection antioxydant',
    reference: 'D063',
    incidentLabel: '15 produits périmés',
    expectedCode: 'PP',
    unitPrice: 17,
    quantity: 15,
    expectedTotal: 255,
    illustration: 'capsules',
  },
];

export const CAHIER_EXPECTED_TOTAL = 385.5;

export const INVENTORY_MIA_ROWS: InventoryMiaRow[] = [
  {
    id: 'mia-rose',
    designation: 'Mia Rose',
    shadeColor: '#E11D48',
    stockInitial: 20,
    recu: 10,
    vendu: 10,
    demarqueConnue: 0,
    stockTheorique: 20,
    expectedStockReel: 20,
    expectedEcart: 0,
    prixUnitaire: 12.5,
    expectedMontant: 0,
  },
  {
    id: 'mia-rose-pale',
    designation: 'Mia Rose pale',
    shadeColor: '#F472B6',
    stockInitial: 15,
    recu: 10,
    vendu: 5,
    demarqueConnue: 0,
    stockTheorique: 20,
    expectedStockReel: 19,
    expectedEcart: -1,
    prixUnitaire: 10.5,
    expectedMontant: -10.5,
  },
  {
    id: 'mia-fuchsia',
    designation: 'Mia fuchsia',
    shadeColor: '#D946EF',
    stockInitial: 10,
    recu: 10,
    vendu: 3,
    demarqueConnue: 1,
    stockTheorique: 16,
    expectedStockReel: 16,
    expectedEcart: 0,
    prixUnitaire: 9.5,
    expectedMontant: 0,
  },
  {
    id: 'mia-pourpre',
    designation: 'Mia Pourpre',
    shadeColor: '#9333EA',
    stockInitial: 5,
    recu: 10,
    vendu: 2,
    demarqueConnue: 0,
    stockTheorique: 13,
    expectedStockReel: 13,
    expectedEcart: 0,
    prixUnitaire: 11.0,
    expectedMontant: 0,
  },
  {
    id: 'mia-intense',
    designation: 'Mia Intense',
    shadeColor: '#881337',
    stockInitial: 2,
    recu: 10,
    vendu: 2,
    demarqueConnue: 0,
    stockTheorique: 10,
    expectedStockReel: 8,
    expectedEcart: -2,
    prixUnitaire: 10.0,
    expectedMontant: -20.0,
  },
  {
    id: 'mia-rouge-pur',
    designation: 'Mia Rouge pur',
    shadeColor: '#DC2626',
    stockInitial: 10,
    recu: 10,
    vendu: 5,
    demarqueConnue: 0,
    stockTheorique: 15,
    expectedStockReel: 15,
    expectedEcart: 0,
    prixUnitaire: 11.5,
    expectedMontant: 0,
  },
];

export const INVENTORY_MIA_EXPECTED_TOTAL = -30.5;
export const INVENTORY_MIA_CA = 1525; // 30.50 / 1525 * 100 = 2.00 %

export interface GeneratedInventoryExercise {
  rayonId: string;
  rayonLabel: string;
  rows: InventoryMiaRow[];
  expectedTotal: number;
  ca: number;
  expectedTaux: number;
}

export const generateRandomInventoryExercise = (
  rayonFilter = 'all',
  previousRayonId?: string
): GeneratedInventoryExercise => {
  let chosenRayon: CahierRayon;
  if (rayonFilter !== 'all') {
    chosenRayon =
      CAHIER_RAYONS.find((r) => r.id === rayonFilter) ?? CAHIER_RAYONS[0];
  } else {
    const candidates =
      previousRayonId && CAHIER_RAYONS.length > 1
        ? CAHIER_RAYONS.filter((r) => r.id !== previousRayonId)
        : CAHIER_RAYONS;
    chosenRayon = pickRandom(candidates);
  }

  const pickedTemplates = shuffle(chosenRayon.products).slice(0, 6);
  // Pick 2 or 3 indices that will have unknown shrinkage (ecart < 0)
  const shortageCount = randomInt(2, 3);
  const shortageIndices = new Set(
    shuffle([0, 1, 2, 3, 4, 5]).slice(0, shortageCount)
  );
  // Pick 1 index that has a small known démarque already recorded
  const knownIndex = randomInt(0, 5);

  const rows: InventoryMiaRow[] = pickedTemplates.map((tpl, idx) => {
    const stockInitial = randomInt(6, 22);
    const recu = randomInt(5, 16);
    const maxVendu = Math.max(2, stockInitial + recu - 6);
    const vendu = randomInt(2, Math.min(18, maxVendu));
    const demarqueConnue = idx === knownIndex ? 1 : 0;
    const stockTheorique = stockInitial + recu - vendu - demarqueConnue;

    const ecart = shortageIndices.has(idx)
      ? -randomInt(1, Math.min(3, Math.max(1, stockTheorique - 1)))
      : 0;
    const expectedStockReel = stockTheorique + ecart;
    const prixUnitaire = pickRandom(tpl.unitPriceOptions);
    const expectedMontant = Math.round(ecart * prixUnitaire * 100) / 100;

    return {
      id: `${tpl.id}-inv-${idx}-${Date.now()}`,
      designation: tpl.name,
      shadeColor: '#6366F1',
      illustration: tpl.illustration,
      stockInitial,
      recu,
      vendu,
      demarqueConnue,
      stockTheorique,
      expectedStockReel,
      expectedEcart: ecart,
      prixUnitaire,
      expectedMontant,
    };
  });

  const expectedTotal =
    Math.round(rows.reduce((acc, r) => acc + r.expectedMontant, 0) * 100) / 100;
  const absTotal = Math.abs(expectedTotal);

  const caCandidates = [
    1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 8000, 10000,
  ];
  let bestCa = 2000;
  let bestDiff = Infinity;
  for (const candidate of caCandidates) {
    const rate = (absTotal / candidate) * 100;
    const diff = Math.abs(rate - 1.8);
    if (rate >= 0.6 && rate <= 3.5 && diff < bestDiff) {
      bestDiff = diff;
      bestCa = candidate;
    }
  }
  const expectedTaux = Math.round((absTotal / bestCa) * 10000) / 100;

  return {
    rayonId: chosenRayon.id,
    rayonLabel: chosenRayon.label,
    rows,
    expectedTotal,
    ca: bestCa,
    expectedTaux,
  };
};

export const MIXED_ECART_CASES: MixedEcartCase[] = [
  {
    id: 'case-1',
    rayon: 'Soins du corps',
    produit: 'Crème mains Karité 75 ml',
    stockInitial: 12,
    entrees: 24,
    ventes: 18,
    demarqueConnue: 0,
    stockReel: 20,
    prixUnitaire: 8,
    expectedTheo: 18,
    expectedEcart: 2,
    expectedMontant: 16,
    expectedNature: 'surmarque',
    causeExplication:
      'Stock Réel (20) − Stock Théorique (18) = +2. Il y a 2 tubes en trop : probablement une erreur de passage en caisse (une autre crème scannée à la place).',
  },
  {
    id: 'case-2',
    rayon: 'Hygiène & Bain',
    produit: 'Gel douche Monoï 250 ml',
    stockInitial: 30,
    entrees: 20,
    ventes: 27,
    demarqueConnue: 0,
    stockReel: 19,
    prixUnitaire: 5.5,
    expectedTheo: 23,
    expectedEcart: -4,
    expectedMontant: -22,
    expectedNature: 'demarque',
    causeExplication:
      'Stock Théorique = 30 + 20 − 27 = 23. Écart = 19 − 23 = −4 produits (−22,00 €). C’est une démarque (casse non notée, vol ou erreur de réception).',
  },
  {
    id: 'case-3',
    rayon: 'Démaquillants',
    produit: 'Eau micellaire Bio 400 ml',
    stockInitial: 8,
    entrees: 12,
    ventes: 12,
    demarqueConnue: 0,
    stockReel: 11,
    prixUnitaire: 11,
    expectedTheo: 8,
    expectedEcart: 3,
    expectedMontant: 33,
    expectedNature: 'surmarque',
    causeExplication:
      'Stock Théorique = 8 + 12 − 12 = 8. Écart = 11 − 8 = +3 produits (+33,00 €). Surmarque due par exemple à 3 flacons non bippés au PAD lors de la livraison.',
  },
  {
    id: 'case-4',
    rayon: 'Soins capillaires',
    produit: 'Masque réparateur Argan',
    stockInitial: 15,
    entrees: 10,
    ventes: 15,
    demarqueConnue: 0,
    stockReel: 10,
    prixUnitaire: 13,
    expectedTheo: 10,
    expectedEcart: 0,
    expectedMontant: 0,
    expectedNature: 'equilibre',
    causeExplication:
      'Stock Théorique = 15 + 10 − 15 = 10. Stock Réel = 10. Écart = 0 : gestion parfaite du rayon.',
  },
  {
    id: 'case-5',
    rayon: 'Maquillage yeux',
    produit: 'Mascara Volume Noir',
    stockInitial: 20,
    entrees: 15,
    ventes: 18,
    demarqueConnue: 0,
    stockReel: 12,
    prixUnitaire: 14,
    expectedTheo: 17,
    expectedEcart: -5,
    expectedMontant: -70,
    expectedNature: 'demarque',
    causeExplication:
      'Stock Théorique = 20 + 15 − 18 = 17. Écart = 12 − 17 = −5 produits (−70,00 €). Les mascaras sont de petits articles très exposés au vol à l’étalage.',
  },
];

export const generateRandomMixedCases = (): MixedEcartCase[] => {
  const allProductsWithRayon = CAHIER_RAYONS.flatMap((r) =>
    r.products.map((p) => ({ rayon: r.label, product: p }))
  );

  // Pick 5 distinct products from varied rayons
  const picked: { rayon: string; product: ProductTemplate }[] = [];
  const shuffledPool = shuffle(allProductsWithRayon);
  const usedRayons = new Set<string>();

  // First try to pick 1 from each rayon
  for (const item of shuffledPool) {
    if (!usedRayons.has(item.rayon) && picked.length < 5) {
      usedRayons.add(item.rayon);
      picked.push(item);
    }
  }
  // Fill remaining slots up to 5 with distinct products
  for (const item of shuffledPool) {
    if (picked.length >= 5) break;
    if (!picked.some((p) => p.product.id === item.product.id)) {
      picked.push(item);
    }
  }

  const natures = shuffle<'demarque' | 'surmarque' | 'equilibre'>([
    'demarque',
    'demarque',
    'surmarque',
    'surmarque',
    'equilibre',
  ]);

  const fmtSignEuro = (val: number) =>
    val.toLocaleString('fr-FR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return picked.map((entry, idx) => {
    const nature = natures[idx];
    const stockInitial = randomInt(8, 28);
    const entrees = randomInt(8, 24);
    const maxVentes = Math.max(4, stockInitial + entrees - 7);
    const ventes = randomInt(5, Math.min(26, maxVentes));
    const expectedTheo = stockInitial + entrees - ventes;

    let expectedEcart = 0;
    if (nature === 'demarque') {
      expectedEcart = -randomInt(1, Math.min(6, Math.max(1, expectedTheo - 1)));
    } else if (nature === 'surmarque') {
      expectedEcart = randomInt(1, 5);
    }

    const stockReel = expectedTheo + expectedEcart;
    const prixUnitaire = pickRandom(entry.product.unitPriceOptions);
    const expectedMontant =
      Math.round(expectedEcart * prixUnitaire * 100) / 100;

    let causeExplication = '';
    if (nature === 'demarque') {
      causeExplication = `Stock Théorique = ${stockInitial} + ${entrees} − ${ventes} = ${expectedTheo}. Écart = ${stockReel} − ${expectedTheo} = −${Math.abs(expectedEcart)} produit${Math.abs(expectedEcart) > 1 ? 's' : ''} (−${fmtSignEuro(Math.abs(expectedMontant))} €). C’est une démarque (vol, casse non notée ou erreur de réception).`;
    } else if (nature === 'surmarque') {
      causeExplication = `Stock Théorique = ${stockInitial} + ${entrees} − ${ventes} = ${expectedTheo}. Écart = ${stockReel} − ${expectedTheo} = +${expectedEcart} produit${expectedEcart > 1 ? 's' : ''} (+${fmtSignEuro(expectedMontant)} €). C’est une surmarque (erreur de caisse ou livraison non enregistrée au PAD).`;
    } else {
      causeExplication = `Stock Théorique = ${stockInitial} + ${entrees} − ${ventes} = ${expectedTheo}. Stock Réel = ${stockReel}. Écart = 0 : le stock physique correspond exactement au stock informatique.`;
    }

    return {
      id: `mix-${entry.product.id}-${idx}-${Date.now()}`,
      rayon: entry.rayon,
      produit: entry.product.name,
      stockInitial,
      entrees,
      ventes,
      demarqueConnue: 0,
      stockReel,
      prixUnitaire,
      expectedTheo,
      expectedEcart,
      expectedMontant,
      expectedNature: nature,
      causeExplication,
    };
  });
};

