import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface ContactSectionProps {
  onRequestCallback: () => void;
}

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/search/top?q=Unnati%20Public%20School%20Saharsa',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14A22.7 22.7 0 0 0 14.32 3c-2.45 0-4.12 1.5-4.12 4.24v2.36H7.44v3.2h2.76V21h3.3Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/results?search_query=Unnati+Public+School+Saharsa',
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81ZM10 15.1V8.9L15.4 12 10 15.1Z" />
      </svg>
    ),
  },
];

export function ContactSection({ onRequestCallback }: ContactSectionProps) {
  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SCHOOL_INFO.name}, I would like to enquire about admission for my child.`
  )}`;

  return (
    <section
      id="contact"
      className="bg-[#F5F8FB] py-20 sm:py-24 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#1B7A4A] mb-3">
            Contact Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Visit our campus near Balwahat Chowk, Saharsa.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Parents are warmly welcome to visit the school office, meet our
            educators, and see our classrooms in person.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details & Quick Actions */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#EDF3FA] text-[#14458C] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    School Address
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {SCHOOL_INFO.address}
                  </p>
                  <a
                    href={SCHOOL_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14458C] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#EDF6F1] text-[#1B7A4A] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Phone & WhatsApp
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="text-sm font-semibold text-[#14458C] hover:underline tabular-nums"
                    >
                      +91 {SCHOOL_INFO.phoneDisplay}
                    </a>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <a
                      href={SCHOOL_INFO.secondaryPhoneHref}
                      className="text-sm font-medium text-slate-700 hover:text-[#14458C] hover:underline tabular-nums"
                    >
                      +91 {SCHOOL_INFO.secondaryPhoneDisplay}
                    </a>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Official admission helpline and WhatsApp support.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#EDF3FA] text-[#14458C] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Email Address
                  </h3>
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="mt-1 inline-block text-sm font-medium text-[#14458C] hover:underline break-all"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#EDF6F1] text-[#1B7A4A] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Office & Visiting Hours
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 tabular-nums">
                    {SCHOOL_INFO.visitingHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Enquiry Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-200 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#1B7A4A] hover:bg-[#145F39] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#14458C] hover:bg-[#0E346B] rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={onRequestCallback}
                className="w-full text-center text-xs font-medium text-[#14458C] hover:underline cursor-pointer"
              >
                Prefer a callback? Request one through the enquiry form
              </button>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs font-medium text-slate-500">
                  Follow School Updates
                </span>
                <div className="flex items-center gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${SCHOOL_INFO.name} on ${social.label}`}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:text-[#14458C] hover:border-[#14458C]/40 transition-colors"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Maps Location */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col min-h-[380px]">
            <iframe
              title="Unnati Public School location map — Balwahat Chowk, By Pass Road, Saharsa, Bihar"
              src={SCHOOL_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[340px] border-0"
            />
            <div className="px-5 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-slate-600">
                Balwahat, Balwahat Chowk, By Pass Road, Saharsa, Bihar
              </span>
              <a
                href={SCHOOL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#14458C] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
