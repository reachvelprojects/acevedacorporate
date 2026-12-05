import React from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

interface CareEcosystemSectionProps {
  onBookConsult: (preset?: string) => void;
  onInvestorInquiry: () => void;
  onShopClick: () => void;
}

const LotusIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M24 36c-6-5-9-11-9-18 3.5 2 6.5 5 9 9.5C26.5 23 29.5 20 33 18c0 7-3 13-9 18Z" />
    <path d="M24 36c-3.5-7-4-14 0-23 4 9 3.5 16 0 23Z" />
    <path d="M24 36c-9.5-1.5-15.5-7-17-14 4.5.5 8.5 2.5 11.5 6" />
    <path d="M24 36c9.5-1.5 15.5-7 17-14-4.5.5-8.5 2.5-11.5 6" />
    <path d="M12 39h24" />
  </svg>
);

const PureLeafHandIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M25 22c0-7.5 5.5-13 13-13 0 7.5-5.5 13-13 13Z" />
    <path d="M25 22c3.5-3.5 7.5-6.5 11-9" />
    <path d="M18 14v6M15 17h6" />
    <path d="M9 33l6-2.5c2-.8 4.2-.6 6 .5l4 2.3h8.5c1.5 0 2.5 1 2.5 2.2 0 1.4-1.2 2.5-2.8 2.5H20l-6.5-2.2L9 37" />
    <path d="M9 31v8" />
  </svg>
);

const MortarHerbIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 23h22c0 8-4.5 13-11 13s-11-5-11-13Z" />
    <path d="M16 36l-1.5 3h15L28 36" />
    <path d="M22 23l5.5-11.5a2 2 0 1 1 3.6 1.7L26.5 23" />
    <path d="M33 27c2-4 6.5-5 9-3-1 3.5-4.5 6-8.5 5.5" />
    <path d="M34 32c3-1.5 6.5-.5 8 2-2.5 2.5-6.5 2.5-9 .5" />
  </svg>
);

