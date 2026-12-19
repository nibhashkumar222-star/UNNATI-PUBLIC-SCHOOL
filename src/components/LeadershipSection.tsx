import { LEADERS, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="bg-white py-20 sm:py-24 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading with Official Emblem */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1B7A4A] mb-3">
              Leadership & Founders
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Guided by educators committed to every child’s future.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              The vision of {SCHOOL_INFO.name} is anchored by founders who unite
              academic depth, disciplined institution-building, and genuine care
              for young learners in Saharsa.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <ResilientImage
              src={SCHOOL_IMAGES.logo}
              alt="Unnati Public School official emblem — Learn, Grow, Succeed"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0"
              fallbackLabel="UPS"
            />
            <div className="text-sm">
              <p className="font-display font-bold text-[#0B284D]">
                {SCHOOL_INFO.motto}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {SCHOOL_INFO.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Two-Column Leadership Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {LEADERS.map((leader) => (
            <article
              key={leader.id}
              className="rounded-2xl border border-slate-200 bg-[#F5F8FB] overflow-hidden flex flex-col"
            >
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:gap-7 flex-1">
                {/* Clean Portrait Frame */}
                <div className="w-full sm:w-44 md:w-48 shrink-0 rounded-xl overflow-hidden border border-slate-200/80 bg-white aspect-[4/5] sm:aspect-auto sm:h-64">
                  <ResilientImage
                    src={leader.image}
                    alt={leader.imageAlt}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={leader.name}
                  />
                </div>

                {/* Biography & Focus */}
                <div className="flex flex-col justify-between flex-1 min-w-0">
                  <div>
                    <p className="text-xs font-semibold text-[#1B7A4A] flex flex-wrap items-center gap-x-2">
                      <span className="tabular-nums">{leader.index}.</span>
                      <span>{leader.role}</span>
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                      {leader.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#14458C]">
                      {leader.subtitle}
                    </p>

                    <p className="mt-4 text-sm text-slate-700 leading-relaxed font-medium">
                      {leader.leadText}
                    </p>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {leader.bodyText}
                    </p>
                  </div>

                  {/* Clean Unboxed Focus Areas */}
                  <p className="mt-5 pt-4 border-t border-slate-200/90 text-xs font-medium text-slate-600 leading-relaxed">
                    {leader.pillars.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Deep Academic Navy Vision Band matching the official presentation */}
              <div className="bg-[#0B284D] text-white px-6 py-5 sm:px-8 sm:py-6">
                <p className="text-xs font-semibold text-amber-300 tracking-wide mb-1.5">
                  Vision
                </p>
                <blockquote className="font-display text-base sm:text-lg font-medium leading-snug text-white">
                  “{leader.visionQuote}”
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
