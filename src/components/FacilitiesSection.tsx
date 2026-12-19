import { useState } from 'react';
import {
  Activity,
  BookOpen,
  Bus,
  Cctv,
  Cpu,
  Droplets,
  HeartPulse,
  Home,
  Laptop,
  Library,
  MessageSquareText,
  MonitorPlay,
  Palette,
  Sparkles,
  Sun,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  FACILITIES,
  FacilityCategory,
  FacilityItem,
  SCHOOL_IMAGES,
} from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

const FACILITY_CATEGORIES: FacilityCategory[] = [
  'All',
  'Learning',
  'Safety & Care',
  'Campus & Support',
  'Co-Curricular',
];

function FacilityIcon({ iconKey }: { iconKey: FacilityItem['iconKey'] }) {
  const iconClass = 'w-5 h-5';
  switch (iconKey) {
    case 'monitor':
      return <MonitorPlay className={iconClass} aria-hidden="true" />;
    case 'camera':
      return <Cctv className={iconClass} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'bus':
      return <Bus className={iconClass} aria-hidden="true" />;
    case 'home':
      return <Home className={iconClass} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={iconClass} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'library':
      return <Library className={iconClass} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'messages':
      return <MessageSquareText className={iconClass} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'playground':
      return <Activity className={iconClass} aria-hidden="true" />;
  }
}

export function FacilitiesSection() {
  const [activeCategory, setActiveCategory] = useState<FacilityCategory>('All');
  const smartClass = FACILITIES[0];

  const filteredFacilities =
    activeCategory === 'All'
      ? FACILITIES.slice(1)
      : FACILITIES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="facilities"
      className="bg-white py-20 sm:py-24 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14458C] mb-3">
              Our Facilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Complete modern facilities for safe, joyful schooling.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              From smart classes, computer lab, and library to CCTV safety,
              first aid, power backup, school transport, hostel care, and sports—
              everything parents expect from a trusted primary school.
            </p>
          </div>

          {/* Interactive Facility Category Filter */}
          <div
            role="tablist"
            aria-label="Filter school facilities"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F5F8FB] border border-slate-200 rounded-xl w-fit"
          >
            {FACILITY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#14458C] text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Marquee Smart Classes Feature Row (shown under All) */}
        {activeCategory === 'All' && (
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F5F8FB] grid grid-cols-1 lg:grid-cols-12 items-stretch mb-8">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto min-h-[280px] bg-[#EDF3FA]">
              <ResilientImage
                src={SCHOOL_IMAGES.smartClass}
                alt="Young students raising hands during an interactive solar system smart classroom lesson"
                className="w-full h-full object-cover object-center"
                fallbackLabel="Smart Classrooms at Unnati Public School"
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#14458C]">
                <FacilityIcon iconKey={smartClass.iconKey} />
              </div>
              <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {smartClass.title}
              </h3>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {smartClass.description}
              </p>
              <p className="mt-5 pt-5 border-t border-slate-200 text-sm font-medium text-[#1B7A4A]">
                {smartClass.detail}
              </p>
            </div>
          </div>
        )}

        {/* Balanced 4-Column Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredFacilities.map((facility, idx) => {
            const isGreen = idx % 2 === 1;
            return (
              <div
                key={facility.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-slate-300 transition-colors duration-150"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-lg shrink-0 ${
                        isGreen
                          ? 'bg-[#EDF6F1] text-[#1B7A4A]'
                          : 'bg-[#EDF3FA] text-[#14458C]'
                      }`}
                    >
                      <FacilityIcon iconKey={facility.iconKey} />
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {facility.category}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {facility.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
