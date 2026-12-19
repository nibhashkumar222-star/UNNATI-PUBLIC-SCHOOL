import { Compass, HeartHandshake, ShieldCheck, Target } from 'lucide-react';
import { SCHOOL_IMAGES } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

const CORE_VALUES = [
  {
    number: '01',
    title: 'Quality Education',
    text: 'Concept-clear English medium teaching aligned with the CBSE pattern, building strong foundations in literacy and numeracy.',
  },
  {
    number: '02',
    title: 'Discipline & Values',
    text: 'Everyday respect, punctuality, honesty, and good manners woven gently into morning assemblies and classroom life.',
  },
  {
    number: '03',
    title: 'Creativity & Curiosity',
    text: 'Stories, art, craft, music, and hands-on activities invite children to ask questions, imagine freely, and love learning.',
  },
  {
    number: '04',
    title: 'Confidence & Care',
    text: 'Small attentive classrooms help every shy beginner become a happy speaker, supportive friend, and responsible young learner.',
  },
];

export function AboutVisionSection() {
  return (
    <>
      {/* Section 2: About Us */}
      <section id="about" className="bg-[#F5F8FB] py-20 sm:py-24 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#1B7A4A] mb-3">
                About Unnati Public School
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                A strong childhood foundation shapes a confident future.
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-[65ch]">
                Located at Balwahat Chowk, By Pass Road, Saharsa, Unnati Public
                School is an English Medium primary school dedicated to nurturing
                children from Play Group to Class 5. We believe the earliest
                school years matter most—not just for reading and numbers, but
                for emotional security, curiosity, kindness, and self-belief.
              </p>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[65ch]">
                Following the CBSE pattern with a child-centred, activity-based
                approach, our teachers blend personal guidance with interactive
                digital lessons so every child learns at a comfortable pace
                inside a clean, safe, and encouraging campus.
              </p>

              <div className="mt-8 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <HeartHandshake
                    className="w-5 h-5 text-[#14458C] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Caring Personal Attention
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Teachers know each student’s strengths, habits, and learning comfort.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[#1B7A4A] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Parent Partnership
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Open communication and regular progress updates keep families involved.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]">
                <ResilientImage
                  src={SCHOOL_IMAGES.realStudents}
                  alt="Students of Unnati Public School in yellow and navy winter uniforms standing together at the school campus in Saharsa"
                  className="w-full h-full object-cover object-center"
                  fallbackLabel="Students at Unnati Public School"
                />
              </div>
            </div>
          </div>

          {/* 4 Holistic Development Pillars */}
          <div className="mt-16 pt-12 border-t border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((item) => (
              <div key={item.number} className="flex flex-col">
                <span className="font-display text-sm font-semibold text-[#14458C] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our Vision & Mission */}
      <section id="vision" className="bg-white py-20 sm:py-24 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#14458C] mb-3">
              Our Vision & Mission
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Guided by purpose, rooted in values.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="rounded-2xl bg-[#EDF3FA] border border-[#14458C]/12 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#14458C] border border-[#14458C]/15">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Our Vision
                </h3>
                <p className="mt-4 text-base text-slate-700 leading-relaxed">
                  To be the most trusted early-learning and primary school in
                  Saharsa—shaping confident, knowledgeable, disciplined, and
                  compassionate young learners who step into middle school and
                  life with clarity, curiosity, and strong character.
                </p>
              </div>
              <p className="mt-8 pt-6 border-t border-[#14458C]/15 text-sm font-medium text-[#14458C]">
                Confident learners · Strong character · Lifelong curiosity
              </p>
            </div>

            {/* Mission Card */}
            <div className="rounded-2xl bg-[#EDF6F1] border border-[#1B7A4A]/15 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white text-[#1B7A4A] border border-[#1B7A4A]/20">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Our Mission
                </h3>
                <ul className="mt-4 space-y-3 text-base text-slate-700 leading-relaxed">
                  <li>
                    Deliver joyful, CBSE-aligned English Medium education rooted
                    in understanding rather than rote memorisation.
                  </li>
                  <li>
                    Provide a safe, clean, hygienic, and CCTV-monitored campus
                    where children feel protected and respected every day.
                  </li>
                  <li>
                    Encourage creativity, physical fitness, moral values, and
                    responsible habits through classroom and outdoor activities.
                  </li>
                </ul>
              </div>
              <p className="mt-8 pt-6 border-t border-[#1B7A4A]/15 text-sm font-medium text-[#1B7A4A]">
                Safe campus · Activity-based teaching · Holistic growth
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
