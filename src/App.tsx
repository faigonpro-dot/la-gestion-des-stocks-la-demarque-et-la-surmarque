import { useState } from 'react';
import { AppTab } from './types/stock';
import { HeaderNav } from './components/HeaderNav';
import { CourseTab } from './components/CourseTab';
import { SimulatorTab } from './components/SimulatorTab';
import { ExercisesTab } from './components/ExercisesTab';
import { CaseStudyTab } from './components/CaseStudyTab';
import { EvaluationTab } from './components/EvaluationTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('cours');
  const [resetSeed, setResetSeed] = useState(0);

  const handleResetAll = () => {
    setResetSeed((s) => s + 1);
    setActiveTab('cours');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <HeaderNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onResetAll={handleResetAll}
      />

      <main
        key={resetSeed}
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        {activeTab === 'cours' && <CourseTab onNavigate={setActiveTab} />}
        {activeTab === 'simulateur' && <SimulatorTab />}
        {activeTab === 'exercices' && <ExercisesTab />}
        {activeTab === 'etude-de-cas' && <CaseStudyTab />}
        {activeTab === 'evaluation' && <EvaluationTab />}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <span>
            Gestion Commerciale Bac Pro · La Démarque et la Surmarque
          </span>
          <span>
            Stock Théorique · Stock Réel · Cahier de Démarque · Taux de Démarque
          </span>
        </div>
      </footer>
    </div>
  );
}
