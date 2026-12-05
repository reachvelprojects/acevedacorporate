import React, { useState } from 'react';
import { ArrowUpRight, Quote, ChevronDown, Building2, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

interface LocationsAndTestimonialsProps {
  onBookConsult: (preset?: string) => void;
  onInvestorInquiry: () => void;
}

const ChennaiGopuramIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 11h12l-1.5-4h-9L18 11Z" />
    <path d="M21 7V4M24 7V3.5M27 7V4" />
    <path d="M16 17h16l-2-6H18l-2 6Z" />
    <path d="M14 23h20l-2-6H16l-2 6Z" />
    <path d="M12 29h24l-2-6H14l-2 6Z" />
    <path d="M10 41V29h28v12" />
    <path d="M7 41h34" />
    <path d="M21 41v-7a3 3 0 0 1 6 0v7" />
    <path d="M15 34v3M33 34v3" />
  </svg>
);

const CoimbatoreLandmarkIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 33c4-7 10-12 17-12s13 5 17 12" />
    <path d="M19 21v-6l5-4 5 4v6" />
    <path d="M24 11V7" />
    <path d="M15 33h18v8H15v-8Z" />
    <path d="M21 41v-4a3 3 0 0 1 6 0v4" />
    <path d="M7 41h34" />
    <path d="M11 21c-2.5-2-5-2-7 0M11 21c1-3 3-4.5 5-4M37 21c2.5-2 5-2 7 0M37 21c-1-3-3-4.5-5-4" />
  </svg>
);

const BengaluruVidhanaIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M24 8v3" />
    <path d="M18 19a6 6 0 0 1 12 0" />
    <path d="M16 19h16v5H16v-5Z" />
    <path d="M9 24h30v17H9V24Z" />
    <path d="M6 41h36" />
    <path d="M13 24v17M17 24v17M31 24v17M35 24v17" />
    <path d="M21 41v-9a3 3 0 0 1 6 0v9" />
    <path d="M11 20v4M37 20v4" />
  </svg>
);

const TamilNaduHeritageIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M24 6v3" />
    <path d="M20 14h8l-4-5-4 5Z" />
    <path d="M17 21h14l-2-7H19l-2 7Z" />
    <path d="M14 28h20l-2-7H16l-2 7Z" />
    <path d="M12 37V28h24v9" />
    <path d="M21 37v-5a3 3 0 0 1 6 0v5" />
    <path d="M7 40c2.5-1.5 5-1.5 7.5 0s5 1.5 7.5 0 5-1.5 7.5 0 5 1.5 7.5 0 4-1 4-1" />
  </svg>
);

const HyderabadCharminarIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 10v31M16 12v29M32 12v29M36 10v31" />
    <path d="M11 10a3 3 0 0 1 6 0M31 10a3 3 0 0 1 6 0" />
    <path d="M14 7v2M34 7v2" />
    <path d="M16 21h16M16 27h16" />
    <path d="M20 41V31a4 4 0 0 1 8 0v10" />
    <path d="M20 21v-3a4 4 0 0 1 8 0v3" />
    <path d="M8 41h32" />
  </svg>
);

const MumbaiGatewayIcon: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className="w-11 h-11 text-[#7a1f1f] mx-auto"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 41V22h30v19" />
    <path d="M14 22v-6h20v6" />
    <path d="M14 16l2-4h16l2 4" />
    <path d="M12 16v-3M36 16v-3" />
    <path d="M24 12V9" />
    <path d="M19 41V29a5 5 0 0 1 10 0v12" />
    <path d="M12 41v-9a2 2 0 0 1 4 0v9M32 41v-9a2 2 0 0 1 4 0v9" />
    <path d="M6 41h36" />
  </svg>
);

interface CityGroup {
  id: string;
  city: string;
  tag: string;
  comingSoon?: boolean;
  Icon: React.FC;
  centers: {
    name: string;
    detail: string;
  }[];
}

