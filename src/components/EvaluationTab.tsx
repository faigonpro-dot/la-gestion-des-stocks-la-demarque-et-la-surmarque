import React, { useState } from 'react';
import {
  Award,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Download,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import {
  EVAL_SKILLS,
  EVALUATION_CASES,
  STUDENT_CLASSES,
} from '../data/evaluationData';
import { EvaluationCaseQuestion } from '../types/stock';

type EvalStage = 'intro' | 'quiz' | 'results';

const parseNum = (raw: string): number | null => {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (cleaned === '' || cleaned === '-' || cleaned === '+') return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
};

const isQuestionCorrect = (
  q: EvaluationCaseQuestion,
  answer: string | undefined
): boolean => {
  if (!answer || answer.trim() === '') return false;
  if (q.type === 'radio') {
    return answer === q.correctOptionValue;
  }
  const parsed = parseNum(answer);
  if (parsed === null || q.correctValue === undefined) return false;
  const tol = q.tolerance ?? 0.05;
  if (Math.abs(parsed - q.correctValue) <= tol) return true;
  if (
    q.acceptNegativeEquivalent &&
    Math.abs(Math.abs(parsed) - Math.abs(q.correctValue)) <= tol
  ) {
    return true;
  }
  return false;
};

const getSkillBadgeStyle = (ratio: number) => {
  if (ratio >= 1) {
    return {
      label: 'Totalement maîtrisé',
      cls: 'bg-emerald-700 text-white border-emerald-700',
    };
  }
  if (ratio >= 0.6) {
    return {
      label: 'Correctement maîtrisé',
      cls: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    };
  }
  if (ratio >= 0.3) {
    return {
      label: 'Insuffisamment maîtrisé',
      cls: 'bg-amber-50 text-amber-700 border-amber-200',
    };
  }
  return {
    label: 'Non maîtrisé',
    cls: 'bg-rose-50 text-rose-700 border-rose-200',
  };
};

export const EvaluationTab: React.FC = () => {
  const [stage, setStage] = useState<EvalStage>('intro');
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [studentClass, setStudentClass] = useState(STUDENT_CLASSES[1]);
  const [introError, setIntroError] = useState('');

  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [stepError, setStepError] = useState('');

  const allQuestions = EVALUATION_CASES.flatMap((c) => c.questions);
  const totalQuestions = allQuestions.length;

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lastName.trim() || !firstName.trim()) {
      setIntroError('Veuillez saisir votre nom et votre prénom avant de commencer.');
      return;
    }
    setIntroError('');
    setCurrentCaseIndex(0);
    setStepError('');
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextCase = (e: React.FormEvent) => {
    e.preventDefault();
    const currentCase = EVALUATION_CASES[currentCaseIndex];
    const missing = currentCase.questions.some(
      (q) => (answers[q.id] ?? '').trim() === ''
    );
    if (missing) {
      setStepError(
        'Veuillez répondre aux 5 questions de ce cas avant de continuer.'
      );
      return;
    }

    setStepError('');
    if (currentCaseIndex < EVALUATION_CASES.length - 1) {
      setCurrentCaseIndex((idx) => idx + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setStage('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentCaseIndex(0);
    setStepError('');
    setIntroError('');
    setStage('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCorrect = allQuestions.filter((q) =>
    isQuestionCorrect(q, answers[q.id])
  ).length;
  const globalRatio = totalQuestions > 0 ? totalCorrect / totalQuestions : 0;
  const rawScore20 = globalRatio * 20;
  const noteSur20 = rawScore20.toFixed(1).replace('.', ',');
  const todayStr = new Date().toLocaleDateString('fr-FR');

  const scorePillClass =
    rawScore20 >= 15
      ? 'bg-emerald-100 text-emerald-800'
      : rawScore20 >= 10
      ? 'bg-amber-100 text-amber-800'
      : 'bg-rose-100 text-rose-700';

  const summaryMessage =
    rawScore20 >= 16
      ? 'Excellente maîtrise des calculs de démarque, de surmarque et des indicateurs de rayon.'
      : rawScore20 >= 12
      ? 'Ensemble satisfaisant. Vérifiez les quelques points d’attention dans le corrigé détaillé ci-dessous.'
      : rawScore20 >= 10
      ? 'Maîtrise encore fragile sur certains calculs. Consultez le corrigé ci-dessous pour consolider vos acquis.'
      : 'Des difficultés persistent. Consultez le corrigé détaillé ci-dessous et n’hésitez pas à refaire les exercices en mode entraînement.';

  // STAGE 1: INTRO / STUDENT IDENTIFICATION
  if (stage === 'intro') {
    return (
      <div className="py-4 sm:py-8">
        <form
          onSubmit={handleStart}
          className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Évaluation de 5 cas de démarque et surmarque
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
              Test de compétences professionnelles évalué par les compétences et
              noté sur 20 points si besoin (5 questions par exercice)
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="eval-lastname"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Nom de l’élève :
                </label>
                <input
                  id="eval-lastname"
                  type="text"
                  placeholder="Ex: Dubois"
                  value={lastName}
                  onChange={(e) => {
                    setIntroError('');
                    setLastName(e.target.value);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="eval-firstname"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Prénom de l’élève :
                </label>
                <input
                  id="eval-firstname"
                  type="text"
                  placeholder="Ex: Thomas"
                  value={firstName}
                  onChange={(e) => {
                    setIntroError('');
                    setFirstName(e.target.value);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="eval-class"
                className="block text-xs font-semibold text-slate-700"
              >
                Classe / Section :
              </label>
              <select
                id="eval-class"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
              >
                {STUDENT_CLASSES.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {introError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{introError}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Commencer l’évaluation
          </button>
        </form>
      </div>
    );
  }

  // STAGE 2: ONE CASE AT A TIME
  if (stage === 'quiz') {
    const currentCase = EVALUATION_CASES[currentCaseIndex];
    const isLast = currentCaseIndex === EVALUATION_CASES.length - 1;

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Student Identity & Case Progress Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-semibold text-slate-700">
            Élève :{' '}
            <span className="text-slate-900">
              {lastName.trim()} {firstName.trim()} ({studentClass})
            </span>
          </p>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
            Exercice {currentCaseIndex + 1} / {EVALUATION_CASES.length}
          </span>
        </div>

        {/* Active Case Card */}
        <form
          onSubmit={handleNextCase}
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5"
        >
          {/* Dark Case Context Banner */}
          <div className="bg-slate-900 rounded-xl p-5 text-white space-y-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-indigo-300">
                {currentCase.title}
              </p>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {currentCase.subtitle}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {currentCase.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200"
                >
                  <span className="text-slate-300">{m.label} : </span>
                  <strong className="font-mono-tabular text-white">
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>

            <p className="text-xs sm:text-sm font-bold text-amber-300">
              {currentCase.highlightNote}
            </p>
          </div>

          {/* 5 Questions */}
          <div className="space-y-4">
            {currentCase.questions.map((q) => {
              const val = answers[q.id] ?? '';
              const isShortRadio =
                q.type === 'radio' &&
                (q.options?.every((o) => o.label.length <= 24) ?? false);

              return (
                <div key={q.id} className="space-y-2">
                  <label className="block text-sm font-bold text-slate-900">
                    {q.label}
                  </label>

                  {q.type === 'numeric' && (
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder={q.placeholder}
                        value={val}
                        onChange={(e) => {
                          setStepError('');
                          setAnswers((p) => ({ ...p, [q.id]: e.target.value }));
                        }}
                        className="w-full px-3.5 py-2.5 pr-20 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600"
                      />
                      {q.unit && (
                        <span className="absolute right-3.5 text-xs font-semibold text-slate-500 pointer-events-none">
                          {q.unit}
                        </span>
                      )}
                    </div>
                  )}

                  {q.type === 'radio' && q.options && (
                    <div
                      className={
                        isShortRadio
                          ? 'flex flex-wrap items-center gap-4 pt-0.5'
                          : 'space-y-2 pt-0.5'
                      }
                    >
                      {q.options.map((opt) => {
                        const checked = val === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`flex items-center gap-2.5 cursor-pointer text-sm ${
                              isShortRadio
                                ? 'text-slate-800 font-medium'
                                : `p-3 rounded-xl border transition-colors ${
                                    checked
                                      ? 'bg-indigo-50 border-indigo-400 text-indigo-950 font-semibold'
                                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                                  }`
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={opt.value}
                              checked={checked}
                              onChange={() => {
                                setStepError('');
                                setAnswers((p) => ({
                                  ...p,
                                  [q.id]: opt.value,
                                }));
                              }}
                              className="h-4 w-4 accent-indigo-600 shrink-0"
                            />
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {stepError && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-900 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{stepError}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {isLast
                ? 'Valider et afficher mon bilan'
                : 'Valider et passer au cas suivant'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    );
  }

  // STAGE 3: COMPETENCY CROSS-MATRIX & CASE-BY-CASE CORRECTION
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Main Results & Cross-Matrix Card */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-7">
        {/* Centered Score Header */}
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
            <Award className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Résultats de l’évaluation
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              {lastName.trim().toUpperCase()} {firstName.trim()} ({studentClass})
              {' - '}
              {todayStr}
            </p>
          </div>

          <div className="pt-1">
            <span
              className={`inline-block px-6 py-2 rounded-2xl font-mono-tabular text-2xl sm:text-3xl font-extrabold ${scorePillClass}`}
            >
              {noteSur20} / 20
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            {summaryMessage}
          </p>
        </div>

        {/* Cross-Matrix Competency Table */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <h3 className="text-sm font-bold text-slate-900">
              Évaluation par compétences
            </h3>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
              <span className="px-2.5 py-0.5 rounded-md border bg-rose-50 text-rose-700 border-rose-200">
                Non maîtrisé
              </span>
              <span className="px-2.5 py-0.5 rounded-md border bg-amber-50 text-amber-700 border-amber-200">
                Insuffisamment maîtrisé
              </span>
              <span className="px-2.5 py-0.5 rounded-md border bg-emerald-50 text-emerald-700 border-emerald-200">
                Correctement maîtrisé
              </span>
              <span className="px-2.5 py-0.5 rounded-md border bg-emerald-700 text-white border-emerald-700">
                Totalement maîtrisé
              </span>
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-xs sm:text-sm border-collapse min-w-[660px]">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-3 px-4 text-left font-semibold">
                    L’élève est capable de :
                  </th>
                  {EVALUATION_CASES.map((c, idx) => (
                    <th
                      key={c.id}
                      className="py-3 px-2.5 text-center font-semibold w-14"
                    >
                      Ex {idx + 1}
                    </th>
                  ))}
                  <th className="py-3 px-4 text-right font-semibold w-48">
                    Niveau de maîtrise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {EVAL_SKILLS.map((skill) => {
                  const caseResults = EVALUATION_CASES.map((c) => {
                    const qs = c.questions.filter((q) => q.skillId === skill.id);
                    if (qs.length === 0) return 'na' as const;
                    const allOk = qs.every((q) =>
                      isQuestionCorrect(q, answers[q.id])
                    );
                    return allOk ? ('ok' as const) : ('ko' as const);
                  });

                  const tested = caseResults.filter((r) => r !== 'na').length;
                  const passed = caseResults.filter((r) => r === 'ok').length;
                  const ratio = tested > 0 ? passed / tested : 0;
                  const badge = getSkillBadgeStyle(ratio);

                  return (
                    <tr key={skill.id} className="bg-white">
                      <td className="py-3 px-4 text-xs sm:text-sm font-medium text-slate-800">
                        {skill.label}
                      </td>
                      {caseResults.map((res, idx) => (
                        <td key={idx} className="py-3 px-2.5 text-center">
                          {res === 'na' ? (
                            <span className="text-slate-300 font-semibold">
                              —
                            </span>
                          ) : res === 'ok' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-500 mx-auto" />
                          )}
                        </td>
                      ))}
                      <td className="py-3 px-4 text-right">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg border text-[11px] font-bold whitespace-nowrap ${badge.cls}`}
                        >
                          {badge.label} ({passed}/{tested})
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="no-print flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger l’évaluation et le corrigé</span>
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Nouvelle évaluation</span>
          </button>
        </div>
      </section>

      {/* Detailed Correction Case by Case */}
      <section className="space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900">
          Corrigé détaillé des 5 cas
        </h3>
        {EVALUATION_CASES.map((c, idx) => {
          const caseScore = c.questions.filter((q) =>
            isQuestionCorrect(q, answers[q.id])
          ).length;

          return (
            <div
              key={c.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold text-indigo-600">
                    Cas {idx + 1} / {EVALUATION_CASES.length}
                  </p>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900">
                    {c.title} — {c.subtitle}
                  </h4>
                </div>
                <span className="font-mono-tabular text-xs font-bold px-3 py-1 rounded-lg bg-slate-100 text-slate-800">
                  {caseScore} / {c.questions.length}
                </span>
              </div>

              <div className="space-y-3">
                {c.questions.map((q) => {
                  const ok = isQuestionCorrect(q, answers[q.id]);
                  const rawAnswer = answers[q.id] ?? '';
                  const studentDisplay =
                    q.type === 'radio'
                      ? q.options?.find((o) => o.value === rawAnswer)?.label ??
                        '—'
                      : rawAnswer
                      ? `${rawAnswer}${q.unit ? ` ${q.unit}` : ''}`
                      : '—';

                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-3.5 space-y-1.5 text-xs sm:text-sm ${
                        ok
                          ? 'bg-emerald-50/50 border-emerald-200'
                          : 'bg-rose-50/50 border-rose-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-slate-900">
                          {q.label}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-md ${
                            ok
                              ? 'text-emerald-800 bg-emerald-100'
                              : 'text-rose-800 bg-rose-100'
                          }`}
                        >
                          {ok ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Acquis ({q.competency})</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5" />
                              <span>À retravailler ({q.competency})</span>
                            </>
                          )}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700">
                        <strong>Votre réponse :</strong> {studentDisplay}
                        {!ok && (
                          <>
                            {' · '}
                            <strong className="text-emerald-800">
                              Réponse attendue :
                            </strong>{' '}
                            {q.expectedDisplay}
                          </>
                        )}
                      </p>
                      <p className="text-xs text-slate-600">{q.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
