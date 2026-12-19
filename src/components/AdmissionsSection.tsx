import { useState, useEffect, FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { ADMISSION_STEPS, CLASS_OPTIONS, SCHOOL_INFO } from '../data/schoolData';

export interface EnquiryRecord {
  refId: string;
  studentName: string;
  parentName: string;
  classApplying: string;
  phone: string;
  email: string;
  interest: 'Admission' | 'Phone Callback' | 'Hostel & Transport';
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'unnati_public_school_last_enquiry';

interface AdmissionsSectionProps {
  preselectedClass: string;
  preselectedInterest?: 'Admission' | 'Phone Callback' | 'Hostel & Transport';
  resetTrigger?: number;
}

export function AdmissionsSection({
  preselectedClass,
  preselectedInterest = 'Admission',
  resetTrigger = 0,
}: AdmissionsSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [classApplying, setClassApplying] = useState(preselectedClass || 'Play Group');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState<EnquiryRecord['interest']>(preselectedInterest);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryRecord | null>(null);
  const [savedHistory, setSavedHistory] = useState<EnquiryRecord | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedHistory(JSON.parse(raw) as EnquiryRecord);
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  useEffect(() => {
    if (preselectedClass && CLASS_OPTIONS.includes(preselectedClass)) {
      setClassApplying(preselectedClass);
    }
  }, [preselectedClass]);

  useEffect(() => {
    if (resetTrigger > 0) {
      setInterest(preselectedInterest);
      setSubmittedRecord(null);
    }
  }, [preselectedInterest, resetTrigger]);

  const buildSummaryText = (rec: EnquiryRecord) =>
    [
      `Admission Enquiry — ${SCHOOL_INFO.name}`,
      `Reference: ${rec.refId}`,
      `Enquiry Type: ${rec.interest}`,
      `Student Name: ${rec.studentName}`,
      `Parent/Guardian: ${rec.parentName}`,
      `Class Applying For: ${rec.classApplying}`,
      `Phone: ${rec.phone}`,
      rec.email ? `Email: ${rec.email}` : null,
      rec.message ? `Message: ${rec.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanStudent = studentName.trim();
    const cleanParent = parentName.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    const cleanEmail = email.trim();

    if (!cleanStudent || !cleanParent) {
      setErrorMsg('Please enter both the student name and parent or guardian name.');
      return;
    }

    if (cleanPhone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number so the school can reach you.');
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }

    const record: EnquiryRecord = {
      refId: `UPS-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`,
      studentName: cleanStudent,
      parentName: cleanParent,
      classApplying,
      phone: phone.trim(),
      email: cleanEmail,
      interest,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage failures
    }

    setSavedHistory(record);
    setSubmittedRecord(record);
    setStudentName('');
    setParentName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  const getWhatsAppHref = (rec: EnquiryRecord) =>
    `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
      buildSummaryText(rec)
    )}`;

  const getMailtoHref = (rec: EnquiryRecord) =>
    `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
      `Admission Enquiry (${rec.classApplying}) — ${rec.studentName}`
    )}&body=${encodeURIComponent(buildSummaryText(rec))}`;

  return (
    <section
      id="admissions"
      className="bg-white py-20 sm:py-24 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Admission Guide */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#14458C] mb-3">
              Admissions Open
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Begin your child’s learning journey with us.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              We welcome admission enquiries for Play Group, Nursery, LKG, UKG,
              and Classes 1 to 5. Our admissions process is warm, simple, and
              parent-friendly.
            </p>

            <ol className="mt-9 space-y-6 border-t border-slate-200 pt-8">
              {ADMISSION_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-4">
                  <span className="font-display text-sm font-bold text-[#1B7A4A] tabular-nums pt-0.5 shrink-0">
                    {item.step}.
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-9 pt-6 border-t border-slate-200 text-sm text-slate-600 space-y-1.5">
              <p className="font-semibold text-slate-900">Documents kept handy:</p>
              <p>Birth Certificate · 2 Passport Photographs · Previous Report Card (Classes 1–5)</p>
            </div>
          </div>

          {/* Right Column: Validated Admission Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F5F8FB] border border-slate-200 p-6 sm:p-9">
              {submittedRecord ? (
                <div className="py-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#EDF6F1] text-[#1B7A4A] border border-[#1B7A4A]/20">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                    Enquiry saved for {submittedRecord.studentName}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Thank you, {submittedRecord.parentName}. Your enquiry for{' '}
                    <span className="font-semibold text-slate-900">
                      {submittedRecord.classApplying}
                    </span>{' '}
                    is ready (Reference:{' '}
                    <span className="font-semibold tabular-nums text-[#14458C]">
                      {submittedRecord.refId}
                    </span>
                    ). Send it directly to the school office using Email or
                    WhatsApp below.
                  </p>

                  <dl className="mt-6 rounded-xl bg-white border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Enquiry Type</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {submittedRecord.interest}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Phone Number</dt>
                      <dd className="font-medium text-slate-900 mt-0.5 tabular-nums">
                        {submittedRecord.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Class</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {submittedRecord.classApplying}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Date</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">
                        {submittedRecord.submittedAt}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={getMailtoHref(submittedRecord)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#14458C] hover:bg-[#0E346B] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Email School Office</span>
                    </a>
                    <a
                      href={getWhatsAppHref(submittedRecord)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B7A4A] hover:bg-[#145F39] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Share on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>New Enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-200">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-slate-900">
                        Admission Enquiry Form
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Fill in the details below to schedule a campus visit or request fee information.
                      </p>
                    </div>
                  </div>

                  {savedHistory && (
                    <div className="mt-5 px-4 py-3 rounded-lg bg-[#EDF3FA] text-xs text-[#14458C] flex flex-wrap items-center justify-between gap-2">
                      <span>
                        Recent enquiry saved: {savedHistory.studentName} ({savedHistory.classApplying}) · {savedHistory.refId}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSubmittedRecord(savedHistory)}
                        className="font-semibold underline cursor-pointer whitespace-nowrap shrink-0"
                      >
                        View Summary
                      </button>
                    </div>
                  )}

                  {errorMsg && (
                    <div
                      role="alert"
                      className="mt-5 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Student Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g., Aarav Kumar"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#14458C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="parent-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Parent / Guardian Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="parent-name"
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="e.g., Rajesh Kumar"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#14458C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="class-applying"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Class Applying For <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="class-applying"
                        value={classApplying}
                        onChange={(e) => setClassApplying(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-[#14458C] focus:outline-none"
                      >
                        {CLASS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="parent-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="parent-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#14458C] focus:outline-none tabular-nums"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="parent-email"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="parent-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="parent@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#14458C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-type"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="enquiry-type"
                        value={interest}
                        onChange={(e) =>
                          setInterest(e.target.value as EnquiryRecord['interest'])
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-[#14458C] focus:outline-none"
                      >
                        <option value="Admission">New Admission</option>
                        <option value="Phone Callback">Request Phone Callback</option>
                        <option value="Hostel & Transport">Hostel & Transport Details</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Questions or Preferred Visit Time (Optional)
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about fee structure, transport route, hostel care, or a preferred morning visit time."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-[#14458C] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#14458C] hover:bg-[#0E346B] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Submit Admission Enquiry
                    </button>
                    <p className="text-xs text-slate-500">
                      After submitting, you can also send directly by email or WhatsApp.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