const CITY_GROUPS: CityGroup[] = [
  {
    id: 'chennai',
    city: 'Chennai',
    tag: '4 Centers Active',
    Icon: ChennaiGopuramIcon,
    centers: [
      {
        name: 'Manapakkam HQ & Clinic',
        detail: 'Opp. MIOT Hospital • +91 99942 11666',
      },
      {
        name: 'Kodambakkam Center',
        detail: 'VOC Nagar, 1st Main Rd • +91 73958 01410',
      },
      {
        name: 'Ambattur Center',
        detail: 'Secretariat Colony • +91 73958 01412',
      },
      {
        name: 'Velachery Center',
        detail: 'Velachery Ayush Clinic • +91 99942 44111',
      },
    ],
  },
  {
    id: 'coimbatore',
    city: 'Coimbatore',
    tag: '1 Center Active',
    Icon: CoimbatoreLandmarkIcon,
    centers: [
      {
        name: 'Peelamedu — Hope College',
        detail: 'No. 45, Rajalakshmi Nagar • +91 99942 11666',
      },
    ],
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    tag: '1 Center Active',
    Icon: BengaluruVidhanaIcon,
    centers: [
      {
        name: 'Ulsoor Wellness Center',
        detail: 'Ayush Consultation & Therapy Hub • +91 99942 44111',
      },
    ],
  },
  {
    id: 'tn-network',
    city: 'Tamil Nadu & Pondy',
    tag: '9 Centers Active',
    Icon: TamilNaduHeritageIcon,
    centers: [
      { name: 'Salem, Madurai & Trichy', detail: 'Consultation & Panchakarma centers' },
      { name: 'Thanjavur, Hosur & Nagercoil', detail: 'Ayush Family Clinics & Pharmacy' },
      { name: 'Pondicherry & Thiruvallur', detail: 'Regional clinics & wellness hubs' },
    ],
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    tag: 'Coming soon',
    comingSoon: true,
    Icon: HyderabadCharminarIcon,
    centers: [
      {
        name: 'Aceveda Care™ & Cure™',
        detail: 'Launching soon — Online consultations open',
      },
    ],
  },
  {
    id: 'mumbai',
    city: 'Mumbai & Pune',
    tag: 'Coming soon',
    comingSoon: true,
    Icon: MumbaiGatewayIcon,
    centers: [
      {
        name: 'West India Wellness Hubs',
        detail: 'Launching soon — Online consultations open',
      },
    ],
  },
];

