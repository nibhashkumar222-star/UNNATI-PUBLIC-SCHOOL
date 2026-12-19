import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Vision & Mission', href: '#vision' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Academics', href: '#academics' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 font-display text-xl font-bold text-white tracking-tight"
            >
              <img
                src={SCHOOL_IMAGES.logo}
                alt="Unnati Public School crest"
                className="w-12 h-12 object-contain shrink-0 rounded-full bg-white p-0.5"
              />
              <span>{SCHOOL_INFO.name}</span>
            </a>
            <p className="mt-3 text-sm font-medium text-emerald-300">
              {SCHOOL_INFO.tagline}
            </p>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              English Medium School offering Play Group to Class 5 on the CBSE
              pattern—focused on quality education, discipline, creativity, and
              holistic child development.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white mb-4">Contact</h3>
            <address className="not-italic text-sm text-slate-400 space-y-2 leading-relaxed">
              <p>{SCHOOL_INFO.address}</p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="text-slate-100 hover:text-white font-semibold tabular-nums"
                >
                  +91 {SCHOOL_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <a
                  href={SCHOOL_INFO.secondaryPhoneHref}
                  className="text-slate-300 hover:text-white tabular-nums"
                >
                  +91 {SCHOOL_INFO.secondaryPhoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="text-slate-300 hover:text-white underline underline-offset-4 break-all"
                >
                  {SCHOOL_INFO.email}
                </a>
              </p>
              <p className="tabular-nums">{SCHOOL_INFO.visitingHours}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {year} {SCHOOL_INFO.name}, Saharsa. All rights reserved.
          </p>
          <p>English Medium · Play Group to Class 5 · CBSE Pattern</p>
        </div>
      </div>
    </footer>
  );
}
