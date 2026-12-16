import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Computer,
  PackageCheck,
  TrendingDown,
  TrendingUp,
  BookMarked,
} from 'lucide-react';
import { DEMARQUE_CODES } from '../data/courseData';
import { AppTab } from '../types/stock';

interface CourseTabProps {
  onNavigate: (tab: AppTab) => void;
}

export const CourseTab: React.FC<CourseTabProps> = ({ onNavigate }) => {
  const [exampleReel, setExampleReel] = useState<number>(17);
  const exampleTheo = 20;
  const exampleEcart = exampleReel - exampleTheo;

  return (
    <div className="space-y-8">
      {/* Intro Hero Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Pourquoi suivre la{' '}
              <span className="text-orange-600">démarque</span> et la{' '}
              <span className="text-blue-600">surmarque</span> en magasin ?
            </h2>
            <div className="space-y-2.5 text-slate-600 leading-relaxed text-base">
              <p>
                Dans un point de vente, les produits qui manquent (casse,
                péremption, vol) ou qui apparaissent en trop (erreur de caisse
                ou de livraison) faussent les stocks et réduisent la rentabilité.
              </p>
              <p className="font-bold text-slate-900">
                Savoir calculer et analyser ces écarts est une compétence clé en
                gestion commerciale.
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 text-orange-600 shrink-0" />
              <span>
                Les impacts de la{' '}
                <span className="text-orange-600">démarque</span> et la{' '}
                <span className="text-blue-600">surmarque</span>
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              La <strong className="text-orange-600">démarque</strong> fait
              perdre de l’argent : le magasin a payé le produit, mais ne le
              vendra pas, ce qui baisse sa marge et l’oblige à vendre plus pour
              compenser.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              La <strong className="text-blue-600">surmarque</strong> fausse les
              comptes et l’ordinateur : elle peut bloquer une commande (rupture
              en rayon) ou cacher une erreur de caisse qui fait perdre des
              ventes.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1 : Les 2 stocks indispensables */}
      <section className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">
            1. Les deux notions de stock à comparer
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Pour contrôler un rayon, on compare ce que l’ordinateur croit avoir
            avec ce que l’on compte réellement à la main.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stock Théorique (Violet) */}
          <div className="bg-white rounded-2xl border border-violet-200 p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                  <Computer className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-violet-700 text-lg">
                    Stock THÉORIQUE
                  </h4>
                  <p className="text-xs text-slate-500">
                    Le stock « ordinateur » (informatique)
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-violet-800 bg-violet-50 border border-violet-200 px-2.5 py-1 rounded-md whitespace-nowrap">
                Logiciel magasin
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              C’est la quantité calculée en continu par le logiciel du magasin :
              les <strong>entrées</strong> (livraisons) sont enregistrées par un{' '}
              <strong>PAD</strong> (terminal portable / douchette) et les{' '}
              <strong>sorties</strong> sont enregistrées lors du passage en{' '}
              <strong>caisse</strong>.
            </p>

            <div className="bg-violet-50 border border-violet-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-violet-800 mb-1.5">
                Formule du stock théorique :
              </p>
              <p className="font-mono-tabular text-sm font-bold text-violet-950">
                <span className="text-violet-700">Stock Théorique</span> = Stock
                Initial + Livraisons − Produits vendus
              </p>
            </div>
          </div>

          {/* Stock Réel (Vert émeraude) */}
          <div className="bg-white rounded-2xl border border-emerald-200 p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-700 text-lg">
                    Stock RÉEL
                  </h4>
                  <p className="text-xs text-slate-500">
                    Le stock physique compté en magasin
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md whitespace-nowrap">
                Inventaire physique
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              Il correspond exactement au nombre de produits présents en rayon et
              en réserve, <strong>comptés physiquement</strong> à la main par
              l’équipe lors d’un <strong>inventaire</strong> (partiel, tournant
              ou annuel).
            </p>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-emerald-800 mb-1.5">
                Règle d’or de l’inventaire :
              </p>
              <p className="text-sm font-medium text-slate-800">
                On compare toujours le{' '}
                <strong className="text-emerald-700">Stock Réel</strong> au{' '}
                <strong className="text-violet-700">Stock Théorique</strong>{' '}
                pour vérifier si tout correspond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 : Calcul de la Démarque ou de la Surmarque */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              2. Calculer l’écart :{' '}
              <span className="text-orange-600">Démarque</span> ou{' '}
              <span className="text-blue-600">Surmarque</span> ?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Testez ci-dessous la formule avec le curseur pour voir l’effet
              immédiat du signe du résultat.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-3">
            <p className="text-xs font-semibold text-slate-500">
              Formule centrale
            </p>
            <p className="font-mono-tabular text-base sm:text-lg font-bold text-slate-900">
              Écart = <span className="text-emerald-700">Stock Réel</span> −{' '}
              <span className="text-violet-700">Stock Théorique</span>
            </p>
          </div>
        </div>

        {/* Interactive Mini Tester */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
            <div>
              <p className="text-xs font-semibold text-violet-700">
                Stock Théorique (fixé pour l’exemple)
              </p>
              <p className="font-mono-tabular text-2xl font-bold text-violet-700 mt-1">
                {exampleTheo} unités
              </p>
            </div>

            <div>
              <label
                htmlFor="course-reel-slider"
                className="flex items-center justify-between text-xs font-semibold text-emerald-700 mb-2"
              >
                <span>Stock Réel compté :</span>
                <span className="font-mono-tabular font-bold text-emerald-700 text-sm">
                  {exampleReel} unités
                </span>
              </label>
              <input
                id="course-reel-slider"
                type="range"
                min={14}
                max={25}
                value={exampleReel}
                onChange={(e) => setExampleReel(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono-tabular text-slate-400 mt-1">
                <span>14</span>
                <span>20 (équilibre)</span>
                <span>25</span>
              </div>
            </div>

            <div
              className={`rounded-xl border p-4 ${
                exampleEcart < 0
                  ? 'bg-orange-50 border-orange-200 text-orange-950'
                  : exampleEcart > 0
                  ? 'bg-blue-50 border-blue-200 text-blue-950'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                {exampleEcart < 0 && (
                  <TrendingDown className="w-4 h-4 text-orange-600" />
                )}
                {exampleEcart > 0 && (
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                )}
                <span
                  className={
                    exampleEcart < 0
                      ? 'text-orange-600'
                      : exampleEcart > 0
                      ? 'text-blue-600'
                      : 'text-slate-800'
                  }
                >
                  {exampleEcart < 0
                    ? 'Résultat < 0 → DÉMARQUE'
                    : exampleEcart > 0
                    ? 'Résultat > 0 → SURMARQUE'
                    : 'Résultat = 0 → ÉQUILIBRE'}
                </span>
              </div>
              <p className="font-mono-tabular text-xl font-bold mt-1">
                <span className="text-emerald-700">{exampleReel}</span> −{' '}
                <span className="text-violet-700">{exampleTheo}</span> ={' '}
                <span
                  className={
                    exampleEcart < 0
                      ? 'text-orange-600'
                      : exampleEcart > 0
                      ? 'text-blue-600'
                      : 'text-slate-900'
                  }
                >
                  {exampleEcart > 0 ? `+${exampleEcart}` : exampleEcart} unité(s)
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Two outcomes comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-orange-200 bg-orange-50/50 p-5 space-y-3">
            <div className="flex items-center gap-2 text-orange-600 font-bold text-base">
              <TrendingDown className="w-5 h-5 text-orange-600 shrink-0" />
              <span>La DÉMARQUE (résultat NÉGATIF &lt; 0)</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Il y a <strong>moins de produits en rayon</strong> que prévu par
              l’ordinateur (= manque de marchandise). Elle se divise en deux
              familles :
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="bg-white rounded-lg border border-orange-200 p-3">
                <strong className="text-orange-600">
                  La Démarque CONNUE :
                </strong>{' '}
                on connaît la raison du manque (produits cassés, périmés,
                ouverts, tests) et on l’inscrit dans le{' '}
                <em>cahier de démarque</em>.
              </li>
              <li className="bg-white rounded-lg border border-orange-200 p-3">
                <strong className="text-orange-600">
                  La Démarque INCONNUE :
                </strong>{' '}
                on ne sait pas où sont passés les produits (vols clients ou
                internes, erreurs de caisse, oublis à la livraison).
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5 space-y-3">
            <div className="flex items-center gap-2 text-blue-700 font-bold text-base">
              <TrendingUp className="w-5 h-5 text-blue-600 shrink-0" />
              <span>La SURMARQUE (résultat POSITIF &gt; 0)</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Il y a <strong>plus de produits en rayon</strong> que dans
              l’ordinateur (= excédent apparent de stock).
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="bg-white rounded-lg border border-blue-200 p-3">
                <strong className="text-blue-700">Erreur de caisse :</strong>{' '}
                le caissier a scanné 2 fois un parfum vanille au lieu de scanner
                1 vanille + 1 fraise (le fraise aura alors +1 en{' '}
                <strong className="text-blue-600">surmarque</strong>).
              </li>
              <li className="bg-white rounded-lg border border-blue-200 p-3">
                <strong className="text-blue-700">Erreur de réception :</strong>{' '}
                un colis livré par le fournisseur n’a pas été enregistré au PAD.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3 : Démarque Inconnue & Taux de Démarque */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">
            3. Calcul de la{' '}
            <span className="text-orange-600">Démarque Inconnue</span>
          </h3>
          <div className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <p>
              Lorsque l’on compare le{' '}
              <strong className="text-violet-700">stock théorique</strong>{' '}
              (Initial + Livraisons − Produits vendus) au{' '}
              <strong className="text-emerald-700">stock réel</strong>, on trouve
              la <strong className="text-orange-600">démarque totale</strong>.
            </p>
            <p>
              Il faut ensuite en retirer ce qui a été identifié (
              <strong className="text-orange-600">démarque connue</strong>) dans
              le cahier de démarque :
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
            <p className="font-mono-tabular text-sm sm:text-base font-bold text-slate-900">
              <span className="text-orange-600">Démarque Inconnue</span> ={' '}
              Démarque Totale − Démarque Connue
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-900">
            4. Le Taux de{' '}
            <span className="text-orange-600">Démarque Inconnue</span> (%)
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Pour savoir si la perte est grave par rapport à la taille du
            magasin, on calcule le pourcentage que représente la{' '}
            <strong className="text-orange-600">démarque inconnue</strong> par
            rapport au Chiffre d’Affaires (CA) :
          </p>
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center">
            <p className="font-mono-tabular text-sm sm:text-base font-bold text-slate-900">
              Taux de démarque = (
              <span className="text-orange-600">Démarque Inconnue</span> ÷ CA) ×
              100
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
              <p className="font-bold text-emerald-800">&lt; 1 %</p>
              <p className="text-emerald-700 mt-0.5">Maîtrisé</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2.5">
              <p className="font-bold text-amber-800">1 % à 2 %</p>
              <p className="text-amber-700 mt-0.5">À surveiller</p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-2.5">
              <p className="font-bold text-orange-600">&gt; 2 %</p>
              <p className="text-orange-600 mt-0.5">
                Critique (action correctrice à mettre en place)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 : Les 4 codes du cahier de démarque */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <BookMarked className="w-5 h-5 text-orange-600" />
          <h3 className="text-xl font-bold text-slate-900">
            5. Les 4 codes éventuellement utilisés dans le Cahier de{' '}
            <span className="text-orange-600">Démarque</span>
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEMARQUE_CODES.map((item) => (
            <div
              key={item.code}
              className="rounded-xl border border-orange-200 bg-orange-50/40 p-4 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-lg font-bold text-orange-600">
                    {item.code}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-slate-500 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-slate-800 text-right">
                    {item.label}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <p className="text-[11px] text-slate-500 pt-2 border-t border-orange-200/70">
                Ex : {item.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA to Simulator */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onNavigate('simulateur')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <span>Passer au simulateur interactif</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
