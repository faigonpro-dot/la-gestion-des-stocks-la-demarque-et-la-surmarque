import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  Lightbulb,
  Shuffle,
  ClipboardList,
  PackageSearch,
  Scale,
  Percent,
} from 'lucide-react';
import {
  CAHIER_RAYONS,
  GeneratedCahierExercise,
  GeneratedInventoryExercise,
  generateRandomCahierExercise,
  generateRandomInventoryExercise,
  generateRandomMixedCases,
} from '../data/exercisesData';
import {
  CahierProduct,
  DemarqueCode,
  InventoryMiaRow,
  MixedEcartCase,
} from '../types/stock';
import { ProductIllustration } from './ProductIllustration';

type ExerciseId = 'ex1' | 'ex2' | 'ex3' | 'ex4';

const parseNum = (raw: string): number | null => {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (cleaned === '' || cleaned === '-' || cleaned === '+') return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
};

const closeEnough = (a: number | null, b: number, tol = 0.05) =>
  a !== null && Math.abs(a - b) <= tol;

const fmtEuro = (n: number) =>
  n.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const ExercisesTab: React.FC = () => {
  const [activeEx, setActiveEx] = useState<ExerciseId>('ex1');

  return (
    <div className="space-y-6">
      {/* Exercise Selector Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4">
        <div className="flex items-center gap-2 overflow-x-auto">
          <ExerciseSwitchButton
            active={activeEx === 'ex1'}
            onClick={() => setActiveEx('ex1')}
            icon={ClipboardList}
            label="1. Cahier de démarque (Connue)"
          />
          <ExerciseSwitchButton
            active={activeEx === 'ex2'}
            onClick={() => setActiveEx('ex2')}
            icon={PackageSearch}
            label="2. Inventaire (Démarque inconnue)"
          />
          <ExerciseSwitchButton
            active={activeEx === 'ex3'}
            onClick={() => setActiveEx('ex3')}
            icon={Scale}
            label="3. Démarque ou Surmarque ?"
          />
          <ExerciseSwitchButton
            active={activeEx === 'ex4'}
            onClick={() => setActiveEx('ex4')}
            icon={Percent}
            label="4. Calcul du taux (Aléatoire)"
          />
        </div>
      </div>

      {activeEx === 'ex1' && <ExerciseCahierDemarque />}
      {activeEx === 'ex2' && <ExerciseInventoryMia />}
      {activeEx === 'ex3' && <ExerciseMixedCases />}
      {activeEx === 'ex4' && <ExerciseRateGenerator />}
    </div>
  );
};

const ExerciseSwitchButton: React.FC<{
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}> = ({ active, onClick, icon: Icon, label }) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
      active
        ? 'bg-indigo-600 text-white shadow-xs'
        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
    }`}
  >
    <Icon className="w-4 h-4 shrink-0" />
    <span>{label}</span>
  </button>
);

/* -------------------------------------------------------------------------- */
/* EXERCISE 1 : CAHIER DE DÉMARQUE (PAGE 25)                                  */
/* -------------------------------------------------------------------------- */

interface CahierRowInput {
  ref: string;
  code: DemarqueCode | '';
  unitPrice: string;
  quantity: string;
  total: string;
}

const emptyCahierRows = (
  products: CahierProduct[]
): Record<string, CahierRowInput> =>
  Object.fromEntries(
    products.map((p) => [
      p.id,
      { ref: '', code: '', unitPrice: '', quantity: '', total: '' },
    ])
  );

const ExerciseCahierDemarque: React.FC = () => {
  const [rayonFilter, setRayonFilter] = useState<string>('all');
  const [exercise, setExercise] = useState<GeneratedCahierExercise>(() =>
    generateRandomCahierExercise('all')
  );
  const [rows, setRows] = useState<Record<string, CahierRowInput>>(() =>
    emptyCahierRows(exercise.products)
  );
  const [grandTotal, setGrandTotal] = useState('');
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const products = exercise.products;
  const expectedGrandTotal = exercise.expectedTotal;

  const regenerate = (nextFilter = rayonFilter) => {
    const next = generateRandomCahierExercise(nextFilter, exercise.rayonId);
    setExercise(next);
    setRows(emptyCahierRows(next.products));
    setGrandTotal('');
    setChecked(false);
  };

  const updateRow = (
    id: string,
    field: keyof CahierRowInput,
    value: string
  ) => {
    setChecked(false);
    setRows((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: value },
    }));
  };

  const fillSolution = () => {
    const solved: Record<string, CahierRowInput> = {};
    products.forEach((p) => {
      solved[p.id] = {
        ref: p.reference,
        code: p.expectedCode,
        unitPrice: p.unitPrice.toFixed(2).replace('.', ','),
        quantity: String(p.quantity),
        total: p.expectedTotal.toFixed(2).replace('.', ','),
      };
    });
    setRows(solved);
    setGrandTotal(expectedGrandTotal.toFixed(2).replace('.', ','));
    setChecked(true);
  };

  const reset = () => {
    setRows(emptyCahierRows(products));
    setGrandTotal('');
    setChecked(false);
    setShowHint(false);
  };

  // Count score
  const totalChecks = products.length * 5 + 1;
  let correctChecks = 0;
  products.forEach((p) => {
    const r = rows[p.id] ?? {
      ref: '',
      code: '',
      unitPrice: '',
      quantity: '',
      total: '',
    };
    if (r.ref.trim().toUpperCase() === p.reference) correctChecks++;
    if (r.code === p.expectedCode) correctChecks++;
    if (closeEnough(parseNum(r.unitPrice), p.unitPrice)) correctChecks++;
    if (closeEnough(parseNum(r.quantity), p.quantity, 0.01)) correctChecks++;
    if (closeEnough(parseNum(r.total), p.expectedTotal)) correctChecks++;
  });
  if (closeEnough(parseNum(grandTotal), expectedGrandTotal)) correctChecks++;

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-orange-600">
            Exercice 1 · Évaluer la Démarque Connue
          </p>
          <h3 className="text-xl font-bold text-slate-900 mt-0.5">
            Compléter le Cahier de{' '}
            <span className="text-orange-600">Démarque</span>
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Rayon actif :{' '}
            <strong className="text-slate-900">{exercise.rayonLabel}</strong> —
            À l’aide des 5 fiches produits relevées en rayon, complétez le
            cahier de démarque et valorisez le coût total.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Choisir un rayon"
            value={rayonFilter}
            onChange={(e) => {
              const next = e.target.value;
              setRayonFilter(next);
              regenerate(next);
            }}
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="all">Tous les rayons (aléatoire)</option>
            {CAHIER_RAYONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => regenerate(rayonFilter)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Nouvel énoncé</span>
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-200 bg-amber-50 text-amber-900 text-xs font-semibold hover:bg-amber-100 whitespace-nowrap shrink-0"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Indice</span>
          </button>
          <button
            type="button"
            onClick={fillSolution}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Corrigé</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Vider</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 space-y-1">
          <p className="font-bold">Rappel des codes démarque :</p>
          <p>
            <strong>AO</strong> = Article Ouvert · <strong>PP</strong> =
            Produit Périmé · <strong>AC</strong> = Article Cassé (ou renversé) ·{' '}
            <strong>AT</strong> = Article Test.
          </p>
          <p>
            Calcul par ligne :{' '}
            <span className="font-mono-tabular font-semibold">
              Total = Prix Unitaire × Quantité
            </span>
            . N’oubliez pas d’additionner les 5 totaux pour obtenir la
            valorisation totale.
          </p>
        </div>
      )}

      {/* Visual Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex flex-col items-center text-center gap-2.5"
          >
            <ProductIllustration type={p.illustration} className="w-16 h-16" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-900 leading-tight">
                {p.name}
              </p>
              <p className="font-mono-tabular text-[11px] text-slate-600">
                Réf {p.reference} · {fmtEuro(p.unitPrice)} €
              </p>
              <p className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-md px-2 py-0.5">
                {p.incidentLabel}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Cahier Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-sm border-collapse min-w-[740px]">
          <thead>
            <tr className="bg-slate-100 text-slate-700 text-xs uppercase tracking-wide border-b border-slate-200">
              <th className="py-3 px-3 text-left font-semibold">Référence</th>
              <th className="py-3 px-3 text-left font-semibold">Désignation</th>
              <th className="py-3 px-3 text-left font-semibold">
                Code démarque
              </th>
              <th className="py-3 px-3 text-right font-semibold">
                Prix Unitaire (€)
              </th>
              <th className="py-3 px-3 text-right font-semibold">Quantité</th>
              <th className="py-3 px-3 text-right font-semibold">Total (€)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {products.map((p) => {
              const r = rows[p.id] ?? {
                ref: '',
                code: '',
                unitPrice: '',
                quantity: '',
                total: '',
              };
              const refOk = r.ref.trim().toUpperCase() === p.reference;
              const codeOk = r.code === p.expectedCode;
              const puOk = closeEnough(parseNum(r.unitPrice), p.unitPrice);
              const qtyOk = closeEnough(parseNum(r.quantity), p.quantity, 0.01);
              const totOk = closeEnough(parseNum(r.total), p.expectedTotal);

              return (
                <tr key={p.id} className="hover:bg-slate-50/60">
                  <td className="py-2.5 px-3">
                    <input
                      type="text"
                      placeholder="Saisir réf."
                      value={r.ref}
                      onChange={(e) => updateRow(p.id, 'ref', e.target.value)}
                      className={cellInputClass(checked, refOk, 'w-24 text-left uppercase')}
                    />
                  </td>
                  <td className="py-2.5 px-3 font-medium text-slate-900">
                    {p.name}
                  </td>
                  <td className="py-2.5 px-3">
                    <select
                      value={r.code}
                      onChange={(e) => updateRow(p.id, 'code', e.target.value)}
                      className={cellInputClass(checked, codeOk, 'w-28 text-left')}
                    >
                      <option value="">Choisir…</option>
                      <option value="AO">AO (Ouvert)</option>
                      <option value="PP">PP (Périmé)</option>
                      <option value="AC">AC (Cassé)</option>
                      <option value="AT">AT (Test)</option>
                    </select>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="0,00"
                      value={r.unitPrice}
                      onChange={(e) =>
                        updateRow(p.id, 'unitPrice', e.target.value)
                      }
                      className={cellInputClass(checked, puOk, 'w-24 text-right')}
                    />
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="0"
                      value={r.quantity}
                      onChange={(e) =>
                        updateRow(p.id, 'quantity', e.target.value)
                      }
                      className={cellInputClass(checked, qtyOk, 'w-20 text-right')}
                    />
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="0,00"
                      value={r.total}
                      onChange={(e) => updateRow(p.id, 'total', e.target.value)}
                      className={cellInputClass(checked, totOk, 'w-28 text-right font-semibold')}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-orange-50/70 border-t-2 border-slate-300">
              <td
                colSpan={5}
                className="py-3 px-4 text-right font-bold text-slate-900 text-xs uppercase tracking-wide"
              >
                Valorisation (coût) totale de la{' '}
                <span className="text-orange-600">démarque connue</span> (€) :
              </td>
              <td className="py-2.5 px-3 text-right">
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={grandTotal}
                  onChange={(e) => {
                    setChecked(false);
                    setGrandTotal(e.target.value);
                  }}
                  className={cellInputClass(
                    checked,
                    closeEnough(parseNum(grandTotal), expectedGrandTotal),
                    'w-28 text-right font-bold'
                  )}
                />
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Vérifier mes réponses</span>
        </button>

        {checked && (
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold ${
              correctChecks === totalChecks
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {correctChecks === totalChecks ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>
                  Parfait ! {correctChecks}/{totalChecks} cases exactes (Total :{' '}
                  {fmtEuro(expectedGrandTotal)} €).
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-amber-600" />
                <span>
                  Score : {correctChecks}/{totalChecks} cases correctes.
                  Corrigez les cases encadrées en rouge.
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* EXERCISE 2 : INVENTAIRE GAMME MIA (DÉMARQUE INCONNUE - PAGE 25)           */
/* -------------------------------------------------------------------------- */

interface MiaInputRow {
  stockReel: string;
  ecart: string;
  montant: string;
}

const emptyMiaRows = (
  invRows: InventoryMiaRow[]
): Record<string, MiaInputRow> =>
  Object.fromEntries(
    invRows.map((r) => [r.id, { stockReel: '', ecart: '', montant: '' }])
  );

const ExerciseInventoryMia: React.FC = () => {
  const [rayonFilter, setRayonFilter] = useState<string>('all');
  const [exercise, setExercise] = useState<GeneratedInventoryExercise>(() =>
    generateRandomInventoryExercise('all')
  );
  const [rows, setRows] = useState<Record<string, MiaInputRow>>(() =>
    emptyMiaRows(exercise.rows)
  );
  const [totalMontant, setTotalMontant] = useState('');
  const [tauxInput, setTauxInput] = useState('');
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const invRows = exercise.rows;
  const expectedTotal = exercise.expectedTotal;
  const expectedTaux = exercise.expectedTaux;

  const regenerate = (nextFilter = rayonFilter) => {
    const next = generateRandomInventoryExercise(nextFilter, exercise.rayonId);
    setExercise(next);
    setRows(emptyMiaRows(next.rows));
    setTotalMontant('');
    setTauxInput('');
    setChecked(false);
  };

  const updateRow = (id: string, field: keyof MiaInputRow, val: string) => {
    setChecked(false);
    setRows((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: val },
    }));
  };

  const fillSolution = () => {
    const solved: Record<string, MiaInputRow> = {};
    invRows.forEach((r) => {
      solved[r.id] = {
        stockReel: String(r.expectedStockReel),
        ecart: String(r.expectedEcart),
        montant: r.expectedMontant.toFixed(2).replace('.', ','),
      };
    });
    setRows(solved);
    setTotalMontant(expectedTotal.toFixed(2).replace('.', ','));
    setTauxInput(expectedTaux.toFixed(2).replace('.', ','));
    setChecked(true);
  };

  const reset = () => {
    setRows(emptyMiaRows(invRows));
    setTotalMontant('');
    setTauxInput('');
    setChecked(false);
    setShowHint(false);
  };

  const totalChecks = invRows.length * 3 + 2;
  let correctChecks = 0;
  invRows.forEach((r) => {
    const u = rows[r.id] ?? { stockReel: '', ecart: '', montant: '' };
    if (closeEnough(parseNum(u.stockReel), r.expectedStockReel, 0.01))
      correctChecks++;
    if (closeEnough(parseNum(u.ecart), r.expectedEcart, 0.01)) correctChecks++;
    if (closeEnough(parseNum(u.montant), r.expectedMontant)) correctChecks++;
  });
  const totVal = parseNum(totalMontant);
  if (
    closeEnough(totVal, expectedTotal) ||
    closeEnough(totVal, Math.abs(expectedTotal))
  ) {
    correctChecks++;
  }
  if (closeEnough(parseNum(tauxInput), expectedTaux, 0.05)) correctChecks++;

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-orange-600">
            Exercice 2 · Évaluer la Démarque Inconnue
          </p>
          <h3 className="text-xl font-bold text-slate-900 mt-0.5">
            Inventaire de rayon :{' '}
            <span className="text-indigo-700">{exercise.rayonLabel}</span>
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Reportez le stock rayon compté (
            <strong className="text-emerald-700">Stock Réel</strong>), calculez
            l’écart en quantité puis valorisez la{' '}
            <strong className="text-orange-600">démarque inconnue</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            aria-label="Choisir un rayon pour l'inventaire"
            value={rayonFilter}
            onChange={(e) => {
              const next = e.target.value;
              setRayonFilter(next);
              regenerate(next);
            }}
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="all">Tous les rayons (aléatoire)</option>
            {CAHIER_RAYONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => regenerate(rayonFilter)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Nouvel énoncé</span>
          </button>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-200 bg-amber-50 text-amber-900 text-xs font-semibold hover:bg-amber-100 whitespace-nowrap shrink-0"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Indice</span>
          </button>
          <button
            type="button"
            onClick={fillSolution}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Corrigé</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Vider</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 space-y-1">
          <p className="font-bold">Méthode de calcul :</p>
          <p>
            1. <strong>Écart en Qté</strong> ={' '}
            <span className="font-mono-tabular font-semibold">
              Stock Réel − Stock Théorique
            </span>{' '}
            (n’oubliez pas le signe « − » s’il manque des produits).
          </p>
          <p>
            2. <strong>Montant</strong> ={' '}
            <span className="font-mono-tabular font-semibold">
              Écart en Qté × Prix Unitaire
            </span>
            .
          </p>
          <p>
            3. <strong>Taux de démarque</strong> ={' '}
            <span className="font-mono-tabular font-semibold">
              (Démarque inconnue ÷ CA) × 100
            </span>
            .
          </p>
        </div>
      )}

      {/* Document d'inventaire (Stock rayon compté) */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <p className="text-xs font-bold text-slate-700">
          Relevé d’inventaire physique en rayon (Stock Réel compté) :
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {invRows.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col items-center text-center gap-1.5"
            >
              {item.illustration && (
                <ProductIllustration
                  type={item.illustration}
                  className="w-12 h-12"
                />
              )}
              <span className="font-mono-tabular text-xs font-bold text-emerald-700">
                {item.expectedStockReel} unité
                {item.expectedStockReel > 1 ? 's' : ''}
              </span>
              <span className="text-xs font-semibold text-slate-800 leading-tight">
                {item.designation}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tableau d'inventaire */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-xs sm:text-sm border-collapse min-w-[880px]">
          <thead>
            <tr className="bg-slate-100 text-slate-700 text-[11px] uppercase tracking-wide border-b border-slate-200">
              <th className="py-3 px-3 text-left font-semibold">Désignation</th>
              <th className="py-3 px-2 text-right font-semibold">
                Stock initial
              </th>
              <th className="py-3 px-2 text-right font-semibold">Reçu</th>
              <th className="py-3 px-2 text-right font-semibold">Vendu</th>
              <th className="py-3 px-2 text-right font-semibold">
                Démarque connue
              </th>
              <th className="py-3 px-2 text-right font-semibold bg-violet-50 text-violet-800">
                Stock Théorique
              </th>
              <th className="py-3 px-2 text-right font-semibold bg-emerald-50 text-emerald-800">
                Stock Réel
              </th>
              <th className="py-3 px-2 text-right font-semibold">
                Écart en Qté
              </th>
              <th className="py-3 px-2 text-right font-semibold">
                Prix Unitaire
              </th>
              <th className="py-3 px-3 text-right font-semibold">
                Montant (€)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 font-mono-tabular">
            {invRows.map((r) => {
              const u = rows[r.id] ?? {
                stockReel: '',
                ecart: '',
                montant: '',
              };
              const reelOk = closeEnough(
                parseNum(u.stockReel),
                r.expectedStockReel,
                0.01
              );
              const ecartOk = closeEnough(
                parseNum(u.ecart),
                r.expectedEcart,
                0.01
              );
              const montOk = closeEnough(
                parseNum(u.montant),
                r.expectedMontant
              );

              return (
                <tr key={r.id} className="hover:bg-slate-50/60">
                  <td className="py-2.5 px-3 font-sans font-semibold text-slate-900">
                    {r.designation}
                  </td>
                  <td className="py-2.5 px-2 text-right text-slate-700">
                    {r.stockInitial}
                  </td>
                  <td className="py-2.5 px-2 text-right text-slate-700">
                    {r.recu}
                  </td>
                  <td className="py-2.5 px-2 text-right text-slate-700">
                    {r.vendu}
                  </td>
                  <td className="py-2.5 px-2 text-right text-slate-700">
                    {r.demarqueConnue}
                  </td>
                  <td className="py-2.5 px-2 text-right font-bold text-violet-800 bg-violet-50/40">
                    {r.stockTheorique}
                  </td>
                  <td className="py-2.5 px-2 text-right bg-emerald-50/40">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="0"
                      value={u.stockReel}
                      onChange={(e) =>
                        updateRow(r.id, 'stockReel', e.target.value)
                      }
                      className={cellInputClass(checked, reelOk, 'w-16 text-right')}
                    />
                  </td>
                  <td className="py-2.5 px-2 text-right">
                    <input
                      type="text"
                      inputMode="text"
                      placeholder="0"
                      value={u.ecart}
                      onChange={(e) => updateRow(r.id, 'ecart', e.target.value)}
                      className={cellInputClass(checked, ecartOk, 'w-16 text-right')}
                    />
                  </td>
                  <td className="py-2.5 px-2 text-right text-slate-700">
                    {fmtEuro(r.prixUnitaire)} €
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <input
                      type="text"
                      inputMode="text"
                      placeholder="0,00"
                      value={u.montant}
                      onChange={(e) =>
                        updateRow(r.id, 'montant', e.target.value)
                      }
                      className={cellInputClass(
                        checked,
                        montOk,
                        'w-24 text-right font-semibold'
                      )}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-orange-50/60 border-t-2 border-slate-300">
              <td
                colSpan={9}
                className="py-3 px-4 text-right font-bold text-slate-900 text-xs uppercase tracking-wide"
              >
                TOTAL <span className="text-orange-600">Démarque Inconnue</span>{' '}
                (€) :
              </td>
              <td className="py-2.5 px-3 text-right">
                <input
                  type="text"
                  inputMode="text"
                  placeholder="-0,00"
                  value={totalMontant}
                  onChange={(e) => {
                    setChecked(false);
                    setTotalMontant(e.target.value);
                  }}
                  className={cellInputClass(
                    checked,
                    closeEnough(totVal, expectedTotal) ||
                      closeEnough(totVal, Math.abs(expectedTotal)),
                    'w-24 text-right font-bold font-mono-tabular'
                  )}
                />
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Question complémentaire : Taux de démarque */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-bold text-slate-900">
            Question bonus : Calculez le taux de démarque inconnue
          </p>
          <p className="text-xs text-slate-600">
            Le chiffre d’affaires (CA) réalisé sur ce rayon est de{' '}
            <strong className="font-mono-tabular">
              {exercise.ca.toLocaleString('fr-FR')} €
            </strong>
            . Calculez le taux de démarque inconnue (en %, arrondi à 0,01) :
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <input
            type="text"
            inputMode="decimal"
            placeholder="0,00"
            value={tauxInput}
            onChange={(e) => {
              setChecked(false);
              setTauxInput(e.target.value);
            }}
            className={cellInputClass(
              checked,
              closeEnough(parseNum(tauxInput), expectedTaux, 0.05),
              'w-24 text-right font-mono-tabular font-bold'
            )}
          />
          <span className="text-sm font-bold text-slate-700">%</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Vérifier l’inventaire</span>
        </button>

        {checked && (
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold ${
              correctChecks === totalChecks
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            {correctChecks === totalChecks ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>
                  Bravo ! Tableau et taux (
                  {expectedTaux.toFixed(2).replace('.', ',')} %) 100 % exacts.
                </span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-amber-600" />
                <span>
                  {correctChecks}/{totalChecks} réponses justes. Vérifiez les
                  cases en rouge (n’oubliez pas le signe − pour les écarts
                  négatifs).
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* EXERCISE 3 : DÉMARQUE OU SURMARQUE ? (CAS VARIÉS)                          */
/* -------------------------------------------------------------------------- */

interface MixedInput {
  theo: string;
  ecart: string;
  montant: string;
  nature: 'demarque' | 'surmarque' | 'equilibre' | '';
}

const emptyMixed = (cases: MixedEcartCase[]): Record<string, MixedInput> =>
  Object.fromEntries(
    cases.map((c) => [c.id, { theo: '', ecart: '', montant: '', nature: '' }])
  );

const ExerciseMixedCases: React.FC = () => {
  const [cases, setCases] = useState<MixedEcartCase[]>(() =>
    generateRandomMixedCases()
  );
  const [inputs, setInputs] = useState<Record<string, MixedInput>>(() =>
    emptyMixed(cases)
  );
  const [checked, setChecked] = useState(false);

  const regenerate = () => {
    const next = generateRandomMixedCases();
    setCases(next);
    setInputs(emptyMixed(next));
    setChecked(false);
  };

  const update = (id: string, field: keyof MixedInput, val: string) => {
    setChecked(false);
    setInputs((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: val },
    }));
  };

  const solveAll = () => {
    const solved: Record<string, MixedInput> = {};
    cases.forEach((c) => {
      solved[c.id] = {
        theo: String(c.expectedTheo),
        ecart: c.expectedEcart > 0 ? `+${c.expectedEcart}` : String(c.expectedEcart),
        montant:
          c.expectedMontant > 0
            ? `+${c.expectedMontant.toFixed(2).replace('.', ',')}`
            : c.expectedMontant.toFixed(2).replace('.', ','),
        nature: c.expectedNature,
      };
    });
    setInputs(solved);
    setChecked(true);
  };

  const reset = () => {
    setInputs(emptyMixed(cases));
    setChecked(false);
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-indigo-600">
            Exercice 3 · Identifier{' '}
            <span className="text-orange-600">Démarque</span> et{' '}
            <span className="text-blue-600">Surmarque</span>
          </p>
          <h3 className="text-xl font-bold text-slate-900 mt-0.5">
            Analyser 5 rayons différents
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Calculez d’abord le{' '}
            <strong className="text-violet-700">Stock Théorique</strong>{' '}
            (Stock initial + Livraison − Qté vendues), puis l’écart entre le{' '}
            <strong className="text-emerald-700">Stock Réel</strong>{' '}
            (Inventaire) et le{' '}
            <strong className="text-violet-700">Stock Théorique</strong>,
            qualifiez-le et valorisez-le en €.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={regenerate}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Nouvel énoncé</span>
          </button>
          <button
            type="button"
            onClick={solveAll}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold hover:bg-slate-100 whitespace-nowrap shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Corrigé</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Vider</span>
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {cases.map((c, idx) => {
          const u = inputs[c.id] ?? {
            theo: '',
            ecart: '',
            montant: '',
            nature: '',
          };
          const theoOk = closeEnough(parseNum(u.theo), c.expectedTheo, 0.01);
          const ecartOk = closeEnough(parseNum(u.ecart), c.expectedEcart, 0.01);
          const montOk = closeEnough(parseNum(u.montant), c.expectedMontant);
          const natOk = u.nature === c.expectedNature;
          const allOk = theoOk && ecartOk && montOk && natOk;

          return (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-bold text-slate-900 text-base">
                  Situation {idx + 1}
                </h4>
                <span className="text-xs font-semibold text-indigo-600">
                  Rayon : {c.rayon}
                </span>
              </div>

              {/* Situation Data Table */}
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
                <table className="w-full text-sm border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 text-xs font-semibold border-b border-slate-200">
                      <th className="py-2.5 px-4 text-left">Référence</th>
                      <th className="py-2.5 px-3 text-center">
                        Prix Unitaire HT
                      </th>
                      <th className="py-2.5 px-3 text-center">Stock initial</th>
                      <th className="py-2.5 px-3 text-center">Livraison</th>
                      <th className="py-2.5 px-3 text-center">Qté vendues</th>
                      <th className="py-2.5 px-3 text-center bg-emerald-50 text-emerald-800">
                        Inventaire
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="text-slate-900">
                      <td className="py-3 px-4 font-semibold">{c.produit}</td>
                      <td className="py-3 px-3 text-center font-mono-tabular">
                        {fmtEuro(c.prixUnitaire)} €
                      </td>
                      <td className="py-3 px-3 text-center font-mono-tabular">
                        {c.stockInitial}
                      </td>
                      <td className="py-3 px-3 text-center font-mono-tabular">
                        {c.entrees}
                      </td>
                      <td className="py-3 px-3 text-center font-mono-tabular">
                        {c.ventes}
                      </td>
                      <td className="py-3 px-3 text-center font-mono-tabular font-bold text-emerald-700 bg-emerald-50/40">
                        {c.stockReel}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 4 Numbered Questions */}
              <div className="space-y-3 text-sm text-slate-800">
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor={`mix-theo-${c.id}`}
                    className="font-medium text-slate-800"
                  >
                    1. Déterminez le{' '}
                    <strong className="text-violet-700">stock théorique</strong>{' '}
                    :
                  </label>
                  <input
                    id={`mix-theo-${c.id}`}
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={u.theo}
                    onChange={(e) => update(c.id, 'theo', e.target.value)}
                    className={cellInputClass(
                      checked,
                      theoOk,
                      'w-28 font-mono-tabular text-center'
                    )}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor={`mix-ecart-${c.id}`}
                    className="font-medium text-slate-800"
                  >
                    2. Calculez l’écart entre le{' '}
                    <strong className="text-emerald-700">stock réel</strong> et
                    le{' '}
                    <strong className="text-violet-700">stock théorique</strong>{' '}
                    :
                  </label>
                  <input
                    id={`mix-ecart-${c.id}`}
                    type="text"
                    placeholder="Résultat négatif ou positif ou nul"
                    value={u.ecart}
                    onChange={(e) => update(c.id, 'ecart', e.target.value)}
                    className={cellInputClass(
                      checked,
                      ecartOk,
                      'w-64 sm:w-72 font-mono-tabular text-center placeholder:font-sans placeholder:text-xs'
                    )}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor={`mix-nature-${c.id}`}
                    className="font-medium text-slate-800"
                  >
                    3. Qualifiez l’écart (
                    <strong className="text-orange-600">démarque</strong> ou{' '}
                    <strong className="text-blue-600">surmarque</strong> ou{' '}
                    <strong className="text-emerald-700">équilibre</strong>) :
                  </label>
                  <select
                    id={`mix-nature-${c.id}`}
                    value={u.nature}
                    onChange={(e) => update(c.id, 'nature', e.target.value)}
                    className={cellInputClass(checked, natOk, 'w-56')}
                  >
                    <option value="">Sélectionner un choix…</option>
                    <option value="demarque">Démarque (écart &lt; 0)</option>
                    <option value="surmarque">Surmarque (écart &gt; 0)</option>
                    <option value="equilibre">Équilibre (écart = 0)</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor={`mix-montant-${c.id}`}
                    className="font-medium text-slate-800"
                  >
                    4. Valorisez en € la valeur de l’écart :
                  </label>
                  <div className="inline-flex items-center gap-2">
                    <input
                      id={`mix-montant-${c.id}`}
                      type="text"
                      placeholder="Résultat négatif ou positif ou nul"
                      value={u.montant}
                      onChange={(e) => update(c.id, 'montant', e.target.value)}
                      className={cellInputClass(
                        checked,
                        montOk,
                        'w-64 sm:w-72 font-mono-tabular text-center placeholder:font-sans placeholder:text-xs'
                      )}
                    />
                    <span className="font-mono-tabular font-semibold text-slate-700">
                      €
                    </span>
                  </div>
                </div>
              </div>

              {checked && (
                <div
                  className={`rounded-lg p-3 text-xs border ${
                    allOk
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  <span className="font-bold mr-1">
                    {allOk ? 'Exact :' : 'Explication :'}
                  </span>
                  {c.causeExplication}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setChecked(true)}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>Vérifier les 5 situations</span>
      </button>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* EXERCISE 4 : GÉNÉRATEUR ALÉATOIRE TAUX DE DÉMARQUE                         */
/* -------------------------------------------------------------------------- */

type RateMode = 'valeur' | 'quantite';

interface RandomValueProblem {
  mode: 'valeur';
  rayon: string;
  ca: number;
  demarqueTotale: number;
  demarqueConnue: number;
}

interface RandomQuantityProblem {
  mode: 'quantite';
  rayon: string;
  stockTheorique: number;
  stockReel: number;
}

type RandomProblem = RandomValueProblem | RandomQuantityProblem;

const createRandomProblem = (mode: RateMode): RandomProblem => {
  const rayon =
    CAHIER_RAYONS[Math.floor(Math.random() * CAHIER_RAYONS.length)].label;

  if (mode === 'valeur') {
    const caList = [4000, 5000, 8000, 10000, 12500, 15000, 20000];
    const ca = caList[Math.floor(Math.random() * caList.length)];
    const connue = Math.floor(Math.random() * 8 + 2) * 25; // 50 to 225
    const inconnue = Math.floor(Math.random() * 10 + 2) * 20; // 40 to 220
    return {
      mode: 'valeur',
      rayon,
      ca,
      demarqueConnue: connue,
      demarqueTotale: connue + inconnue,
    };
  }

  const theoList = [100, 120, 150, 200, 250, 300, 400, 500];
  const stockTheorique = theoList[Math.floor(Math.random() * theoList.length)];
  const minLoss = Math.max(2, Math.round(stockTheorique * 0.01));
  const maxLoss = Math.max(4, Math.round(stockTheorique * 0.05));
  const loss = Math.floor(Math.random() * (maxLoss - minLoss + 1)) + minLoss;
  return {
    mode: 'quantite',
    rayon,
    stockTheorique,
    stockReel: stockTheorique - loss,
  };
};

const ExerciseRateGenerator: React.FC = () => {
  const [problem, setProblem] = useState<RandomProblem>(() =>
    createRandomProblem('valeur')
  );
  const [step1Input, setStep1Input] = useState('');
  const [rateInput, setRateInput] = useState('');
  const [checked, setChecked] = useState(false);

  const expectedStep1 =
    problem.mode === 'valeur'
      ? problem.demarqueTotale - problem.demarqueConnue
      : problem.stockTheorique - problem.stockReel;

  const expectedRate =
    problem.mode === 'valeur'
      ? (expectedStep1 / problem.ca) * 100
      : (expectedStep1 / problem.stockTheorique) * 100;

  const newProblem = () => {
    const nextMode: RateMode =
      problem.mode === 'valeur' ? 'quantite' : 'valeur';
    setProblem(createRandomProblem(nextMode));
    setStep1Input('');
    setRateInput('');
    setChecked(false);
  };

  const parsedStep1 = parseNum(step1Input);
  const step1Ok =
    problem.mode === 'valeur'
      ? closeEnough(parsedStep1, expectedStep1, 0.1)
      : parsedStep1 !== null &&
        closeEnough(Math.abs(parsedStep1), expectedStep1, 0.01);
  const rateOk = closeEnough(parseNum(rateInput), expectedRate, 0.05);

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-indigo-600">
            Exercice 4 · Entraînement illimité (alternance valeur / quantité)
          </p>
          <h3 className="text-xl font-bold text-slate-900 mt-0.5">
            {problem.mode === 'valeur' ? (
              <>
                Calcul du taux de{' '}
                <span className="text-orange-600">démarque</span> en valeur (€)
              </>
            ) : (
              <>
                Calcul du taux de{' '}
                <span className="text-orange-600">démarque</span> en quantité
                (produits)
              </>
            )}
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            {problem.mode === 'valeur'
              ? 'Calculez la démarque inconnue en euros puis rapportez-la au chiffre d’affaires du rayon.'
              : 'Calculez la quantité de produits en démarque puis rapportez-la au stock théorique.'}
          </p>
        </div>

        <button
          type="button"
          onClick={newProblem}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Shuffle className="w-4 h-4" />
          <span>Nouvel énoncé aléatoire</span>
        </button>
      </div>

      {problem.mode === 'valeur' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">
              Chiffre d’Affaires (CA) · {problem.rayon}
            </p>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900 mt-1">
              {fmtEuro(problem.ca)} €
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200 rounded-xl p-4">
            <p className="text-xs text-orange-600 font-semibold">
              Démarque Totale constatée
            </p>
            <p className="font-mono-tabular text-2xl font-bold text-orange-600 mt-1">
              {fmtEuro(problem.demarqueTotale)} €
            </p>
          </div>
          <div className="bg-orange-50/50 border border-orange-200 rounded-xl p-4">
            <p className="text-xs text-orange-600 font-semibold">
              Démarque Connue (cahier)
            </p>
            <p className="font-mono-tabular text-2xl font-bold text-orange-600 mt-1">
              {fmtEuro(problem.demarqueConnue)} €
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Rayon concerné</p>
            <p className="text-lg font-bold text-slate-900 mt-1">
              {problem.rayon}
            </p>
          </div>
          <div className="bg-violet-50/60 border border-violet-200 rounded-xl p-4">
            <p className="text-xs text-violet-700 font-semibold">
              Stock Théorique (Ordinateur)
            </p>
            <p className="font-mono-tabular text-2xl font-bold text-violet-700 mt-1">
              {problem.stockTheorique} produits
            </p>
          </div>
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4">
            <p className="text-xs text-emerald-700 font-semibold">
              Stock Réel (Inventaire)
            </p>
            <p className="font-mono-tabular text-2xl font-bold text-emerald-700 mt-1">
              {problem.stockReel} produits
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-800">
            {problem.mode === 'valeur'
              ? '1. Calculez la Démarque Inconnue (en €) :'
              : '1. Calculez la quantité de démarque (nombre de produits manquants) :'}
          </label>
          <input
            type="text"
            inputMode="decimal"
            placeholder={
              problem.mode === 'valeur'
                ? 'Démarque Totale − Démarque Connue'
                : 'Stock Théorique − Stock Réel'
            }
            value={step1Input}
            onChange={(e) => {
              setChecked(false);
              setStep1Input(e.target.value);
            }}
            className={cellInputClass(
              checked,
              step1Ok,
              'w-full py-2.5 px-3 text-base font-mono-tabular'
            )}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-800">
            {problem.mode === 'valeur'
              ? '2. Déterminez le Taux de démarque en valeur (en %, arrondi à 0,01) :'
              : '2. Déterminez le Taux de démarque en quantité (en %, arrondi à 0,01) :'}
          </label>
          <input
            type="text"
            inputMode="decimal"
            placeholder={
              problem.mode === 'valeur'
                ? '(Valeur de la démarque ÷ CA) × 100'
                : '(Quantité de démarque ÷ Stock théorique) × 100'
            }
            value={rateInput}
            onChange={(e) => {
              setChecked(false);
              setRateInput(e.target.value);
            }}
            className={cellInputClass(
              checked,
              rateOk,
              'w-full py-2.5 px-3 text-base font-mono-tabular'
            )}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Vérifier</span>
        </button>

        {checked && (
          <div
            className={`rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-medium ${
              step1Ok && rateOk
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <span className="font-bold mr-2">
              {step1Ok && rateOk ? 'Parfait !' : 'Correction :'}
            </span>
            {problem.mode === 'valeur' ? (
              <span className="font-mono-tabular">
                Démarque inconnue = {problem.demarqueTotale} −{' '}
                {problem.demarqueConnue} = {fmtEuro(expectedStep1)} € · Taux = (
                {expectedStep1} ÷ {problem.ca}) × 100 ={' '}
                {expectedRate.toFixed(2).replace('.', ',')} %
              </span>
            ) : (
              <span className="font-mono-tabular">
                Quantité de démarque = {problem.stockTheorique} −{' '}
                {problem.stockReel} = {expectedStep1} produits · Taux = (
                {expectedStep1} ÷ {problem.stockTheorique}) × 100 ={' '}
                {expectedRate.toFixed(2).replace('.', ',')} %
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

const cellInputClass = (checked: boolean, isOk: boolean, extra = '') => {
  const stateClass = !checked
    ? 'border-slate-300 bg-white focus:ring-indigo-600'
    : isOk
    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 focus:ring-emerald-600'
    : 'border-red-500 bg-red-50 text-red-900 focus:ring-red-600';

  return `px-2.5 py-1.5 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 ${stateClass} ${extra}`;
};
