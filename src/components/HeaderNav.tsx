import React from 'react';
import {
  BookOpen,
  SlidersHorizontal,
  Calculator,
  FileText,
  Award,
  RotateCcw,
} from 'lucide-react';
import { AppTab } from '../types/stock';

interface HeaderNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onResetAll?: () => void;
}

const NAV_ITEMS: {
  id: AppTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'cours', label: 'Présentation et cours', icon: BookOpen },
  { id: 'simulateur', label: 'Simulateur interactif', icon: SlidersHorizontal },
  { id: 'exercices', label: "Exercices d'entraînement", icon: Calculator },
  { id: 'etude-de-cas', label: 'Étude de cas guidée', icon: FileText },
  { id: 'evaluation', label: 'Évaluation des compétences', icon: Award },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  onSelectTab,
  onResetAll,
}) => {
  return (
    <div className="no-print">
      {/* Top Academic Banner */}
      <header className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-violet-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-indigo-200 tracking-wide">
              Gestion commerciale · Bac Pro Métiers du Commerce et de la Vente
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              La Gestion des Stocks :{' '}
              <span className="text-orange-600">Démarque</span> et{' '}
              <span className="text-sky-400">Surmarque</span>
            </h1>
          </div>
          {onResetAll && (
            <button
              type="button"
              onClick={onResetAll}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Réinitialiser le parcours</span>
            </button>
          )}
        </div>
      </header>

      {/* 5-Tab Workspace Navigation Bar */}
      <nav
        aria-label="Sections de l'application"
        className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-slate-500'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};
