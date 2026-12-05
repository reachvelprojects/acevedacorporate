import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Stethoscope,
  Laptop,
  PackageCheck,
  Compass,
  Megaphone,
  GraduationCap,
  TrendingUp,
  Building2,
  ShieldCheck,
  Sparkles,
  Phone,
  Mail,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';
import { submitLeadEmail, buildMailtoHref } from '../utils/leadSubmission';
import {
  sanitizeNameInput,
  sanitizePhoneInput,
  sanitizeEmailInput,
  validateName,
  validatePhone,
  validateEmail,
} from '../utils/formValidation';

interface FranchisePageProps {
  onGoAbout: () => void;
  onBookConsult: () => void;
}

const SUPPORT_PILLARS = [
  {
    num: '01',
    title: 'Doctors & Vaidyas',
    desc: 'Vetted BAMS & BSMS physicians and certified Panchakarma therapists sourced and trained for your center.',
    Icon: Stethoscope,
  },
  {
    num: '02',
    title: 'Aceveda ERP Software',
    desc: 'Proprietary clinic management, digital Prakriti prescriptions, tele-consults, and inventory control.',
    Icon: Laptop,
  },
  {
    num: '03',
    title: 'GMP Medicines Supply',
    desc: 'Direct supply of 108+ classical & proprietary GMP-certified Ayurvedic formulations with healthy margins.',
    Icon: PackageCheck,
  },
  {
    num: '04',
    title: 'Interior Planning',
    desc: 'Turnkey architectural layouts and standardized serene materials designed for calm clinical trust.',
    Icon: Compass,
  },
  {
    num: '05',
    title: 'Marketing Support',
    desc: 'Centralized performance lead generation, hyperlocal launches, and high-intent patient booking funnels.',
    Icon: Megaphone,
  },
  {
    num: '06',
    title: 'Training Programs',
    desc: 'Structured SOP onboarding and continuous clinical education for front-desk, therapy, and medical staff.',
    Icon: GraduationCap,
  },
];

const RECOGNITIONS = [
  'Ministry of AYUSH Aligned',
  'ISO 22716 GMP Facility',
  'FSSAI Compliant Formulations',
  'AYUSH Quality Seal',
  '#StartupIndia Ecosystem',
  'Make in India Wellness',
];