export const CareEcosystemSection: React.FC<CareEcosystemSectionProps> = ({
  onBookConsult,
  onInvestorInquiry,
  onShopClick,
}) => {
  const expertiseCards = [
    {
      question: 'Outdated Facilities?',
      titleLead: 'Modern Comfort. ',
      titleAccent: 'Traditional Care.',
      titleTail: '',
      desc: 'Our welcoming clinics bring together the warmth of traditional Ayurveda and the comfort of modern spaces, helping you feel at ease from the moment you arrive.',
      Icon: LotusIcon,
    },
    {
      question: 'Lack of Hygiene?',
      titleLead: 'Hygiene at ',
      titleAccent: 'Every Step',
      titleTail: '',
      desc: 'From consultation spaces to treatment rooms, cleanliness is central to our care. We prioritise a clean, comfortable environment so you can focus on your wellbeing.',
      Icon: PureLeafHandIcon,
    },
    {
      question: 'Limited Guidance?',
      titleLead: 'Ayurveda, ',
      titleAccent: 'Tailored to You',
      titleTail: '',
      desc: 'Your health, habits and lifestyle shape your care. Our physicians take time to understand your needs and offer personalised Ayurvedic guidance that fits your everyday life.',
      Icon: MortarHerbIcon,
    },
  ];

  return (
    <>
      {/* 3-Tier Clinical Ecosystem */}
      <section id="ecosystem" className="py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 bg-[#fdf8f5]">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="text-center max-w-[700px] mx-auto mb-9 sm:mb-10">
              <span className="inline-block text-[13px] font-bold uppercase tracking-[0.12em] text-[#7a1f1f] mb-2">
                Three-Tier Ecosystem
              </span>
              <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.03em] leading-[1.12] text-[#261214]">
                Rooted in Tradition,{' '}
                <span className="text-[#5c494b] font-semibold">Driven by Science</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.careTiers.map((tier, idx) => {
              const categoryByTier: Record<string, string> = {
                care: 'Consulting',
                cure: 'Treatments',
                nest: 'Advanced Care',
              };
              const suffixByTier: Record<string, string> = {
                care: 'Care™',
                cure: 'Cure™',
                nest: 'Nest™',
              };
              return (
                <Reveal key={tier.id} delay={idx * 100} className="h-full">
                  <div
                    onClick={() =>
                      tier.id === 'nest' ? onInvestorInquiry() : onBookConsult(tier.eyebrow)
                    }
                    className="h-full group cursor-pointer rounded-[24px] bg-white p-5 sm:p-6 hairline-card flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-20px_rgba(122,31,31,0.18)]"
                  >
                    <div>
                      <div className="rounded-[18px] overflow-hidden mb-5">
                        <img
                          src={tier.image}
                          alt={tier.eyebrow}
                          className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      <span className="text-[13px] font-medium text-[#7a1f1f]">
                        {categoryByTier[tier.id]}
                      </span>
                      <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#261214] tracking-[-0.025em] mt-1">
                        Aceveda <span className="text-[#7a1f1f]">{suffixByTier[tier.id]}</span>
                      </h3>
                    </div>

                    <div className="mt-3 flex items-end justify-between gap-4">
                      <p className="text-[13.5px] text-[#5c494b] leading-[1.6]">
                        {tier.description}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          tier.id === 'nest' ? onInvestorInquiry() : onBookConsult(tier.eyebrow);
                        }}
                        aria-label={`Explore ${tier.eyebrow}`}
                        className="w-11 h-11 shrink-0 rounded-full bg-[#f9eaea] group-hover:bg-[#7a1f1f] text-[#7a1f1f] group-hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Redefining Wellness with Ayurvedic Expertise (Prevekta Style + EBG Group + Aceveda Maroon/Gold) */}
      <section className="pt-12 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-12 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-10">
              <div className="lg:col-span-6">
                <span className="inline-block text-[13px] font-medium text-[#7a1f1f] mb-2">
                  Aceveda Ayurveda
                </span>
                <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-semibold tracking-[-0.028em] leading-[1.14] text-[#261214]">
                  Redefining Wellness with
                  <span className="block">Ayurvedic Expertise</span>
                </h2>
              </div>

              <div className="lg:col-span-6 lg:pt-2">
                <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#261214]">
                  Aceveda is a modern Ayurvedic wellness{' '}
                  <span className="italic font-medium text-[#7a1f1f]">brand under the EBG Group,</span>{' '}
                  uniting Dr. Shreevarma&apos;s 25+ years of clinical legacy to{' '}
                  <span className="italic font-medium text-[#7a1f1f]">transform the perception</span>{' '}
                  and practice of Ayurveda{' '}
                  <span className="italic font-medium text-[#7a1f1f]">
                    through a Care, Cure, and Nest model,
                  </span>{' '}
                  establishing itself as a premier Ayurvedic wellness ecosystem.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 3 Nested Gradient-Framed Ayurvedic Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {expertiseCards.map((card, idx) => {
              const CardIcon = card.Icon;
              return (
                <Reveal key={card.question} delay={idx * 90} className="h-full">
                  <div
                    className="h-full rounded-[22px] p-2.5 pt-0 flex flex-col shadow-[0_12px_32px_-16px_rgba(122,31,31,0.22)]"
                    style={{
                      background:
                        'linear-gradient(180deg, #f6e0b8 0%, #efd2ca 48%, #dfa9a6 100%)',
                    }}
                  >
                    {/* Top Prompt Strip Inside Gradient Shell */}
                    <div className="py-3 text-center">
                      <span className="text-[12.5px] font-medium text-[#3a191a]">
                        {card.question}
                      </span>
                    </div>

                    {/* Inner Crisp White Card */}
                    <div className="flex-1 rounded-[16px] bg-white px-6 py-8 sm:px-7 sm:py-9 text-center flex flex-col items-center justify-center shadow-xs">
                      <div className="mb-5">
                        <CardIcon />
                      </div>

                      <span className="text-[12px] font-medium text-[#5c494b]">We offer</span>

                      <h3 className="mt-1.5 text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] leading-[1.3] text-[#261214] max-w-[260px]">
                        {card.titleLead}
                        <span className="text-[#7a1f1f]">{card.titleAccent}</span>
                        {card.titleTail}
                      </h3>

                      <p className="mt-3 text-[13px] leading-[1.6] text-[#5c494b] max-w-[300px]">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Mid-Page Shop Redirect CTA Banner */}
          <Reveal variant="scale" delay={80}>
            <div className="mt-10 rounded-[28px] aceveda-shop-banner p-6 sm:p-10 lg:p-11 overflow-hidden hairline-card">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#7a1f1f] text-[12px] font-bold uppercase tracking-wider mb-3">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    108+ GMP Formulations
                  </span>
                  <h3 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] leading-[1.14] text-[#261214]">
                    Ready to heal with authentic{' '}
                    <span className="text-[#7a1f1f]">Ayurvedic remedies?</span>
                  </h3>
                  <p className="mt-3 text-[15px] text-[#5c494b] max-w-[480px] leading-relaxed">
                    Explore classical capsules, rasayanams, and medicated oils through our dedicated
                    online pharmacy store.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={onShopClick}
                      className="inline-flex items-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-semibold text-[15px] px-6 py-3.5 rounded-full transition-all shadow-sm cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#f2c679]" />
                      <span>{SITE_CONFIG.shopLabel}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookConsult('Prescription Guidance')}
                      className="inline-flex items-center gap-2 text-[#261214] font-semibold text-[14px] px-4 py-3 rounded-full bg-white/80 hover:bg-white transition-colors cursor-pointer"
                    >
                      <span>Book Doctor Consult</span>
                      <ArrowUpRight className="w-4 h-4 text-[#7a1f1f]" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-[20px] overflow-hidden shadow-md bg-white p-2">
                    <img
                      src="/assets/cure-therapy.jpg"
                      alt="Authentic Ayurvedic herbal remedies and Panchakarma suite"
                      className="w-full aspect-[4/3] object-cover rounded-[14px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