export const LocationsAndTestimonials: React.FC<LocationsAndTestimonialsProps> = ({
  onBookConsult,
  onInvestorInquiry,
}) => {
  const [expandedCityId, setExpandedCityId] = useState<string | null>(null);

  const toggleCity = (id: string) => {
    setExpandedCityId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Warm Sandalwood Locations Band */}
      <section
        id="locations"
        className="py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 bg-[#faf3e8] overflow-x-clip"
      >
        <div className="max-w-[1260px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal variant="scale">
                <div className="rounded-[24px] overflow-hidden hairline-card bg-white p-2">
                  <img
                    src="/assets/nest-sanctuary.jpg"
                    alt="Aceveda Integrated Ayush Wellness Center"
                    className="w-full aspect-[16/10] lg:aspect-square object-cover rounded-[18px]"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal variant="left">
                <span className="inline-block text-[13px] font-bold uppercase tracking-[0.12em] text-[#7a1f1f] mb-2">
                  15+ Centers &amp; Expanding
                </span>
                <h2 className="text-[28px] sm:text-[38px] lg:text-[42px] font-bold tracking-[-0.03em] leading-[1.12] text-[#261214]">
                  Reaching the Doorstep of{' '}
                  <span className="text-[#5c494b] font-semibold">Every Indian</span>
                </h2>
                <p className="mt-2 text-[13.5px] sm:text-[14px] text-[#5c494b]">
                  Tap any city to view clinic locations.
                </p>
              </Reveal>

              {/* Symmetrical 2x3 (Mobile) / 3x2 (Desktop) Landmark Cards */}
              <div className="mt-5 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
                {CITY_GROUPS.map((loc, idx) => {
                  const isOpen = expandedCityId === loc.id;
                  const LandmarkIcon = loc.Icon;
                  return (
                    <Reveal key={loc.id} delay={idx * 60}>
                      <button
                        type="button"
                        onClick={() => toggleCity(loc.id)}
                        aria-expanded={isOpen}
                        className={`w-full h-full rounded-[18px] bg-white px-3 py-4 sm:px-4 sm:py-5 hairline-card flex flex-col items-center justify-center text-center transition-all cursor-pointer relative ${
                          isOpen
                            ? 'ring-2 ring-[#7a1f1f] shadow-md bg-[#fffdfd]'
                            : 'hover:shadow-sm'
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#5c494b] absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#7a1f1f]' : ''
                          }`}
                        />

                        <div className="mb-2">
                          <LandmarkIcon />
                        </div>

                        <h3 className="text-[14px] sm:text-[16px] font-semibold text-[#261214] leading-snug">
                          {loc.city}
                        </h3>

                        <span
                          className={`mt-2 inline-block text-[11px] sm:text-[11.5px] font-semibold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full ${
                            loc.comingSoon
                              ? 'bg-[#7a1f1f] text-white'
                              : 'bg-[#f9eaea] text-[#7a1f1f]'
                          }`}
                        >
                          {loc.tag}
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>

              {/* Expandable Selected City Centers Drawer (Clean Full-Width Below Grid) */}
              {expandedCityId && (() => {
                const activeCity = CITY_GROUPS.find((c) => c.id === expandedCityId);
                if (!activeCity) return null;
                return (
                  <div className="mt-3.5 rounded-[18px] bg-white p-4 sm:p-5 hairline-card border border-[#7a1f1f]/15 shadow-sm">
                    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#7a1f1f]/10">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#7a1f1f]" />
                        <h4 className="text-[14px] sm:text-[15px] font-bold text-[#261214]">
                          {activeCity.city} — {activeCity.tag}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onBookConsult(`${activeCity.city} Visit / Consultation`)}
                        className="inline-flex items-center gap-1 text-[12px] font-bold text-white bg-[#7a1f1f] hover:bg-[#5e1616] px-3.5 py-1.5 rounded-full transition-colors cursor-pointer shrink-0"
                      >
                        <span>{activeCity.comingSoon ? 'Book Online' : 'Book Visit'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#f2c679]" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeCity.centers.map((center) => (
                        <div
                          key={center.name}
                          className="rounded-xl bg-[#fdf8f5] px-3 py-2.5 flex items-start gap-2.5"
                        >
                          {activeCity.comingSoon ? (
                            <Clock className="w-3.5 h-3.5 text-[#7a1f1f] shrink-0 mt-0.5" />
                          ) : (
                            <Building2 className="w-3.5 h-3.5 text-[#7a1f1f] shrink-0 mt-0.5" />
                          )}
                          <div className="min-w-0">
                            <p className="text-[13px] font-bold text-[#261214] leading-snug">
                              {center.name}
                            </p>
                            <p className="text-[11.5px] text-[#5c494b] leading-snug mt-0.5">
                              {center.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Prevekta-Style Coming Soon Strip */}
              <div className="mt-3.5 rounded-[18px] bg-[#f4ddd9] border border-[#7a1f1f]/12 px-5 py-4 sm:py-5 text-center">
                <p className="text-[14px] sm:text-[15px] font-medium text-[#261214]">
                  Coming to more cities in near future. Stay tuned..
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Continuous Left-to-Right Marquee Section */}
      <section className="pt-10 pb-6 sm:pt-12 sm:pb-8 px-4 sm:px-6 lg:px-10 bg-white">
        <Reveal>
          <div className="max-w-[1340px] mx-auto rounded-[30px] bg-[#fdf8f5] border border-[#7a1f1f]/10 py-8 sm:py-11 overflow-hidden">
            <div className="px-6 sm:px-10 lg:px-14 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#7a1f1f]">
                  Testimonials
                </span>
                <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.14] text-[#261214] mt-1">
                  What People Say About{' '}
                  <span className="text-[#5c494b] font-semibold">Aceveda</span>
                </h2>
              </div>
              <span className="text-[13px] font-semibold text-[#7a1f1f] bg-white px-4 py-2 rounded-full hairline-card self-start md:self-auto">
                Trusted by 6,00,000+ Lives
              </span>
            </div>

            {/* Infinite Left-to-Right Scrolling Track (Pause on Hover) */}
            <div className="marquee-ltr-wrapper relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#fdf8f5] to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#fdf8f5] to-transparent z-10" />

              <div className="marquee-ltr-track">
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex items-stretch gap-5 pr-5"
                  >
                    {SITE_CONFIG.testimonials.map((t) => (
                      <div
                        key={`${dupIndex}-${t.name}`}
                        className="w-[300px] sm:w-[360px] shrink-0 rounded-[22px] bg-white p-6 hairline-card flex flex-col justify-between transition-shadow hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3.5">
                            <span className="text-[12px] font-bold text-[#7a1f1f] uppercase tracking-wider">
                              {t.city}
                            </span>
                            <Quote className="w-5 h-5 text-[#e4b572]" />
                          </div>
                          <p className="text-[14px] text-[#261214] leading-[1.65]">
                            &ldquo;{t.quote}&rdquo;
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#7a1f1f]/10 flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[14px] font-bold text-[#261214]">{t.name}</p>
                            <p className="text-[12px] text-[#5c494b]">{t.meta}</p>
                          </div>
                          <span className="text-[11px] font-semibold bg-[#f9eaea] text-[#7a1f1f] px-2.5 py-1 rounded-full">
                            {t.condition}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Insights into Wellness */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="mb-7">
              <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#7a1f1f]">
                Insights
              </span>
              <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.03em] text-[#261214] mt-1">
                Insights into <span className="text-[#5c494b] font-semibold">Modern Wellness</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.insights.map((post, idx) => (
              <Reveal key={post.title} delay={idx * 90} className="h-full">
                <article
                  onClick={
                    post.category === 'Investor Perspective'
                      ? onInvestorInquiry
                      : () => onBookConsult()
                  }
                  className="h-full group cursor-pointer rounded-[22px] bg-[#fdf8f5] p-4 pb-5 border border-[#7a1f1f]/10 flex flex-col justify-between hover:shadow-md transition-all"
                >
                  <div>
                    <div className="rounded-[16px] overflow-hidden mb-4">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full aspect-[16/10] object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <span className="text-[12px] font-semibold text-[#7a1f1f]">{post.category}</span>
                    <h3 className="mt-1 text-[17px] font-bold text-[#261214] leading-snug">
                      {post.title}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#7a1f1f]/10 flex items-center justify-between text-[12px] font-semibold text-[#5c494b]">
                    <span>{post.readTime}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#7a1f1f]" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer Maroon & Gold CTA Banner */}
      <section className="pt-4 pb-10 sm:pt-6 sm:pb-12 px-4 sm:px-6 lg:px-10 bg-white">
        <Reveal variant="scale">
          <div className="max-w-[1260px] mx-auto rounded-[24px] sm:rounded-[28px] aceveda-prefooter-grad px-6 py-8 sm:p-12 lg:p-14 shadow-[0_24px_50px_-24px_rgba(122,31,31,0.55)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 text-center lg:text-left">
              <div className="max-w-[630px] mx-auto lg:mx-0">
                <h2 className="text-[24px] sm:text-[34px] lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.18] text-white">
                  Begin your healing journey, or bring Aceveda to your city.
                </h2>
                <p className="mt-3 text-[14px] sm:text-[15.5px] text-white/88 leading-relaxed max-w-[520px] mx-auto lg:mx-0">
                  Consult with our senior Ayush physicians or connect with our team for investor
                  &amp; clinic partnerships.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-end gap-3 sm:gap-3.5 shrink-0 w-full lg:w-auto">
                <button
                  type="button"
                  onClick={() => onBookConsult()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#fdf8f5] text-[#7a1f1f] font-bold text-[14px] sm:text-[15px] px-6 py-3.5 sm:py-4 rounded-full transition-colors shadow-sm cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onInvestorInquiry}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#f2c679] hover:bg-[#e6b35e] text-[#261214] font-bold text-[14px] sm:text-[15px] px-6 py-3.5 sm:py-4 rounded-full transition-colors shadow-sm cursor-pointer"
                >
                  <span>Partner / Invest</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
};
