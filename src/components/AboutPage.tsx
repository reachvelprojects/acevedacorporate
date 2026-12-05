import React from 'react';
import {
  ArrowUpRight,
  Sprout,
  HeartHandshake,
  FlaskConical,
  Building2,
  ShieldCheck,
  Heart,
  Cpu,
  Leaf,
  Award,
  Users,
  Sparkles,
  ShoppingBag,
  Stethoscope,
} from 'lucide-react';
import { Reveal } from './Reveal';

interface AboutPageProps {
  onBookConsult: (preset?: string) => void;
  onOpenDoctorsDirectory: () => void;
  onNavigateLocations: () => void;
  onNavigateFranchise: () => void;
  onShopClick: () => void;
}

const MILESTONES = [
  {
    year: '1999',
    title: 'Seeds of Integrated Healing',
    desc: 'Acharya Dr. Shreevarma co-founded Shree Varma Gurukulam, establishing clinical roots in authentic Ayurveda & Siddha care.',
    Icon: Sprout,
  },
  {
    year: '2016',
    title: 'Grassroots Clinics & Camps',
    desc: 'Expanded regional wellness clinics and community outreach—delivering 2,880+ free medical camps across 3 states and 38 districts.',
    Icon: HeartHandshake,
  },
  {
    year: '2021',
    title: 'Digital ERP & GMP Pharmacy',
    desc: 'Launched Aceveda’s digital consultation console, standardized clinic SOPs, and 108+ GMP-certified classical herbal formulations.',
    Icon: FlaskConical,
  },
  {
    year: '2026',
    title: 'Scaling Nationwide with EBG Group',
    desc: 'Expanding Care™, Cure™, and Nest™ centers across India—combining 25+ years of clinical trust with modern scalable wellness.',
    Icon: Building2,
  },
];

const CORE_VALUES = [
  {
    num: '01',
    title: 'Integrity',
    desc: 'Ethical classical diagnostics, transparent communication, and authentic herbal protocols in every consultation.',
    Icon: ShieldCheck,
  },
  {
    num: '02',
    title: 'Compassion',
    desc: 'Empathetic Vaidya-led care ensuring every individual feels heard, respected, and personally supported.',
    Icon: Heart,
  },
  {
    num: '03',
    title: 'Innovation',
    desc: 'Merging 3,000-year Ayurvedic & Siddha wisdom with modern digital EMRs, tele-consults, and clinical precision.',
    Icon: Cpu,
  },
  {
    num: '04',
    title: 'Sustainability',
    desc: 'Respecting nature through ethically harvested botanicals and environmentally mindful therapeutic practices.',
    Icon: Leaf,
  },
  {
    num: '05',
    title: 'Quality',
    desc: 'Hospital-grade hygiene across Panchakarma suites and strict batch testing across 108+ GMP formulations.',
    Icon: Award,
  },
  {
    num: '06',
    title: 'Community',
    desc: 'Building lasting wellness across 6,00,000+ lives through neighborhood clinics and preventive health outreach.',
    Icon: Users,
  },
];

const PHILOSOPHY_PILLARS = [
  {
    title: 'Honoring Traditions',
    desc: 'Preserving authentic Ashtanga Ayurveda & Siddha Nadi diagnostics.',
  },
  {
    title: 'Innovating Practices',
    desc: 'Standardized hygiene SOPs, digital Prakriti records, and modern spaces.',
  },
  {
    title: 'Natural Healing',
    desc: 'Root-cause cellular detox and botanical remedies free from harsh steroids.',
  },
];

