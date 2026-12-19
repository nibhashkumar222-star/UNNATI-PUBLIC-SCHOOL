import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ACADEMIC_STAGES } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface AcademicsSectionProps {
  onSelectClassForEnquiry: (classLabel: string) => void;
}

export function AcademicsSection({ onSelectClassForEnquiry }: AcademicsSectionProps) {
  const [activeId, setActiveId] = useState<string>(ACADEMIC_STAGES[0].id);
  const currentStage =
    ACADEMIC_STAGES.find((stage) => stage.id === activeId) ?? ACADEMIC_STAGES[0];

  const handleEnquireClick = () => {
    const classTarget =
      currentStage.id === 'classes-1-5' ? 'Class 1' : currentStage.label;
    onSelectClassForEnquiry(classTarget);
    document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="academics"
      className="bg-[#F5F8FB] py-20 sm:py-24 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1B7A4A] mb-3">
              Academics · CBSE Pattern
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Child-centred learning from Play Group to Class 5.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Every stage introduces new skills at the right developmental pace—
              moving smoothly from joyful sensory play in early years to confident
              English, Maths, Science, and digital fluency in primary grades.
            </p>
          </div>

          {/* Interactive Stage Switcher */}
          <div
            role="tablist"
            aria-label="Academic stages"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl w-fit"
          >
            {ACADEMIC_STAGES.map((stage) => {
              const isActive = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(stage.id)}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#14458C] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Feature Panel */}
        <div
          role="tabpanel"
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 bg-[#EDF3FA] aspect-[4/3] lg:aspect-auto min-h-[280px]">
            <ResilientImage
              src={currentStage.image}
              alt={currentStage.imageAlt}
              className="w-full h-full object-cover object-center"
              fallbackLabel={currentStage.title}
            />
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#14458C] flex flex-wrap items-center gap-x-2">
                <span>Typical Age: {currentStage.ageRange}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{currentStage.approach}</span>
              </p>

              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {currentStage.title}
              </h3>

              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-[65ch]">
                {currentStage.summary}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-slate-200">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Key Learning Focus
                  </h4>
                  <ul className="space-y-2.5">
                    {currentStage.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-[#1B7A4A] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-900 mb-3">
                    Typical Daily Rhythm
                  </h4>
                  <ol className="space-y-2.5">
                    {currentStage.dailyRhythm.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-slate-600"
                      >
                        <span className="font-semibold text-[#14458C] tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                English Medium · Activity-based worksheets & continuous assessment
              </p>
              <button
                type="button"
                onClick={handleEnquireClick}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14458C] hover:text-[#0E346B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Enquire for {currentStage.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Concise Overview Strip of All 5 Stages */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {ACADEMIC_STAGES.map((stage) => {
            const isActive = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#EDF3FA] border-[#14458C]/35 text-[#14458C]'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <p className="font-display text-base font-semibold">
                  {stage.label}
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  {stage.ageRange}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
