import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Eye,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import {
  CASE_ACTION_OPTIONS,
  CASE_EXPECTED_RATE,
  CASE_STEP1_EXPECTED_TOTAL,
  CASE_STEP1_ITEMS,
  CASE_STEP2_NET_VALUE,
  CASE_STEP2_ROWS,
  CASE_STUDY_META,
} from '../data/caseStudyData';
import { DemarqueCode } from '../types/stock';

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

export const CaseStudyTab: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1 state
  const [s1Codes, setS1Codes] = useState<Record<string, DemarqueCode | ''>>({
    cs1: '',
    cs2: '',
    cs3: '',
  });
  const [s1Totals, setS1Totals] = useState<Record<string, string>>({
    cs1: '',
    cs2: '',
    cs3: '',
  });
  const [s1GrandTotal, setS1GrandTotal] = useState('');
  const [s1Checked, setS1Checked] = useState(false);

  // Step 2 state
  const [s2Inputs, setS2Inputs] = useState<
    Record<string, { theo: string; ecart: string; montant: string }>
  >({
    r1: { theo: '', ecart: '', montant: '' },
    r2: { theo: '', ecart: '', montant: '' },
    r3: { theo: '', ecart: '', montant: '' },
    r4: { theo: '', ecart: '', montant: '' },
  });
  const [s2NetTotal, setS2NetTotal] = useState('');
  const [s2Checked, setS2Checked] = useState(false);

  // Step 3 state
  const [s3Rate, setS3Rate] = useState('');
  const [s3SurmarqueChoice, setS3SurmarqueChoice] = useState('');
  const [s3Checked, setS3Checked] = useState(false);

  // Step 4 state
  const [selectedActions, setSelectedActions] = useState<string[]>([]);
  const [s4Checked, setS4Checked] = useState(false);

  const resetAll = () => {
    setStep(1);
    setS1Codes({ cs1: '', cs2: '', cs3: '' });
    setS1Totals({ cs1: '', cs2: '', cs3: '' });
    setS1GrandTotal('');
    setS1Checked(false);
    setS2Inputs({
      r1: { theo: '', ecart: '', montant: '' },
      r2: { theo: '', ecart: '', montant: '' },
      r3: { theo: '', ecart: '', montant: '' },
      r4: { theo: '', ecart: '', montant: '' },
    });
    setS2NetTotal('');
    setS2Checked(false);
    setS3Rate('');
    setS3SurmarqueChoice('');
    setS3Checked(false);
    setSelectedActions([]);
    setS4Checked(false);
  };

  // Completion evaluations
  const s1Complete =
    CASE_STEP1_ITEMS.every(
      (i) =>
        s1Codes[i.id] === i.expectedCode &&
        closeEnough(parseNum(s1Totals[i.id]), i.expectedTotal)
    ) && closeEnough(parseNum(s1GrandTotal), CASE_STEP1_EXPECTED_TOTAL);

  const s2Complete =
    CASE_STEP2_ROWS.every((r) => {
      const u = s2Inputs[r.id];
      return (
        closeEnough(parseNum(u.theo), r.expectedTheo, 0.01) &&
        closeEnough(parseNum(u.ecart), r.expectedEcart, 0.01) &&
        closeEnough(parseNum(u.montant), r.expectedMontant)
      );
    }) &&
    (closeEnough(parseNum(s2NetTotal), CASE_STEP2_NET_VALUE) ||
      closeEnough(parseNum(s2NetTotal), Math.abs(CASE_STEP2_NET_VALUE)));

  const s3Complete =
    closeEnough(parseNum(s3Rate), CASE_EXPECTED_RATE, 0.05) &&
    s3SurmarqueChoice === 'r3';

  const expectedActionIds = CASE_ACTION_OPTIONS.filter(
    (a) => a.isRecommended
  ).map((a) => a.id);
  const s4Complete =
    expectedActionIds.every((id) => selectedActions.includes(id)) &&
    selectedActions.every((id) => expectedActionIds.includes(id));

  const toggleAction = (id: string) => {
    setS4Checked(false);
    setSelectedActions((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Context Header */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600">
              <Briefcase className="w-4 h-4" />
              <span>Mise en situation professionnelle · PFMP</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {CASE_STUDY_META.storeName} — {CASE_STUDY_META.rayon}
            </h2>
            <p className="text-sm text-slate-600">
              {CASE_STUDY_META.period} · Chiffre d’affaires du rayon :{' '}
              <strong className="font-mono-tabular text-slate-900">
                {fmtEuro(CASE_STUDY_META.chiffreAffaires)} €
              </strong>
            </p>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="self-start lg:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Recommencer l’étude de cas</span>
          </button>
        </div>

        {/* 4-Step Progress Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-100">
          {[
            { num: 1, title: '1. Cahier de démarque', done: s1Checked && s1Complete },
            { num: 2, title: '2. Tableau d’inventaire', done: s2Checked && s2Complete },
            { num: 3, title: '3. Taux & Surmarque', done: s3Checked && s3Complete },
            { num: 4, title: '4. Plan d’action', done: s4Checked && s4Complete },
          ].map((item) => {
            const active = step === item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => setStep(item.num as 1 | 2 | 3 | 4)}
                className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between gap-2 ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : item.done
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{item.title}</span>
                {item.done && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-white' : 'text-emerald-600'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* STEP 1 */}
      {step === 1 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Étape 1 : Enregistrer la{' '}
                <span className="text-orange-600">démarque connue</span> du
                trimestre
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Votre tutrice vous remet 3 fiches d’incidents relevés ce
                trimestre. Attribuez le bon code et calculez le coût total.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setS1Codes({ cs1: 'AC', cs2: 'PP', cs3: 'AT' });
                setS1Totals({ cs1: '52,00', cs2: '96,00', cs3: '22,00' });
                setS1GrandTotal('170,00');
                setS1Checked(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 self-start"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Afficher le corrigé</span>
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-sm border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-xs uppercase border-b border-slate-200">
                  <th className="py-3 px-3 text-left">Réf</th>
                  <th className="py-3 px-3 text-left">Produit & Incident</th>
                  <th className="py-3 px-3 text-left">Code</th>
                  <th className="py-3 px-3 text-right">Prix U.</th>
                  <th className="py-3 px-3 text-right">Qté</th>
                  <th className="py-3 px-3 text-right">Total (€)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {CASE_STEP1_ITEMS.map((item) => {
                  const codeOk = s1Codes[item.id] === item.expectedCode;
                  const totOk = closeEnough(
                    parseNum(s1Totals[item.id]),
                    item.expectedTotal
                  );
                  return (
                    <tr key={item.id}>
                      <td className="py-3 px-3 font-mono-tabular text-xs font-semibold text-slate-700">
                        {item.ref}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-slate-900">
                          {item.designation}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.incident}
                        </p>
                      </td>
                      <td className="py-3 px-3">
                        <select
                          value={s1Codes[item.id]}
                          onChange={(e) => {
                            setS1Checked(false);
                            setS1Codes((p) => ({
                              ...p,
                              [item.id]: e.target.value as DemarqueCode | '',
                            }));
                          }}
                          className={inputStyle(s1Checked, codeOk, 'w-32')}
                        >
                          <option value="">Code…</option>
                          <option value="AO">AO (Ouvert)</option>
                          <option value="PP">PP (Périmé)</option>
                          <option value="AC">AC (Cassé)</option>
                          <option value="AT">AT (Test)</option>
                        </select>
                      </td>
                      <td className="py-3 px-3 text-right font-mono-tabular">
                        {fmtEuro(item.unitPrice)} €
                      </td>
                      <td className="py-3 px-3 text-right font-mono-tabular">
                        {item.qty}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <input
                          type="text"
                          inputMode="decimal"
                          placeholder="0,00"
                          value={s1Totals[item.id]}
                          onChange={(e) => {
                            setS1Checked(false);
                            setS1Totals((p) => ({
                              ...p,
                              [item.id]: e.target.value,
                            }));
                          }}
                          className={inputStyle(
                            s1Checked,
                            totOk,
                            'w-24 text-right font-mono-tabular'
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
                    colSpan={5}
                    className="py-3 px-4 text-right font-bold text-xs uppercase text-slate-900"
                  >
                    Total <span className="text-orange-600">Démarque Connue</span>{' '}
                    (€) :
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="0,00"
                      value={s1GrandTotal}
                      onChange={(e) => {
                        setS1Checked(false);
                        setS1GrandTotal(e.target.value);
                      }}
                      className={inputStyle(
                        s1Checked,
                        closeEnough(
                          parseNum(s1GrandTotal),
                          CASE_STEP1_EXPECTED_TOTAL
                        ),
                        'w-24 text-right font-mono-tabular font-bold'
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
              onClick={() => setS1Checked(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Valider l’étape 1</span>
            </button>

            {s1Checked && (
              <span
                className={`text-sm font-semibold ${
                  s1Complete ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {s1Complete
                  ? 'Étape 1 réussie (170,00 € de démarque connue) !'
                  : 'Certaines réponses sont à corriger (cases en rouge).'}
              </span>
            )}

            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold ml-auto"
            >
              <span>Étape suivante</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Étape 2 : Calculer le{' '}
                <span className="text-violet-700">Stock Théorique</span> et les
                écarts d’inventaire
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Calculez d’abord le{' '}
                <strong className="text-violet-700">Stock Théorique</strong>{' '}
                (Init + Reçu − Vendu), puis calculez l’écart (
                <strong className="text-emerald-700">Stock Réel</strong> −{' '}
                <strong className="text-violet-700">Stock Théorique</strong>) et
                son montant. Attention : une référence présente une{' '}
                <strong className="text-blue-600">surmarque (+)</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const solved: Record<
                  string,
                  { theo: string; ecart: string; montant: string }
                > = {};
                CASE_STEP2_ROWS.forEach((r) => {
                  solved[r.id] = {
                    theo: String(r.expectedTheo),
                    ecart:
                      r.expectedEcart > 0
                        ? `+${r.expectedEcart}`
                        : String(r.expectedEcart),
                    montant:
                      r.expectedMontant > 0
                        ? `+${r.expectedMontant.toFixed(2).replace('.', ',')}`
                        : r.expectedMontant.toFixed(2).replace('.', ','),
                  };
                });
                setS2Inputs(solved);
                setS2NetTotal('-154,00');
                setS2Checked(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 self-start"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Afficher le corrigé</span>
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-xs sm:text-sm border-collapse min-w-[880px]">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-[11px] uppercase border-b border-slate-200">
                  <th className="py-3 px-3 text-left">Désignation</th>
                  <th className="py-3 px-2 text-right">Init</th>
                  <th className="py-3 px-2 text-right">Reçu</th>
                  <th className="py-3 px-2 text-right">Vendu</th>
                  <th className="py-3 px-2 text-right bg-violet-50 text-violet-800">
                    Stock Théo
                  </th>
                  <th className="py-3 px-2 text-right bg-emerald-50 text-emerald-800">
                    Stock Réel
                  </th>
                  <th className="py-3 px-2 text-right">Écart Qté</th>
                  <th className="py-3 px-2 text-right">Prix U.</th>
                  <th className="py-3 px-3 text-right">Montant (€)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono-tabular">
                {CASE_STEP2_ROWS.map((r) => {
                  const u = s2Inputs[r.id];
                  const theoOk = closeEnough(
                    parseNum(u.theo),
                    r.expectedTheo,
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
                    <tr key={r.id}>
                      <td className="py-2.5 px-3 font-sans font-semibold text-slate-900">
                        {r.designation}
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        {r.stockInitial}
                      </td>
                      <td className="py-2.5 px-2 text-right">{r.recu}</td>
                      <td className="py-2.5 px-2 text-right">{r.vendu}</td>
                      <td className="py-2.5 px-2 text-right bg-violet-50/40">
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="0"
                          value={u.theo}
                          onChange={(e) => {
                            setS2Checked(false);
                            setS2Inputs((p) => ({
                              ...p,
                              [r.id]: { ...p[r.id], theo: e.target.value },
                            }));
                          }}
                          className={inputStyle(
                            s2Checked,
                            theoOk,
                            'w-16 text-right'
                          )}
                        />
                      </td>
                      <td className="py-2.5 px-2 text-right font-bold text-emerald-800 bg-emerald-50/40">
                        {r.stockReel}
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        <input
                          type="text"
                          placeholder="0"
                          value={u.ecart}
                          onChange={(e) => {
                            setS2Checked(false);
                            setS2Inputs((p) => ({
                              ...p,
                              [r.id]: { ...p[r.id], ecart: e.target.value },
                            }));
                          }}
                          className={inputStyle(
                            s2Checked,
                            ecartOk,
                            'w-16 text-right'
                          )}
                        />
                      </td>
                      <td className="py-2.5 px-2 text-right">
                        {fmtEuro(r.prixUnitaire)} €
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <input
                          type="text"
                          placeholder="0,00"
                          value={u.montant}
                          onChange={(e) => {
                            setS2Checked(false);
                            setS2Inputs((p) => ({
                              ...p,
                              [r.id]: { ...p[r.id], montant: e.target.value },
                            }));
                          }}
                          className={inputStyle(
                            s2Checked,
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
                    colSpan={8}
                    className="py-3 px-4 text-right font-bold text-xs uppercase text-slate-900"
                  >
                    Solde net de la{' '}
                    <span className="text-orange-600">démarque inconnue</span>{' '}
                    du rayon (€) :
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <input
                      type="text"
                      placeholder="-0,00"
                      value={s2NetTotal}
                      onChange={(e) => {
                        setS2Checked(false);
                        setS2NetTotal(e.target.value);
                      }}
                      className={inputStyle(
                        s2Checked,
                        closeEnough(
                          parseNum(s2NetTotal),
                          CASE_STEP2_NET_VALUE
                        ) ||
                          closeEnough(
                            parseNum(s2NetTotal),
                            Math.abs(CASE_STEP2_NET_VALUE)
                          ),
                        'w-24 text-right font-bold font-mono-tabular'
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
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Étape précédente</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setS2Checked(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Valider l’étape 2</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
              >
                <span>Étape suivante</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {s2Checked && (
            <div
              className={`rounded-xl border p-3.5 text-xs sm:text-sm font-medium ${
                s2Complete
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {s2Complete
                ? 'Parfait ! Le solde net de démarque inconnue est bien de −154,00 € (soit 154,00 € de perte nette).'
                : 'Vérifiez vos calculs : Stock Théorique = Init + Reçu − Vendu. Attention au Baume Lèvres (+2 en surmarque = +22,00 €).'}
            </div>
          )}
        </section>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Étape 3 : Analyser le Taux de{' '}
              <span className="text-orange-600">Démarque</span> et identifier la{' '}
              <span className="text-blue-600">Surmarque</span>
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Le Chiffre d’Affaires du rayon pour le trimestre est de{' '}
              <strong className="font-mono-tabular">7 700,00 €</strong> et le
              solde de{' '}
              <strong className="text-orange-600">démarque inconnue</strong>{' '}
              s’élève à <strong className="font-mono-tabular">154,00 €</strong>.
            </p>
          </div>

          {s2Complete ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  Rappel — Tableau d’inventaire (Étape 2)
                </p>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-2"
                >
                  Revoir l’étape 2
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="text-slate-500 border-b border-slate-200">
                      <th className="py-1.5 pr-3 text-left font-semibold">Référence</th>
                      <th className="py-1.5 px-2 text-right font-semibold text-violet-700">Stock Théo</th>
                      <th className="py-1.5 px-2 text-right font-semibold text-emerald-700">Stock Réel</th>
                      <th className="py-1.5 pl-2 text-right font-semibold">Écart Qté</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 font-mono-tabular">
                    {CASE_STEP2_ROWS.map((r) => (
                      <tr key={r.id}>
                        <td className="py-1.5 pr-3 font-sans font-medium text-slate-800">
                          {r.designation}
                        </td>
                        <td className="py-1.5 px-2 text-right text-violet-700">
                          {r.expectedTheo}
                        </td>
                        <td className="py-1.5 px-2 text-right text-emerald-700 font-semibold">
                          {r.stockReel}
                        </td>
                        <td className="py-1.5 pl-2 text-right font-bold text-slate-800">
                          {r.expectedEcart > 0 ? `+${r.expectedEcart}` : r.expectedEcart}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-slate-700">
              <span>
                <strong className="text-indigo-700">Rappel :</strong> pour répondre à la question 1, consultez les écarts calculés dans le{' '}
                <strong>tableau d’inventaire de l’étape 2</strong>.
              </span>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 shrink-0 self-start sm:self-auto"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Consulter le tableau (Étape 2)</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 space-y-3">
              <div>
                <label className="block text-sm font-bold text-slate-900">
                  1. Identifiez la référence qui présente une{' '}
                  <span className="text-blue-600">SURMARQUE</span> :
                </label>
                <p className="text-xs text-slate-600 mt-1">
                  Info disponible dans le{' '}
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="font-semibold text-indigo-600 hover:text-indigo-800 underline underline-offset-2"
                  >
                    tableau de l’étape 2
                  </button>{' '}
                  (référence avec un écart positif).
                </p>
              </div>
              <select
                value={s3SurmarqueChoice}
                onChange={(e) => {
                  setS3Checked(false);
                  setS3SurmarqueChoice(e.target.value);
                }}
                className={inputStyle(
                  s3Checked,
                  s3SurmarqueChoice === 'r3',
                  'w-full py-2.5'
                )}
              >
                <option value="">Sélectionner le produit…</option>
                {CASE_STEP2_ROWS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.designation}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-xl border border-orange-200 bg-orange-50/40 p-5 space-y-3">
              <label className="block text-sm font-bold text-slate-900">
                2. Calculez le Taux de{' '}
                <span className="text-orange-600">Démarque Inconnue</span> du
                rayon (en %) :
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={s3Rate}
                  onChange={(e) => {
                    setS3Checked(false);
                    setS3Rate(e.target.value);
                  }}
                  className={inputStyle(
                    s3Checked,
                    closeEnough(parseNum(s3Rate), CASE_EXPECTED_RATE, 0.05),
                    'w-32 py-2.5 text-right font-mono-tabular font-bold'
                  )}
                />
                <span className="font-bold text-slate-700">%</span>
              </div>
            </div>
          </div>

          {s3Checked && (
            <div
              className={`rounded-xl border p-4 text-xs sm:text-sm ${
                s3Complete
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <p className="font-bold mb-1">
                {s3Complete ? 'Analyse exacte !' : 'À vérifier :'}
              </p>
              <p>
                • Le <strong>Baume Lèvres Douceur</strong> a 22 unités en rayon
                contre 20 en informatique (+2 = surmarque).
              </p>
              <p className="font-mono-tabular mt-1">
                • Taux de démarque = (154 ÷ 7 700) × 100 ={' '}
                <strong>2,00 %</strong> (seuil de vigilance atteint).
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Étape précédente</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setS3Checked(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Valider l’étape 3</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
              >
                <span>Étape finale</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Étape 4 : Proposer un Plan d’Action à votre responsable
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Avec un taux de{' '}
              <strong className="text-orange-600">
                démarque inconnue de 2,00 %
              </strong>
              ,{' '}
              <strong className="text-fuchsia-600">
                des crèmes périmées (96 €)
              </strong>{' '}
              et une{' '}
              <strong className="text-blue-600">
                surmarque sur les baumes lèvres
              </strong>
              , cochez les{' '}
              <strong className="text-red-600">actions pertinentes</strong> à
              mettre en place.
            </p>
          </div>

          <div className="space-y-3">
            {CASE_ACTION_OPTIONS.map((opt) => {
              const checked = selectedActions.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleAction(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                    checked
                      ? 'bg-indigo-50 border-indigo-400 text-slate-900'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    readOnly
                    className="mt-1 h-4 w-4 rounded accent-indigo-600"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">{opt.label}</p>
                    {s4Checked && (
                      <p
                        className={`text-xs ${
                          opt.isRecommended
                            ? 'text-emerald-700 font-medium'
                            : 'text-red-700 font-medium'
                        }`}
                      >
                        {opt.feedback}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {s4Checked && (
            <div
              className={`rounded-xl border p-4 text-sm font-medium flex items-center gap-2.5 ${
                s4Complete
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {s4Complete ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    Félicitations ! Votre rapport d’inventaire complet pour la
                    Parfumerie L’Éclat est validé. Vous êtes prêt pour
                    l’évaluation des compétences.
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>
                    Sélectionnez uniquement les 3 mesures efficaces (ne jamais
                    supprimer l’inventaire physique !).
                  </span>
                </>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Étape précédente</span>
            </button>

            <button
              type="button"
              onClick={() => setS4Checked(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Valider le plan d’action</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
};

const inputStyle = (checked: boolean, ok: boolean, extra = '') => {
  const cls = !checked
    ? 'border-slate-300 bg-white focus:ring-indigo-600'
    : ok
    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 focus:ring-emerald-600'
    : 'border-red-500 bg-red-50 text-red-900 focus:ring-red-600';
  return `px-2.5 py-1.5 rounded-lg border text-sm focus:outline-none focus:ring-2 ${cls} ${extra}`;
};
