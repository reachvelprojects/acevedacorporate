import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  Stethoscope,
  Building2,
  ShoppingBag,
  Phone,
  MapPin,
  Mail,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG, TreatmentProgram } from '../config/site';
import { submitLeadEmail, buildMailtoHref } from '../utils/leadSubmission';
import {
  sanitizeNameInput,
  sanitizePhoneInput,
  sanitizeEmailInput,
  validateName,
  validatePhone,
  validateEmail,
} from '../utils/formValidation';

export type ModalMode = 'consult' | 'investor' | 'shop' | 'treatment' | 'doctors' | null;

interface LeadModalProps {
  mode: ModalMode;
  presetContext?: string;
  selectedTreatment?: TreatmentProgram | null;
  onClose: () => void;
  onSwitchToConsult: (preset?: string) => void;
}

export const LeadModal: React.FC<LeadModalProps> = ({
  mode,
  presetContext,
  selectedTreatment,
  onClose,
  onSwitchToConsult,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Chennai');
  const [detail, setDetail] = useState('');
  const [consultType, setConsultType] = useState<'Online Video Consult' | 'In-Clinic Visit'>(
    'Online Video Consult'
  );
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setSubmitting(false);
    setSubmitError(null);
    setFieldErrors({});
    setHoneypot('');
    if (presetContext) {
      setDetail(presetContext);
    } else if (mode === 'investor') {
      setDetail('Strategic Equity Investor');
    } else {
      setDetail('');
    }
  }, [mode, presetContext]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (mode) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  if (!mode) return null;

  const leadPayload = {
    kind: mode === 'investor' ? ('investor' as const) : ('consult' as const),
    name,
    phone,
    email,
    city,
    consultType: mode === 'consult' ? consultType : undefined,
    detail,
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

  const validateSingleField = (field: 'name' | 'phone' | 'email') => {
    let err: string | null = null;
    if (field === 'name') err = validateName(name, 'Full name');
    if (field === 'phone') err = validatePhone(phone);
    if (field === 'email') err = validateEmail(email, true);

    setFieldErrors((prev) => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
    return !err;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || honeypot.trim()) return;

    const okName = validateSingleField('name');
    const okPhone = validateSingleField('phone');
    const okEmail = validateSingleField('email');
    if (!okName || !okPhone || !okEmail) return;

    setSubmitting(true);
    setSubmitError(null);
    const result = await submitLeadEmail(leadPayload);
    setSubmitting(false);
    if (result.ok) {
      setSubmitted(true);
    } else {
      setSubmitError(result.error || 'Could not submit inquiry right now.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#261214]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${
          mode === 'doctors' ? 'max-w-[780px]' : 'max-w-[540px]'
        } rounded-[28px] bg-white p-6 sm:p-8 shadow-2xl border border-[#7a1f1f]/12 max-h-[92vh] overflow-y-auto`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#fdf8f5] hover:bg-[#f9eaea] flex items-center justify-center text-[#7a1f1f] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* TREATMENT QUICK-VIEW MODAL */}
        {mode === 'treatment' && selectedTreatment && (
          <div>
            <div className="rounded-[18px] overflow-hidden mb-5 aspect-[16/9]">
              <img
                src={selectedTreatment.image}
                alt={selectedTreatment.title}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#7a1f1f]">
              {selectedTreatment.eyebrow}
            </span>
            <h3 className="text-[26px] font-bold text-[#261214] mt-1 tracking-[-0.02em]">
              {selectedTreatment.title}
            </h3>
            <p className="mt-2 text-[14.5px] text-[#5c494b] leading-relaxed">
              {selectedTreatment.summary}
            </p>

            <div className="mt-5 rounded-[18px] bg-[#fdf8f5] p-4 border border-[#7a1f1f]/10">
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#7a1f1f] mb-2.5">
                Key Conditions Treated
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedTreatment.conditions.map((cond) => (
                  <span
                    key={cond}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold bg-white px-3 py-1.5 rounded-full hairline-card text-[#261214]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7a1f1f]" />
                    {cond}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSwitchToConsult(selectedTreatment.title)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-bold text-[15px] py-3.5 px-6 rounded-full transition-colors cursor-pointer"
            >
              <span>Consult {selectedTreatment.title} Specialist</span>
              <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
            </button>
          </div>
        )}

        {/* SENIOR DOCTORS DIRECTORY MODAL */}
        {mode === 'doctors' && (
          <div>
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#7a1f1f]">
              100+ BAMS, BSMS &amp; Yoga Physicians
            </span>
            <h3 className="text-[26px] font-bold text-[#261214] mt-1 tracking-[-0.02em]">
              Senior Clinical Panel
            </h3>
            <p className="mt-1.5 text-[14px] text-[#5c494b]">
              Online video consults &amp; direct clinic appointments • {SITE_CONFIG.contact.hours}
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SITE_CONFIG.doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-[18px] bg-[#fdf8f5] border border-[#7a1f1f]/10 p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-[16px] font-bold text-[#261214]">{doc.name}</h4>
                        <p className="text-[12px] font-semibold text-[#7a1f1f]">{doc.credentials}</p>
                      </div>
                      <span className="text-[11px] font-bold bg-white px-2.5 py-0.5 rounded-full text-[#261214]">
                        {doc.experience}
                      </span>
                    </div>
                    <p className="mt-2 text-[12.5px] text-[#5c494b] leading-relaxed">{doc.focus}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#7a1f1f]/10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[12px] text-[#5c494b]">
                      <MapPin className="w-3.5 h-3.5 text-[#7a1f1f]" />
                      {doc.location}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSwitchToConsult(`Consultation with ${doc.name}`)}
                      className="text-[12px] font-bold bg-[#7a1f1f] text-white px-3 py-1 rounded-full hover:bg-[#5e1616] cursor-pointer"
                    >
                      Book →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SHOP REDIRECT PREVIEW MODE */}
        {mode === 'shop' && (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#f9eaea] flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6 text-[#7a1f1f]" />
            </div>
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#7a1f1f]">
              Aceveda E-Pharmacy Redirect
            </span>
            <h3 className="text-[26px] font-bold text-[#261214] mt-1 tracking-[-0.02em]">
              Official GMP Herbal Store
            </h3>
            <p className="mt-2.5 text-[14.5px] text-[#5c494b] leading-relaxed">
              Our dedicated e-commerce storefront featuring 108+ classical GMP Ayurvedic &amp; Siddha
              formulations (capsules, rasayanams, oils, and immunity combos) is being linked here.
            </p>

            <div className="mt-5 rounded-[18px] bg-[#fdf8f5] p-4 border border-[#7a1f1f]/10 space-y-2 text-[13.5px] text-[#261214]">
              <p className="font-semibold">Need prescribed medicines immediately?</p>
              <p className="text-[#5c494b]">
                Book a doctor consultation or reach our pharmacy desk directly on{' '}
                <span className="font-semibold text-[#261214]">
                  {SITE_CONFIG.contact.helplinePrimary}
                </span>
                .
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onSwitchToConsult('Herbal Formulation Guidance')}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-bold text-[14px] py-3.5 px-5 rounded-full transition-colors cursor-pointer"
              >
                <span>Consult Doctor First</span>
                <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
              </button>
              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=Hello%20Aceveda%2C%20I%20would%20like%20to%20order%20herbal%20formulations.`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#261214] text-white font-semibold text-[14px] py-3.5 px-5 rounded-full hover:bg-[#3d1f22] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#f2c679]" />
                <span>WhatsApp Pharmacy</span>
              </a>
            </div>
          </div>
        )}

        {/* CONSULTATION OR INVESTOR FORM */}
        {(mode === 'consult' || mode === 'investor') && (
          <>
            {submitted ? (
              <div className="py-6 text-center">
                <div className="w-14 h-14 rounded-full bg-[#f9eaea] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7 text-[#7a1f1f]" />
                </div>
                <h3 className="text-[24px] font-bold text-[#261214]">
                  {mode === 'investor' ? 'Investor Inquiry Confirmed' : 'Consultation Request Received'}
                </h3>
                <p className="mt-2.5 text-[14.5px] text-[#5c494b] leading-relaxed">
                  Thank you, <span className="font-semibold text-[#261214]">{name}</span>. Your request
                  has been emailed to <span className="font-semibold text-[#261214]">{SITE_CONFIG.contact.email}</span>,
                  and our {mode === 'investor' ? 'leadership & partnerships desk' : 'clinical care team'}{' '}
                  will contact you shortly at{' '}
                  <span className="font-semibold text-[#261214]">{phone}</span>.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                      mode === 'investor'
                        ? `Hello Aceveda Leadership, I am ${name} interested in ${detail || 'Investment/Partnership'} (${city}).`
                        : `Hello Aceveda Care Desk, I am ${name} requesting a ${consultType} regarding ${detail || 'Ayurveda consultation'}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#7a1f1f] text-white font-bold text-[14px] px-6 py-3 rounded-full"
                  >
                    <span>Priority Connect on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center bg-[#fdf8f5] text-[#261214] font-semibold text-[14px] px-6 py-3 rounded-full border border-[#7a1f1f]/12 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fdf8f5] text-[#7a1f1f] text-[12px] font-bold uppercase tracking-wider mb-3 border border-[#7a1f1f]/10">
                  {mode === 'investor' ? (
                    <>
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Investor &amp; Franchise Briefing</span>
                    </>
                  ) : (
                    <>
                      <Stethoscope className="w-3.5 h-3.5" />
                      <span>Doctor Consultation</span>
                    </>
                  )}
                </div>

                <h3 className="text-[26px] font-bold text-[#261214] tracking-[-0.02em] leading-tight">
                  {mode === 'investor'
                    ? 'Partner with Aceveda’s Expansion'
                    : 'Schedule Your Ayush Consultation'}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#5c494b]">
                  {mode === 'investor'
                    ? 'Receive our clinic unit economics, GMP pharmacy margins & growth deck.'
                    : 'Connect with Dr. Shreevarma’s panel of 100+ BAMS & BSMS specialists.'}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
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
                  {mode === 'consult' && (
                    <div className="grid grid-cols-2 gap-2.5 p-1 rounded-full bg-[#fdf8f5] border border-[#7a1f1f]/10">
                      {(['Online Video Consult', 'In-Clinic Visit'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setConsultType(opt)}
                          className={`py-2 px-3 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                            consultType === opt
                              ? 'bg-[#7a1f1f] text-white shadow-xs'
                              : 'text-[#5c494b] hover:text-[#261214]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[12px] font-bold uppercase tracking-wider text-[#5c494b] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(sanitizeNameInput(e.target.value));
                          clearFieldError('name');
                        }}
                        onBlur={() => validateSingleField('name')}
                        placeholder="Your full name"
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-[14px] focus:outline-none ${
                          fieldErrors.name
                            ? 'border-red-600 bg-red-50/40 focus:border-red-600'
                            : 'border-[#7a1f1f]/18 focus:border-[#7a1f1f]'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-[11.5px] font-medium text-red-600">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[12px] font-bold uppercase tracking-wider text-[#5c494b] mb-1">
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[12px] font-bold uppercase tracking-wider text-[#5c494b] mb-1">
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
                        placeholder="you@example.com"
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
                      <label className="block text-[12px] font-bold uppercase tracking-wider text-[#5c494b] mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(sanitizeNameInput(e.target.value))}
                        placeholder="Chennai / Coimbatore / Bengaluru"
                        className="w-full rounded-xl border border-[#7a1f1f]/18 px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#7a1f1f]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold uppercase tracking-wider text-[#5c494b] mb-1">
                      {mode === 'investor' ? 'Partnership Model' : 'Health Concern / Preferred Doctor'}
                    </label>
                    <input
                      type="text"
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      placeholder={
                        mode === 'investor'
                          ? 'Equity Investment / Care™ Hub / Cure™ Clinic'
                          : 'e.g. Ortho & Joint, Stree Care, or Dr. Shreevarma'
                      }
                      className="w-full rounded-xl border border-[#7a1f1f]/18 px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#7a1f1f]"
                    />
                  </div>

                  {submitError && (
                    <div className="rounded-xl bg-[#f9eaea] border border-[#7a1f1f]/20 px-3.5 py-2.5 text-[12.5px] text-[#7a1f1f] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span>{submitError}</span>
                      <a
                        href={buildMailtoHref(leadPayload)}
                        className="inline-flex items-center gap-1.5 font-bold underline shrink-0"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send via Email App
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] disabled:opacity-65 text-white font-bold text-[15px] py-3.5 px-6 rounded-full transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#f2c679]" />
                        <span>Sending to {SITE_CONFIG.contact.email}...</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {mode === 'investor' ? 'Request Investor Dossier' : 'Confirm Consultation Request'}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