const CERTIFICATIONS = [
  'Ministry of AYUSH Aligned',
  'ISO 22716 GMP Certified',
  'FSSAI Compliant Formulations',
  'India Today Achiever 2024',
  'TOI Trendsetters Award',
  'Make in India Wellness',
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onBookConsult,
  onOpenDoctorsDirectory,
  onNavigateLocations,
  onNavigateFranchise,
  onShopClick,
}) => {
  const leadershipTeam = [
    {
      role: 'Founder & Chief Physician',
      name: 'Acharya Dr. Shreevarma',
      credentials: 'BAMS, MSc • 25+ Yrs Experience',
      img: '/assets/dr-shreevarma-v2.webp',
      pos: 'object-[center_18%]',
    },
    {
      role: 'Senior Ayurveda Physician',
      name: 'Dr. Gowthaman',
      credentials: 'BAMS • 24+ Yrs Experience (Chennai)',
      img: '/assets/dr-gowthaman.jpg',
      pos: 'object-[center_15%]',
    },
    {
      role: 'Senior Siddha Physician',
      name: 'Dr. Jayaroopa',
      credentials: 'BSMS, MD • 12+ Yrs Experience (Chennai)',
      img: '/assets/dr-jayaroopa.jpg',
      pos: 'object-top',
    },
  ];

  return (
    <div className="bg-white text-[#261214]">
      {/* 1. About Hero Section (2-Column Split on White with Soft Radial Glow) */}
      <section className="relative overflow-hidden bg-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1260px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Metrics */}
            <div className="lg:col-span-6">
              <Reveal immediate delay={40}>
                <span className="inline-block text-[13px] font-semibold text-[#7a1f1f] mb-2.5">
                  Aceveda • An EBG Group Company
                </span>
              </Reveal>

              <Reveal immediate delay={100}>
                <h1 className="text-[34px] sm:text-[44px] lg:text-[50px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#261214]">
                  <span className="text-[#7a1f1f]">25+ Years</span> of Trust in Ayurvedic Wellness
                </h1>
              </Reveal>

              <Reveal immediate delay={160}>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#5c494b] max-w-[540px]">
                  Since founding Shree Varma Gurukulam in 1999, Acharya Dr. Shreevarma has been a
                  beacon of holistic healing—uniting classical Ayurveda &amp; Siddha mastery with
                  modern clinical discipline. Now part of the EBG Group, Aceveda brings authentic,
                  compassionate wellness to families across India.
                </p>
              </Reveal>

              {/* 3 Horizontal KPI Counters (Prevekta About Hero Style) */}
              <Reveal immediate delay={220}>
                <div className="mt-8 pt-6 border-t border-[#7a1f1f]/10 grid grid-cols-3 gap-4 sm:gap-8 max-w-[460px]">
                  <div>
                    <p className="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] text-[#7a1f1f] leading-none">
                      15+
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium text-[#261214]">Active Centers</p>
                  </div>
                  <div>
                    <p className="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] text-[#7a1f1f] leading-none">
                      100+
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium text-[#261214]">Ayush Doctors</p>
                  </div>
                  <div>
                    <p className="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] text-[#7a1f1f] leading-none">
                      6L+
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium text-[#261214]">Lives Healed</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Framed Founder Portrait with Radial Glow */}
            <div className="lg:col-span-6 relative">
              <Reveal immediate variant="scale" delay={120}>
                <div className="absolute -inset-6 hero-radial-glow pointer-events-none" />
                <div className="relative rounded-[24px] overflow-hidden hairline-card bg-[#fdf8f5] p-2">
                  <img
                    src="/assets/dr-shreevarma-v2.webp"
                    alt="Acharya Dr. Shreevarma — Founder & Chief Ayurvedic Physician of Aceveda"
                    className="w-full aspect-[4/3] object-cover object-[center_16%] rounded-[18px]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story — 4-Column Horizontal Timeline (1999 -> 2016 -> 2021 -> 2026) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#fdf8f5]">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="text-center max-w-[660px] mx-auto mb-10 sm:mb-12">
              <span className="inline-block text-[13px] font-semibold text-[#7a1f1f] mb-2">
                Our Story
              </span>
              <h2 className="text-[30px] sm:text-[40px] lg:text-[44px] font-semibold tracking-[-0.03em] leading-[1.14] text-[#261214]">
                Building a Legacy of{' '}
                <span className="text-[#7a1f1f] block sm:inline">Holistic Health</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MILESTONES.map((m, idx) => {
              const Icon = m.Icon;
              return (
                <Reveal key={m.year} delay={idx * 80} className="h-full">
                  <div className="h-full flex flex-col items-center text-center">
                    {/* Circular Icon Badge + Year Label Above Card */}
                    <div className="w-12 h-12 rounded-full bg-[#f9eaea] border border-[#7a1f1f]/15 flex items-center justify-center mb-2.5 shadow-xs">
                      <Icon className="w-5 h-5 text-[#7a1f1f]" />
                    </div>
                    <span className="text-[16px] font-bold text-[#7a1f1f] mb-3">{m.year}</span>

                    {/* White Milestone Card */}
                    <div className="flex-1 w-full rounded-[20px] bg-white p-5 sm:p-6 hairline-card text-left flex flex-col justify-start">
                      <h3 className="text-[17px] font-bold text-[#261214] leading-snug">
                        {m.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] text-[#5c494b] leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision (3-Column Staggered Editorial Layout) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-[1260px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Our Mission (Top-Aligned) */}
            <div className="lg:col-span-4 flex flex-col justify-start">
              <Reveal variant="right">
                <span className="inline-block text-[13px] font-semibold text-[#7a1f1f] mb-2">
                  Our Mission
                </span>
                <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[#261214] leading-snug">
                  Authentic Healing for Modern Living
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#5c494b]">
                  Our mission is to transform the wellness journey by offering authentic,
                  personalized Ayurvedic &amp; Siddha care that meets modern clinical standards,
                  restores root-cause balance, and nurtures lifelong vitality.
                </p>
              </Reveal>
            </div>

            {/* Center: Branded Aceveda Consultation Room */}
            <div className="lg:col-span-4 flex items-center justify-center">
              <Reveal variant="scale" delay={90} className="w-full">
                <div className="rounded-[24px] overflow-hidden hairline-card bg-[#fdf8f5] p-2">
                  <img
                    src="/assets/aceveda-care-room.jpg"
                    alt="Dr. Shreevarma's Aceveda modern consultation room"
                    className="w-full aspect-[4/3] lg:aspect-[4/4.6] object-cover rounded-[18px]"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right: Our Vision (Bottom-Staggered on Desktop) */}
            <div className="lg:col-span-4 flex flex-col justify-end">
              <Reveal variant="left" delay={140}>
                <span className="inline-block text-[13px] font-semibold text-[#7a1f1f] mb-2">
                  Our Vision
                </span>
                <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] text-[#261214] leading-snug">
                  India&apos;s Benchmark in Integrative Ayurveda
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#5c494b]">
                  Our vision is to establish Aceveda—backed by Dr. Shreevarma&apos;s lineage and the
                  EBG Group—as India&apos;s most trusted leader for natural, measurable, and
                  accessible Ayurvedic healthcare across every city.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Values That Define Aceveda (Full-Width Maroon Band + 6 Cards + Inline CTA) */}
      <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-10 bg-[#7a1f1f] text-white">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="text-center max-w-[680px] mx-auto mb-10 sm:mb-12">
              <span className="inline-block text-[12px] font-bold uppercase tracking-[0.14em] text-[#f2c679] mb-2">
                Our Foundation
              </span>
              <h2 className="text-[30px] sm:text-[40px] lg:text-[44px] font-semibold tracking-[-0.03em] leading-[1.14]">
                Core Values That Define Aceveda
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.Icon;
              return (
                <Reveal key={val.num} delay={idx * 65} className="h-full">
                  <div className="h-full rounded-[22px] bg-white text-[#261214] p-6 flex flex-col justify-between shadow-lg">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="w-10 h-10 rounded-full bg-[#f9eaea] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-[#7a1f1f]" />
                        </span>
                        <h3 className="text-[19px] font-bold text-[#261214]">{val.title}</h3>
                      </div>
                      <p className="text-[13.5px] text-[#5c494b] leading-relaxed">{val.desc}</p>
                    </div>
                    <p className="mt-6 text-[28px] font-extrabold text-[#7a1f1f]/25 leading-none">
                      {val.num}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Embedded Inline CTA Bar */}
          <Reveal delay={100}>
            <div className="mt-8 rounded-[20px] bg-[#fdf8f5] text-[#261214] px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
              <p className="text-[14.5px] sm:text-[15.5px] font-medium max-w-[660px]">
                Explore our Care™, Cure™ therapies or shop 108+ GMP-certified classical Ayurvedic
                formulations tailored to your wellness path.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onBookConsult()}
                  className="inline-flex items-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-semibold text-[13.5px] px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  <Stethoscope className="w-4 h-4 text-[#f2c679]" />
                  <span>Book Consultation</span>
                </button>
                <button
                  type="button"
                  onClick={onShopClick}
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#f9eaea] text-[#261214] font-semibold text-[13.5px] px-5 py-2.5 rounded-full hairline-card transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#7a1f1f]" />
                  <span>Shop Remedies</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7a1f1f]" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Facilities & Philosophy Split */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10">
              <div className="lg:col-span-6">
                <span className="inline-block text-[13px] font-semibold text-[#7a1f1f] mb-2">
                  Facilities
                </span>
                <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.14] text-[#261214]">
                  <span className="text-[#7a1f1f]">Reimagining Ayurveda</span> for the Modern World
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[15px] sm:text-[16px] text-[#5c494b] leading-relaxed">
                  Every Aceveda center merges tranquil Ayurvedic therapy suites with clean
                  hospital-grade hygiene, digital health records, and personalized Vaidya attention.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <Reveal variant="scale">
                <div className="rounded-[24px] overflow-hidden hairline-card bg-[#fdf8f5] p-2">
                  <img
                    src="/assets/aceveda-cure-room.jpg"
                    alt="Aceveda Panchakarma therapy suite"
                    className="w-full aspect-[16/10] object-cover rounded-[18px]"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 divide-y divide-[#7a1f1f]/12">
              {PHILOSOPHY_PILLARS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 80}>
                  <div className="py-5 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="w-11 h-11 rounded-full bg-[#f9eaea] flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5 text-[#7a1f1f]" />
                    </span>
                    <div>
                      <h3 className="text-[18px] font-bold text-[#261214]">{item.title}</h3>
                      <p className="mt-1 text-[13.5px] text-[#5c494b] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* 6. Certifications & Recognition Row */}
          <Reveal delay={80}>
            <div className="mt-12 pt-8 border-t border-[#7a1f1f]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#7a1f1f] shrink-0">
                Certified Excellence in Ayurvedic Care
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 flex-1">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert}
                    className="rounded-xl bg-[#fdf8f5] border border-[#7a1f1f]/10 px-3 py-2.5 flex items-center justify-center gap-1.5 text-center"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#7a1f1f] shrink-0" />
                    <span className="text-[11.5px] font-semibold text-[#261214] leading-tight">
                      {cert}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Leadership & Clinical Team */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-[#fdf8f5]">
        <div className="max-w-[1260px] mx-auto">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-block text-[13px] font-semibold text-[#7a1f1f] mb-1.5">
                  Our Team
                </span>
                <h2 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.03em] text-[#261214]">
                  Meet the <span className="text-[#7a1f1f]">Experts</span> Behind Aceveda
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenDoctorsDirectory}
                className="self-start md:self-auto inline-flex items-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-semibold text-[14px] px-5 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                <span>View All 100+ Doctors</span>
                <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadershipTeam.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 85} className="h-full">
                <div
                  onClick={() => onBookConsult(`Consultation with ${member.name}`)}
                  className="h-full group cursor-pointer rounded-[22px] bg-white p-4 pb-6 hairline-card text-center flex flex-col justify-between hover:-translate-y-1 transition-all"
                >
                  <div>
                    <div className="rounded-[16px] overflow-hidden mb-4 bg-[#fdf8f5]">
                      <img
                        src={member.img}
                        alt={member.name}
                        className={`w-full aspect-[4/3] object-cover ${member.pos} group-hover:scale-[1.03] transition-transform duration-300`}
                      />
                    </div>
                    <span className="text-[12.5px] font-semibold text-[#7a1f1f]">{member.role}</span>
                    <h3 className="mt-1 text-[19px] font-bold text-[#261214]">{member.name}</h3>
                    <p className="mt-1 text-[13px] text-[#5c494b]">{member.credentials}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Closing Dual CTA Section (Explore Locations + Contact / Franchise) */}
      <section className="py-12 px-4 sm:px-6 lg:px-10 bg-white space-y-6">
        <div className="max-w-[1260px] mx-auto space-y-6">
          {/* Locations Banner */}
          <Reveal variant="scale">
            <div className="rounded-[26px] aceveda-shop-banner p-7 sm:p-10 lg:p-12 hairline-card flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-[580px] text-center lg:text-left mx-auto lg:mx-0">
                <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#261214]">
                  Begin Your Journey with Our Ayurvedic Experts
                </h2>
                <p className="mt-3 text-[15px] text-[#5c494b] leading-relaxed">
                  Visit any of our 15+ active clinics across Chennai, Coimbatore, Bengaluru, and
                  Tamil Nadu—or connect online from anywhere.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={onNavigateLocations}
                    className="inline-flex items-center gap-2 bg-white hover:bg-[#7a1f1f] text-[#261214] hover:text-white font-semibold text-[14.5px] px-6 py-3 rounded-full hairline-card transition-colors cursor-pointer"
                  >
                    <span>Explore Locations</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="w-full lg:w-[340px] shrink-0">
                <img
                  src="/assets/nest-sanctuary.jpg"
                  alt="Aceveda Wellness Centers"
                  className="w-full aspect-[16/10] object-cover rounded-[18px] shadow-sm"
                />
              </div>
            </div>
          </Reveal>

          {/* Secondary Maroon Banner */}
          <Reveal variant="scale" delay={70}>
            <div className="rounded-[26px] aceveda-prefooter-grad p-7 sm:p-12 text-white shadow-[0_24px_50px_-24px_rgba(122,31,31,0.55)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-center lg:text-left">
              <div className="max-w-[600px] mx-auto lg:mx-0">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#f2c679]">
                  Reach Out to Us
                </span>
                <h2 className="mt-1.5 text-[26px] sm:text-[36px] font-semibold tracking-[-0.025em] leading-[1.16]">
                  Have questions about your wellness path or partnering with us?
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onBookConsult()}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#fdf8f5] text-[#7a1f1f] font-bold text-[14.5px] px-6 py-3.5 rounded-full cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onNavigateFranchise}
                  className="inline-flex items-center justify-center gap-2 bg-[#f2c679] hover:bg-[#e6b35e] text-[#261214] font-bold text-[14.5px] px-6 py-3.5 rounded-full cursor-pointer"
                >
                  <span>Get Franchise</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