export const FranchisePage: React.FC<FranchisePageProps> = ({
  onGoAbout,
  onBookConsult,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [model, setModel] = useState('Aceveda Cure™ — Panchakarma Mini Clinic');
  const [budget, setBudget] = useState('₹50L – ₹80L');
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const franchisePayload = {
    kind: 'franchise' as const,
    name: `${firstName} ${lastName}`.trim(),
    phone,
    email,
    city,
    model,
    budget,
    website: honeypot,
  };

  const clearFieldError = (field: string) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateSingleField = (field: 'firstName' | 'lastName' | 'email' | 'phone') => {
    let err: string | null = null;
    if (field === 'firstName') err = validateName(firstName, 'First name');
    if (field === 'lastName') err = validateName(lastName, 'Last name');
    if (field === 'email') err = validateEmail(email, true);
    if (field === 'phone') err = validatePhone(phone);

    setFieldErrors((prev) => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
    return !err;
  };

  const scrollToForm = (presetModel?: string) => {
    if (presetModel) {
      setModel(presetModel);
      setSubmitted(false);
      setSubmitError(null);
    }
    const el = document.getElementById('req-franchise');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || honeypot.trim()) return;

    const okFirst = validateSingleField('firstName');
    const okLast = validateSingleField('lastName');
    const okEmail = validateSingleField('email');
    const okPhone = validateSingleField('phone');
    if (!okFirst || !okLast || !okEmail || !okPhone) return;

    setSubmitting(true);
    setSubmitError(null);
    const result = await submitLeadEmail(franchisePayload);
    setSubmitting(false);
    if (result.ok) {
      setSubmitted(true);
    } else {
      setSubmitError(result.error || 'Could not submit inquiry right now.');
    }
  };

  return (
    <div className="bg-white text-[#261214]">
      {/* 1. Franchise Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#fdf8f5] via-white to-[#faf3e8] pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 px-4 sm:px-6 lg:px-10 border-b border-[#7a1f1f]/10">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal immediate delay={40}>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f9eaea] text-[#7a1f1f] text-[12px] font-bold uppercase tracking-[0.12em] mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>EBG Group × Dr. Shreevarma&apos;s Aceveda</span>
                </span>
              </Reveal>

              <Reveal immediate delay={100}>
                <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.1] text-[#261214]">
                  Build India&apos;s Premier{' '}
                  <span className="text-[#7a1f1f]">Ayurvedic Wellness</span> Franchise
                </h1>
              </Reveal>

              <Reveal immediate delay={160}>
                <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.65] text-[#5c494b] max-w-[540px]">
                  Be a part of Aceveda&apos;s mission to scale authentic, clinical-grade Ayurveda
                  across India—combining 25+ years of Dr. Shreevarma&apos;s medical legacy with
                  standardized unit economics under the EBG Group.
                </p>
              </Reveal>

              <Reveal immediate delay={220}>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToForm()}
                    className="inline-flex items-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-semibold text-[14.5px] sm:text-[15px] px-6 py-3.5 rounded-full transition-all shadow-md cursor-pointer"
                  >
                    <span>Request Franchise</span>
                    <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                  </button>
                  <button
                    type="button"
                    onClick={onGoAbout}
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#fdf8f5] text-[#261214] font-semibold text-[14.5px] px-5 py-3.5 rounded-full hairline-card transition-colors cursor-pointer"
                  >
                    <span>Explore Clinical Legacy</span>
                  </button>
                </div>
              </Reveal>

              {/* 3 Key ROI Highlights (Prevekta Style) */}
              <Reveal immediate delay={280}>
                <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">
                  {[
                    { val: '15 Mo', label: 'Target ROI Timeline' },
                    { val: '50+', label: 'Clinics Expansion Roadmap' },
                    { val: '6L+', label: 'Lives Healed Since 1999' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[18px] bg-white p-3.5 sm:p-4 hairline-card border border-[#7a1f1f]/8"
                    >
                      <p className="text-[22px] sm:text-[28px] font-extrabold tracking-[-0.03em] text-[#7a1f1f]">
                        {item.val}
                      </p>
                      <p className="text-[11.5px] sm:text-[12.5px] font-medium text-[#5c494b] mt-0.5 leading-snug">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Right Editorial Flagship Visual */}
            <div className="lg:col-span-6 relative">
              <Reveal immediate variant="scale" delay={140}>
                <div className="absolute -inset-6 hero-radial-glow pointer-events-none" />
                <div className="relative rounded-[28px] overflow-hidden hairline-card bg-white p-2 shadow-xl">
                  <img
                    src="/assets/aceveda-lounge.jpg"
                    alt="Flagship Dr. Shreevarma's Aceveda Modern Ayurvedic Clinic Interior"
                    className="w-full aspect-[4/3] object-cover rounded-[20px]"
                  />
                  <div className="absolute bottom-5 left-5 right-5 rounded-[18px] bg-[#2a0c0e]/85 backdrop-blur-md p-4 text-white flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2c679]">
                        ₹12 Trillion Wellness Market by 2028
                      </p>
                      <p className="text-[14px] font-semibold mt-0.5">
                        Turnkey Care™, Cure™ &amp; Nest™ Formats
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToForm()}
                      className="inline-flex items-center gap-1.5 bg-[#f2c679] text-[#261214] text-[12.5px] font-bold px-4 py-2 rounded-full cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. #req-franchise Interactive Application Section */}
      <section id="req-franchise" className="py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-white scroll-mt-20">
        <div className="max-w-[1220px] mx-auto">
          <Reveal>
            <div className="rounded-[30px] bg-[#2a0c0e] text-white p-6 sm:p-10 lg:p-12 shadow-[0_28px_60px_-24px_rgba(42,12,14,0.48)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Context */}
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f2c679]/18 text-[#f2c679] text-[12px] font-bold uppercase tracking-wider mb-4">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Franchise Application
                  </span>
                  <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.14]">
                    Start Your Journey with Aceveda
                  </h2>
                  <p className="mt-3 text-[15px] text-white/82 leading-relaxed">
                    Fill out the form to receive our unit economics dossier, territory availability,
                    and schedule a founder briefing with our EBG Group expansion team.
                  </p>

                  <ul className="mt-6 space-y-3 text-[14px] text-white/90">
                    {[
                      'Comprehensive clinic setup & P&L projections',
                      'Complete doctor, therapist & GMP pharmacy supply chain',
                      'Aceveda ERP & centralized digital patient acquisition',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#f2c679] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 pt-6 border-t border-white/15 flex items-center gap-3 text-[13.5px] text-white/85">
                    <Phone className="w-4 h-4 text-[#f2c679] shrink-0" />
                    <span>
                      Partner Desk: <strong className="text-white">{SITE_CONFIG.contact.helplinePrimary}</strong>
                    </span>
                  </div>
                </div>

                {/* Right Application Form */}
                <div className="lg:col-span-7">
                  {submitted ? (
                    <div className="rounded-[24px] bg-white text-[#261214] p-8 text-center">
                      <div className="w-14 h-14 rounded-full bg-[#f9eaea] flex items-center justify-center mx-auto mb-4">
                        <Building2 className="w-7 h-7 text-[#7a1f1f]" />
                      </div>
                      <h3 className="text-[24px] font-bold">Franchise Request Submitted</h3>
                      <p className="mt-2.5 text-[14.5px] text-[#5c494b] max-w-[440px] mx-auto leading-relaxed">
                        Thank you, <span className="font-semibold text-[#261214]">{firstName} {lastName}</span>.
                        Your inquiry regarding <span className="font-semibold text-[#7a1f1f]">{model}</span> ({budget}) has
                        been emailed to <span className="font-semibold text-[#261214]">{SITE_CONFIG.contact.email}</span>,
                        and our advisory team will contact you at{' '}
                        <span className="font-semibold text-[#261214]">{phone}</span>.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3 justify-center">
                        <a
                          href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                            `Hello Aceveda Franchise Team, I am ${firstName} ${lastName} from ${city || 'India'} interested in ${model} (Budget: ${budget}).`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-[#7a1f1f] text-white font-semibold text-[14px] px-6 py-3 rounded-full"
                        >
                          <span>Priority Connect on WhatsApp</span>
                          <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="bg-[#fdf8f5] text-[#261214] font-semibold text-[14px] px-5 py-3 rounded-full border border-[#7a1f1f]/12 cursor-pointer"
                        >
                          Edit Details
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      className="rounded-[24px] bg-white text-[#261214] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      {/* Invisible anti-bot honeypot field */}
                      <input
                        type="text"
                        name="website"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="hidden"
                      />
                      <div>
                        <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5c494b] mb-1.5">
                          First Name *
                        </label>
                        <input
                          type="text"
                          required
                          autoComplete="given-name"
                          value={firstName}
                          onChange={(e) => {
                            setFirstName(sanitizeNameInput(e.target.value));
                            clearFieldError('firstName');
                          }}
                          onBlur={() => validateSingleField('firstName')}
                          placeholder="First Name"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-[14px] focus:outline-none ${
                            fieldErrors.firstName
                              ? 'border-red-600 bg-red-50/40 focus:border-red-600'
                              : 'border-[#7a1f1f]/18 focus:border-[#7a1f1f]'
                          }`}
                        />
                        {fieldErrors.firstName && (
                          <p className="mt-1 text-[11.5px] font-medium text-red-600">
                            {fieldErrors.firstName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5c494b] mb-1.5">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          autoComplete="family-name"
                          value={lastName}
                          onChange={(e) => {
                            setLastName(sanitizeNameInput(e.target.value));
                            clearFieldError('lastName');
                          }}
                          onBlur={() => validateSingleField('lastName')}
                          placeholder="Last Name"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-[14px] focus:outline-none ${
                            fieldErrors.lastName
                              ? 'border-red-600 bg-red-50/40 focus:border-red-600'
                              : 'border-[#7a1f1f]/18 focus:border-[#7a1f1f]'
                          }`}
                        />
                        {fieldErrors.lastName && (
                          <p className="mt-1 text-[11.5px] font-medium text-red-600">
                            {fieldErrors.lastName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5c494b] mb-1.5">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          inputMode="email"
                          autoComplete="email"
                          maxLength={120}
                          value={email}
                          onChange={(e) => {
                            setEmail(sanitizeEmailInput(e.target.value));
                            clearFieldError('email');
                          }}
                          onBlur={() => validateSingleField('email')}
                          placeholder="you@company.com"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-[14px] focus:outline-none ${
                            fieldErrors.email
                              ? 'border-red-600 bg-red-50/40 focus:border-red-600'
                              : 'border-[#7a1f1f]/18 focus:border-[#7a1f1f]'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-[11.5px] font-medium text-red-600">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5c494b] mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          inputMode="tel"
                          autoComplete="tel"
                          maxLength={16}
                          value={phone}
                          onChange={(e) => {
                            setPhone(sanitizePhoneInput(e.target.value));
                            clearFieldError('phone');
                          }}
                          onBlur={() => validateSingleField('phone')}
                          placeholder="98XXXXXXXX or +9198XXXXXXXX"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-[14px] focus:outline-none ${
                            fieldErrors.phone
                              ? 'border-red-600 bg-red-50/40 focus:border-red-600'
                              : 'border-[#7a1f1f]/18 focus:border-[#7a1f1f]'
                          }`}
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1 text-[11.5px] font-medium text-red-600">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5c494b] mb-1.5">
                          Preferred Franchise Model
                        </label>
                        <select
                          value={model}
                          onChange={(e) => setModel(e.target.value)}
                          className="w-full rounded-xl border border-[#7a1f1f]/18 px-3.5 py-2.5 text-[14px] bg-white focus:outline-none focus:border-[#7a1f1f]"
                        >
                          <option>Aceveda Cure™ — Panchakarma Mini Clinic</option>
                          <option>Aceveda Care™ — Consultation Hub</option>
                          <option>Aceveda Nest™ — Integrated Wellness Hospital</option>
                          <option>Multi-City Regional Master Partner</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5c494b] mb-1.5">
                          Investment Budget
                        </label>
                        <select
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full rounded-xl border border-[#7a1f1f]/18 px-3.5 py-2.5 text-[14px] bg-white focus:outline-none focus:border-[#7a1f1f]"
                        >
                          <option>₹35L – ₹50L</option>
                          <option>₹50L – ₹80L</option>
                          <option>₹80L – ₹1Cr</option>
                          <option>₹1Cr+</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11.5px] font-bold uppercase tracking-wider text-[#5c494b] mb-1.5">
                          Target City / Location
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(sanitizeNameInput(e.target.value))}
                          placeholder="e.g. Hyderabad, Bengaluru, Pune, Chennai..."
                          className="w-full rounded-xl border border-[#7a1f1f]/18 px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#7a1f1f]"
                        />
                      </div>

                      {submitError && (
                        <div className="sm:col-span-2 rounded-xl bg-[#f9eaea] border border-[#7a1f1f]/20 px-4 py-3 text-[13px] text-[#7a1f1f] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span>{submitError}</span>
                          <a
                            href={buildMailtoHref(franchisePayload)}
                            className="inline-flex items-center gap-1.5 font-bold underline shrink-0"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            Send via Email App
                          </a>
                        </div>
                      )}

                      <div className="sm:col-span-2 pt-2">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full inline-flex items-center justify-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] disabled:opacity-65 text-white font-bold text-[15px] py-3.5 px-6 rounded-full transition-colors cursor-pointer"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin text-[#f2c679]" />
                              <span>Sending to {SITE_CONFIG.contact.email}...</span>
                            </>
                          ) : (
                            <>
                              <span>Submit Franchise Inquiry</span>
                              <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Three Clinic Formats (Care™, Cure™, Nest™) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#fdf8f5]">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="text-center max-w-[700px] mx-auto mb-10">
              <span className="inline-block text-[13px] font-bold uppercase tracking-[0.12em] text-[#7a1f1f] mb-2">
                Franchise Models
              </span>
              <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.14] text-[#261214]">
                Scalable Formats Built for{' '}
                <span className="text-[#5c494b] font-semibold">Modern Ayurveda</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                id: 'care',
                badge: 'Consultation Hub',
                title: 'Aceveda Care™',
                modelOption: 'Aceveda Care™ — Consultation Hub',
                img: '/assets/aceveda-care-room.jpg',
                desc: 'Asset-light consultation & diagnostic centers guiding holistic journeys with specialist Ayush physicians and in-house herbal pharmacy.',
                stat: 'Low CapEx • Rapid Launch',
                featured: false,
              },
              {
                id: 'cure',
                badge: 'Most Popular Format',
                title: 'Aceveda Cure™',
                modelOption: 'Aceveda Cure™ — Panchakarma Mini Clinic',
                img: '/assets/aceveda-cure-room.jpg',
                desc: 'Modern mini-clinics combining certified doctors, hygienic Panchakarma therapy suites, and high-margin GMP formulations.',
                stat: '50+ Clinics Target • High Repeat Care',
                featured: true,
              },
              {
                id: 'nest',
                badge: 'Flagship Hospital',
                title: 'Aceveda Nest™',
                modelOption: 'Aceveda Nest™ — Integrated Wellness Hospital',
                img: '/assets/nest-sanctuary.jpg',
                desc: 'Comprehensive multi-specialty Ayurvedic healing sanctuaries equipped for residential detox, rehabilitation, and chronic reversal.',
                stat: '19+ Chronic Specialties',
                featured: false,
              },
            ].map((tier, idx) => (
              <Reveal key={tier.id} delay={idx * 90} className="h-full">
                <div
                  className={`h-full rounded-[24px] bg-white p-5 sm:p-6 flex flex-col justify-between transition-all ${
                    tier.featured
                      ? 'ring-2 ring-[#7a1f1f] shadow-[0_22px_50px_-20px_rgba(122,31,31,0.24)]'
                      : 'hairline-card'
                  }`}
                >
                  <div>
                    <div className="relative rounded-[18px] overflow-hidden mb-5">
                      <img
                        src={tier.img}
                        alt={tier.title}
                        className="w-full aspect-[4/3] object-cover"
                      />
                      <span
                        className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide ${
                          tier.featured
                            ? 'bg-[#7a1f1f] text-white'
                            : 'bg-[#2a0c0e]/82 backdrop-blur-md text-white'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    </div>

                    <h3 className="text-[24px] font-semibold text-[#261214] tracking-[-0.02em]">
                      Aceveda{' '}
                      <span className="text-[#7a1f1f]">
                        {tier.title.replace('Aceveda ', '')}
                      </span>
                    </h3>
                    <p className="mt-2 text-[14px] text-[#5c494b] leading-relaxed">{tier.desc}</p>
                    <p className="mt-4 text-[12.5px] font-bold text-[#7a1f1f] bg-[#fdf8f5] px-3 py-1.5 rounded-full inline-block">
                      {tier.stat}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToForm(tier.modelOption)}
                    className={`mt-6 w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                      tier.featured
                        ? 'bg-[#7a1f1f] hover:bg-[#5e1616] text-white'
                        : 'bg-[#f9eaea] hover:bg-[#7a1f1f] text-[#7a1f1f] hover:text-white'
                    }`}
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Vision Split + Recognized Excellence Strip */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-[1260px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal variant="scale">
                <div className="rounded-[24px] overflow-hidden hairline-card bg-[#fdf8f5] p-2">
                  <img
                    src="/assets/care-consultation.jpg"
                    alt="Aceveda modern clinical consultation suite"
                    className="w-full aspect-[4/3] object-cover rounded-[18px]"
                  />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal variant="left">
                <span className="inline-block text-[13px] font-bold uppercase tracking-[0.12em] text-[#7a1f1f] mb-2">
                  Our Vision
                </span>
                <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[#261214]">
                  Setting the Gold Standard for{' '}
                  <span className="text-[#7a1f1f]">Integrative Ayurveda</span>
                </h2>
                <p className="mt-4 text-[15.5px] text-[#5c494b] leading-[1.68]">
                  Backed by Dr. Shreevarma&apos;s 25+ years of clinical heritage and the EBG Group&apos;s
                  operational excellence, our vision is to establish trusted neighborhood wellness
                  centers delivering authentic, measurable, and accessible Ayurvedic care across
                  India.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToForm()}
                    className="inline-flex items-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-semibold text-[14px] px-5 py-3 rounded-full cursor-pointer"
                  >
                    <span>Partner With Aceveda</span>
                    <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                  </button>
                  <button
                    type="button"
                    onClick={onBookConsult}
                    className="inline-flex items-center gap-2 bg-[#fdf8f5] hover:bg-[#f9eaea] text-[#261214] font-semibold text-[14px] px-5 py-3 rounded-full border border-[#7a1f1f]/12 cursor-pointer"
                  >
                    <span>Experience a Consultation</span>
                  </button>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Recognition & Quality Standards Strip */}
          <Reveal delay={80}>
            <div className="mt-12 rounded-[22px] bg-[#fdf8f5] border border-[#7a1f1f]/10 p-6">
              <p className="text-center text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#7a1f1f] mb-5">
                Recognized for Excellence &amp; Quality Standards
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {RECOGNITIONS.map((label) => (
                  <div
                    key={label}
                    className="rounded-xl bg-white px-3 py-3.5 hairline-card flex items-center justify-center gap-2 text-center"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#7a1f1f] shrink-0" />
                    <span className="text-[12px] font-semibold text-[#261214] leading-tight">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. What We Provide — 6 Numbered Turnkey Support Pillars */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#faf3e8]">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="text-center max-w-[680px] mx-auto mb-10">
              <span className="inline-block text-[13px] font-bold uppercase tracking-[0.12em] text-[#7a1f1f] mb-2">
                Turnkey Partner Support
              </span>
              <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.14] text-[#261214]">
                What We Provide
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUPPORT_PILLARS.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <Reveal key={item.num} delay={idx * 70} className="h-full">
                  <div className="h-full rounded-[22px] bg-white p-6 hairline-card flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="text-[28px] font-extrabold tracking-tight text-[#7a1f1f]/25">
                          {item.num}
                        </span>
                        <div className="w-11 h-11 rounded-full bg-[#f9eaea] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[#7a1f1f]" />
                        </div>
                      </div>
                      <h3 className="text-[19px] font-bold text-[#261214]">{item.title}</h3>
                      <p className="mt-2 text-[14px] text-[#5c494b] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Bottom Franchise CTA Banner */}
      <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-10 bg-white">
        <Reveal variant="scale">
          <div className="max-w-[1260px] mx-auto rounded-[24px] sm:rounded-[28px] aceveda-prefooter-grad px-6 py-8 sm:p-12 shadow-[0_24px_50px_-24px_rgba(122,31,31,0.55)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-center lg:text-left">
            <div className="max-w-[660px] mx-auto lg:mx-0">
              <h2 className="text-[24px] sm:text-[36px] font-semibold tracking-[-0.025em] leading-[1.18] text-white">
                Launch an authentic Ayurvedic wellness franchise with Aceveda &amp; EBG Group.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="w-full sm:w-auto self-center lg:self-auto shrink-0 inline-flex items-center justify-center gap-2 bg-[#f2c679] hover:bg-[#e6b35e] text-[#261214] font-bold text-[14.5px] sm:text-[15px] px-7 py-3.5 sm:py-4 rounded-full shadow-md transition-colors cursor-pointer"
            >
              <span>Request Franchise</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
