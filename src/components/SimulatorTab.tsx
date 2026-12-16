import React, { useState } from 'react';
import {
  TrendingDown,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
} from 'lucide-react';

const fmtEuro = (val: number) =>
  val.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const PRODUCT_CONTEXT = {
  rayon: 'Parfumerie & Soins',
  produit: 'Coffret Eau de Parfum 50 ml',
  prixUnitaireHT: 15,
  chiffreAffaires: 3000,
};

export const SimulatorTab: React.FC = () => {
  const [stockInitial, setStockInitial] = useState<number>(20);
  const [entrees, setEntrees] = useState<number>(30);
  const [ventes, setVentes] = useState<number>(25);
  const [stockReel, setStockReel] = useState<number>(19);
  const [prixUnitaire, setPrixUnitaire] = useState<number>(
    PRODUCT_CONTEXT.prixUnitaireHT
  );

  const chiffreAffaires = PRODUCT_CONTEXT.chiffreAffaires;

  // Calculations
  const stockTheo = Math.max(0, stockInitial + entrees - ventes);
  const ecart = stockReel - stockTheo; // < 0 => démarque, > 0 => surmarque

  const demarqueUnits = ecart < 0 ? Math.abs(ecart) : 0;
  const surmarqueUnits = ecart > 0 ? ecart : 0;

  const valeurDemarque = demarqueUnits * prixUnitaire;
  const valeurSurmarque = surmarqueUnits * prixUnitaire;

  const tauxDemarque =
    chiffreAffaires > 0 ? (valeurDemarque / chiffreAffaires) * 100 : 0;

  // Visual bar scaling
  const maxBar = Math.max(stockTheo, stockReel, 1);
  const theoBarPct = Math.min(100, (stockTheo / maxBar) * 100);
  const reelBarPct = Math.min(100, (stockReel / maxBar) * 100);

  const statusKind: 'demarque' | 'surmarque' | 'equilibre' =
    ecart < 0 ? 'demarque' : ecart > 0 ? 'surmarque' : 'equilibre';

  const rateLevel: 'safe' | 'warning' | 'critical' =
    tauxDemarque < 1
      ? 'safe'
      : tauxDemarque <= 2
      ? 'warning'
      : 'critical';

  const displayMaxUnits = Math.min(60, Math.max(stockTheo, stockReel));

  return (
    <div className="space-y-6">
      {/* Top Product & Rayon Context Strip */}
      <section className="bg-white rounded-2xl border border-slate-200 px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
            <div>
              <span className="text-slate-500">Rayon : </span>
              <span className="font-bold text-slate-900">
                {PRODUCT_CONTEXT.rayon}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Produit concerné : </span>
              <span className="font-bold text-slate-900">
                {PRODUCT_CONTEXT.produit}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm">
            <label
              htmlFor="sim-pu-ht"
              className="text-slate-600 font-medium whitespace-nowrap"
            >
              Prix de Vente Unitaire HT :
            </label>
            <input
              id="sim-pu-ht"
              type="number"
              min={0}
              step={0.5}
              value={prixUnitaire}
              onChange={(e) => {
                const val = Number(e.target.value);
                setPrixUnitaire(Number.isFinite(val) && val >= 0 ? val : 0);
              }}
              className="w-20 px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-mono-tabular font-bold text-slate-900 text-right focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            <span className="font-mono-tabular font-bold text-slate-900">€</span>
          </div>
        </div>
      </section>

      {/* Top Row: Left Parameters (5 cols) + Right Diagnostic (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Control Deck (5 cols) */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              Paramètres du stock{' '}
              <span className="font-normal text-slate-600 text-sm">
                (quantité de produits)
              </span>
            </h3>
          </div>

          <div className="flex-1 flex flex-col justify-between pt-5 gap-5">
            <SliderControl
              id="sim-init"
              label="Stock initial"
              value={stockInitial}
              min={0}
              max={60}
              tone="default"
              onChange={setStockInitial}
            />
            <SliderControl
              id="sim-entrees"
              label="Livraisons / Reçu (PAD)"
              value={entrees}
              min={0}
              max={60}
              tone="default"
              onChange={setEntrees}
            />
            <SliderControl
              id="sim-ventes"
              label="Produits vendus (Caisse)"
              value={ventes}
              min={0}
              max={80}
              tone="default"
              onChange={setVentes}
            />
            <div className="pt-5 border-t border-slate-100">
              <SliderControl
                id="sim-reel"
                label="Stock RÉEL compté à l’inventaire"
                value={stockReel}
                min={0}
                max={80}
                tone="reel"
                onChange={setStockReel}
              />
            </div>
          </div>
        </section>

        {/* Right Interactive Diagnostic Stage (7 cols) */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-slate-900 whitespace-nowrap">
                Diagnostic de l’inventaire
              </h3>
              <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
                <p className="font-mono-tabular text-sm font-bold text-slate-900 whitespace-nowrap">
                  Écart = (<span className="text-emerald-700">Stock Réel</span>{' '}
                  − <span className="text-violet-700">Stock Théorique</span>)
                </p>
              </div>
            </div>

            {/* Full Result Banner */}
            <div>
              {statusKind === 'demarque' && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-orange-50 border border-orange-200 text-slate-900 text-sm sm:text-base font-bold">
                  <TrendingDown className="w-5 h-5 text-orange-600 shrink-0" />
                  <span>
                    Résultat :{' '}
                    <span className="text-orange-600">
                      DÉMARQUE CONSTATÉE (Écart &lt; 0)
                    </span>{' '}
                    =&gt;{' '}
                    <span className="font-mono-tabular text-orange-600">
                      − {Math.abs(ecart)} produit
                      {Math.abs(ecart) > 1 ? 's' : ''}
                    </span>{' '}
                    (soit{' '}
                    <span className="font-mono-tabular text-orange-600">
                      − {fmtEuro(Math.abs(ecart) * prixUnitaire)} € de perte
                    </span>
                    )
                  </span>
                </div>
              )}

              {statusKind === 'surmarque' && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-blue-50 border border-blue-200 text-slate-900 text-sm sm:text-base font-bold">
                  <TrendingUp className="w-5 h-5 text-blue-600 shrink-0" />
                  <span>
                    Résultat :{' '}
                    <span className="text-blue-600">
                      SURMARQUE CONSTATÉE (Écart &gt; 0)
                    </span>{' '}
                    =&gt;{' '}
                    <span className="font-mono-tabular text-blue-600">
                      + {ecart} produit{ecart > 1 ? 's' : ''}
                    </span>{' '}
                    (soit{' '}
                    <span className="font-mono-tabular text-blue-600">
                      + {fmtEuro(ecart * prixUnitaire)} € d’excédent
                    </span>
                    )
                  </span>
                </div>
              )}

              {statusKind === 'equilibre' && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-slate-900 text-sm sm:text-base font-bold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>
                    Résultat :{' '}
                    <span className="text-emerald-700">
                      STOCK ÉQUILIBRÉ (Écart = 0)
                    </span>{' '}
                    =&gt;{' '}
                    <span className="font-mono-tabular text-emerald-700">
                      0 produit
                    </span>{' '}
                    (soit{' '}
                    <span className="font-mono-tabular text-emerald-700">
                      0,00 €
                    </span>
                    )
                  </span>
                </div>
              )}
            </div>

            {/* Comparative Bars */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs sm:text-sm font-semibold mb-1.5">
                  <span className="text-violet-700">
                    Stock Théorique (Ordinateur)
                  </span>
                  <span className="font-mono-tabular text-violet-900">
                    {stockTheo} unité{stockTheo > 1 ? 's' : ''} (soit{' '}
                    {fmtEuro(stockTheo * prixUnitaire)} €)
                  </span>
                </div>
                <div className="h-4 w-full bg-slate-100 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-violet-600 rounded-lg transition-all duration-200"
                    style={{ width: `${theoBarPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs sm:text-sm font-semibold mb-1.5">
                  <span className="text-emerald-700">
                    Stock Réel (Compté en rayon)
                  </span>
                  <span className="font-mono-tabular text-emerald-900">
                    {stockReel} unité{stockReel > 1 ? 's' : ''} (soit{' '}
                    {fmtEuro(stockReel * prixUnitaire)} €)
                  </span>
                </div>
                <div className="h-4 w-full bg-slate-100 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-lg transition-all duration-200"
                    style={{ width: `${reelBarPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Unit Grid Visualization */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-800">
                  Visualisation graphique des quantités de produits en rayon :
                </span>
                <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" />
                    Présent en rayon (Stock réel)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-orange-200 border border-orange-600 inline-block" />
                    Manquant (démarque)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-blue-600 inline-block" />
                    Excédent (surmarque)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: displayMaxUnits }).map((_, i) => {
                  const index = i + 1;
                  const inTheo = index <= stockTheo;
                  const inReel = index <= stockReel;
                  let boxClass = 'bg-slate-200';
                  if (inTheo && inReel) {
                    boxClass = 'bg-emerald-600';
                  } else if (inTheo && !inReel) {
                    boxClass = 'bg-orange-100 border border-orange-600';
                  } else if (!inTheo && inReel) {
                    boxClass = 'bg-blue-600';
                  }
                  return (
                    <div
                      key={i}
                      title={`Produit ${index}`}
                      className={`w-4 h-4 rounded-xs transition-colors ${boxClass}`}
                    />
                  );
                })}
                {Math.max(stockTheo, stockReel) > 60 && (
                  <span className="text-xs font-mono-tabular text-slate-500 ml-1">
                    +{Math.max(stockTheo, stockReel) - 60}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Row: Full-width 2-column Breakdown & Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Vertical Calculations Breakdown */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
              <h4 className="font-bold text-slate-900 text-sm">
                Détail des calculs étape par étape
              </h4>

              {/* Subtraction 1 : Stock Théorique vs Stock Réel */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono-tabular text-xs sm:text-sm space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-violet-700">
                  <span>
                    <span className="font-sans font-semibold">
                      Stock Théorique
                    </span>{' '}
                    ({stockInitial} + {entrees} − {ventes})
                  </span>
                  <span className="font-bold">= {stockTheo}</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-emerald-700">
                  <span className="font-sans font-semibold">
                    − Stock Réel (inventaire)
                  </span>
                  <span className="font-bold">= {stockReel}</span>
                </div>
                <div className="border-t-2 border-slate-300 pt-1.5 flex items-center justify-between gap-2">
                  <span className="font-sans font-bold text-slate-900">
                    = Écart (
                    <span className="text-orange-600">démarque</span> ou{' '}
                    <span className="text-blue-600">surmarque</span>)
                  </span>
                  <span
                    className={`font-bold ${
                      ecart < 0
                        ? 'text-orange-600'
                        : ecart > 0
                        ? 'text-blue-600'
                        : 'text-slate-900'
                    }`}
                  >
                    = {ecart > 0 ? `+ ${ecart}` : ecart < 0 ? `− ${Math.abs(ecart)}` : '0'}
                  </span>
                </div>
              </div>

              {/* Valorisation de l'écart */}
              {ecart < 0 ? (
                <div className="bg-orange-50/50 border border-orange-200 rounded-xl p-4 font-mono-tabular text-xs sm:text-sm space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-orange-600">
                    <span className="font-sans font-semibold">
                      Nombre de produits manquants (démarque)
                    </span>
                    <span className="font-bold">
                      = {demarqueUnits}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-orange-600">
                    <span className="font-sans font-semibold">
                      × Prix de Vente Unitaire HT
                    </span>
                    <span className="font-bold">
                      = {fmtEuro(prixUnitaire)} €
                    </span>
                  </div>
                  <div className="border-t-2 border-orange-300 pt-1.5 flex items-center justify-between gap-2 text-orange-600">
                    <span className="font-sans font-bold">
                      = Montant de la démarque
                    </span>
                    <span className="font-bold">
                      = {fmtEuro(valeurDemarque)} €
                    </span>
                  </div>
                </div>
              ) : ecart > 0 ? (
                <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-4 font-mono-tabular text-xs sm:text-sm space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-blue-600">
                    <span className="font-sans font-semibold">
                      Nombre de produits en excédent (surmarque)
                    </span>
                    <span className="font-bold">
                      = +{surmarqueUnits}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-blue-600">
                    <span className="font-sans font-semibold">
                      × Prix de Vente Unitaire HT
                    </span>
                    <span className="font-bold">
                      = {fmtEuro(prixUnitaire)} €
                    </span>
                  </div>
                  <div className="border-t-2 border-blue-300 pt-1.5 flex items-center justify-between gap-2 text-blue-600">
                    <span className="font-sans font-bold">
                      = Montant de la surmarque
                    </span>
                    <span className="font-bold">
                      = +{fmtEuro(valeurSurmarque)} €
                    </span>
                  </div>
                </div>
              ) : (
                <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 font-mono-tabular text-xs sm:text-sm flex items-center justify-between gap-2 text-emerald-700">
                  <span className="font-sans font-bold">
                    Aucun écart constaté (Stock équilibré)
                  </span>
                  <span className="font-bold">= 0 (0,00 €)</span>
                </div>
              )}
            </div>

            {/* Rates & Recommendations */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              {surmarqueUnits > 0 ? (
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 text-sm">
                    Vous constatez une{' '}
                    <span className="text-blue-600">surmarque</span>
                  </h4>
                  <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    <p>
                      <strong className="text-blue-700">Rappel :</strong> la{' '}
                      <strong className="text-blue-600">surmarque</strong> (
                      <span className="text-emerald-700 font-semibold">
                        Stock Réel
                      </span>{' '}
                      &gt;{' '}
                      <span className="text-violet-700 font-semibold">
                        Stock Théorique
                      </span>
                      ) signifie qu’il y a plus de produits en rayon que dans
                      l’ordinateur : il n’y a donc pas de démarque ni de taux de
                      démarque à calculer. Elle provient généralement d’une
                      erreur de caisse ou d’une livraison non enregistrée au
                      PAD.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-sm">
                      Calcul du taux de{' '}
                      <span className="text-orange-600">démarque</span>
                    </h4>
                    <p className="text-xs text-slate-500">
                      Base Chiffre d’Affaires (CA) du rayon :{' '}
                      <span className="font-mono-tabular font-semibold text-slate-700">
                        {fmtEuro(chiffreAffaires)} €
                      </span>
                    </p>
                  </div>

                  <div className="bg-orange-50/70 border border-orange-200 rounded-xl p-3.5 space-y-1">
                    <p className="text-[11px] font-semibold text-orange-600">
                      Taux de démarque = (Montant de la démarque ÷ CA) × 100
                    </p>
                    <p className="font-mono-tabular text-xs sm:text-sm text-slate-800">
                      ({fmtEuro(valeurDemarque)} € ÷{' '}
                      {fmtEuro(chiffreAffaires)} €) × 100 ={' '}
                      <strong className="text-orange-600 text-base">
                        {tauxDemarque.toFixed(2).replace('.', ',')} %
                      </strong>
                    </p>
                  </div>
                </>
              )}

              <div className="space-y-2 pt-1">
                <h5 className="font-bold text-slate-900 text-sm">
                  Recommandation(s)
                </h5>
                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                    surmarqueUnits > 0
                      ? 'bg-blue-50 border-blue-200 text-blue-950'
                      : rateLevel === 'safe'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : rateLevel === 'warning'
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-orange-50 border-orange-200 text-orange-950'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold mb-1">
                    {surmarqueUnits > 0 ? (
                      <>
                        <TrendingUp className="w-4 h-4 text-blue-600 shrink-0" />
                        <span className="text-blue-600">
                          Anomalie de stock (Surmarque)
                        </span>
                      </>
                    ) : rateLevel === 'safe' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Niveau maîtrisé (&lt; 1 %)</span>
                      </>
                    ) : rateLevel === 'warning' ? (
                      <>
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Vigilance requise (1 % à 2 %)</span>
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="w-4 h-4 text-orange-600 shrink-0" />
                        <span className="text-orange-600">
                          Seuil critique (&gt; 2 %)
                        </span>
                      </>
                    )}
                  </div>
                  <p>
                    {surmarqueUnits > 0
                      ? 'La surmarque indique une erreur de saisie (caisse ou PAD). Vérifiez les réceptions et le scannage des variantes en caisse.'
                      : rateLevel === 'safe'
                      ? 'La démarque reste faible (< 1 %). Continuez à contrôler régulièrement le rayon et à tenir le cahier de démarque à jour.'
                      : rateLevel === 'warning'
                      ? 'Surveillez les références sensibles, vérifiez les bons de livraison et sensibilisez l’équipe aux erreurs de caisse.'
                      : 'Action correctrice urgente : posez des antivols, renforcez la visibilité en rayon et contrôlez chaque livraison au PAD.'}
                  </p>
                </div>
              </div>
            </div>
      </div>
    </div>
  );
};

interface SliderControlProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  tone: 'default' | 'reel';
  onChange: (value: number) => void;
}

const SliderControl: React.FC<SliderControlProps> = ({
  id,
  label,
  value,
  min,
  max,
  tone,
  onChange,
}) => {
  const labelColor =
    tone === 'reel'
      ? 'text-emerald-700 font-bold'
      : 'text-slate-700 font-medium';

  const valueColor =
    tone === 'reel' ? 'text-emerald-700' : 'text-slate-900';

  const accentColor =
    tone === 'reel' ? 'accent-emerald-600' : 'accent-indigo-600';

  return (
    <div>
      <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
        <label htmlFor={id} className={labelColor}>
          {label}
        </label>
        <span className={`font-mono-tabular font-bold ${valueColor}`}>
          {value}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full cursor-pointer ${accentColor}`}
      />
    </div>
  );
};
