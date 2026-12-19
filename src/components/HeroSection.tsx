import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

const HERO_HIGHLIGHTS = [
  {
    value: 'Play Group – Class 5',
    label: 'Foundational & primary schooling',
  },
  {
    value: 'English Medium',
    label: 'Fluent speaking, reading & writing',
  },
  {
    value: 'CBSE Pattern',
    label: 'Activity-based conceptual learning',
  },
  {
    value: 'Safe & Caring',
    label: 'CCTV campus, transport & hostel',
  },
];

export function HeroSection() {
  return (
    <section id="home" className="bg-white pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Intro Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 sm:pb-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#1B7A4A] mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{SCHOOL_INFO.medium} School</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{SCHOOL_INFO.classes}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{SCHOOL_INFO.approach}</span>
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <ResilientImage
                src={SCHOOL_IMAGES.logo}
                alt="Unnati Public School official emblem — Learn, Grow, Succeed"
                loading="eager"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0"
                fallbackLabel="UPS"
              />
              <div>
                <h1
                  className="font-display font-bold tracking-tight text-slate-900 leading-[1.06]"
                  style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
                >
                  {SCHOOL_INFO.name}
                </h1>
                <p className="mt-2 font-display text-lg sm:text-2xl font-medium text-[#14458C] leading-snug">
                  {SCHOOL_INFO.tagline}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-5">
            <p className="text-base text-slate-600 leading-relaxed lg:text-right max-w-md">
              A caring, disciplined, and inspiring campus in Saharsa where young
              learners build strong academics, creativity, and lifelong confidence.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#admissions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14458C] hover:bg-[#0E346B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Admission Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SCHOOL_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 hover:text-[#14458C] border border-slate-300 hover:border-[#14458C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#1B7A4A]" aria-hidden="true" />
                <span>{SCHOOL_INFO.phoneDisplay}</span>
              </a>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-[#1B7A4A] shrink-0" aria-hidden="true" />
              <span>{SCHOOL_INFO.shortAddress}</span>
            </p>
          </div>
        </div>

        {/* Dominant 16:9 Campus Photograph */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#EDF3FA] aspect-[16/9]">
          <ResilientImage
            src={SCHOOL_IMAGES.heroCampus}
            alt="Students and teachers walking across the sunlit green lawn of Unnati Public School campus in Saharsa"
            loading="eager"
            className="w-full h-full object-cover object-center"
            fallbackLabel="Unnati Public School Campus — Balwahat Chowk, Saharsa"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent pointer-events-none"
          />
          <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-7 sm:right-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
            <p className="text-sm sm:text-base font-medium drop-shadow-sm">
              Welcoming Admissions for Play Group, Nursery, LKG, UKG & Classes 1 to 5
            </p>
            <span className="text-xs sm:text-sm text-white/90 whitespace-nowrap shrink-0">
              Balwahat, Saharsa
            </span>
          </div>
        </div>

        {/* Balanced 4-Column Highlights Strip Below Hero */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.value} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="font-display text-lg font-semibold text-slate-900 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
