import React from 'react';
import { ArrowUpRight, TrendingUp, Building2, Users, PackageCheck } from 'lucide-react';
import { Reveal } from './Reveal';

interface InvestorSectionProps {
  onOpenInvestorModal: () => void;
}

export const InvestorSection: React.FC<InvestorSectionProps> = ({ onOpenInvestorModal }) => {
  const compactStats = [
    { icon: TrendingUp, value: '15–18 Mo', label: 'Target Clinic ROI' },
    { icon: Building2, value: '15+ Hubs', label: 'Active Centers' },
    { icon: Users, value: '6L+ Patients', label: 'Trusted Funnel' },
    { icon: PackageCheck, value: '108+ SKUs', label: 'GMP Pharmacy' },
  ];

  return (
    <section id="investors" className="pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16 px-4 sm:px-6 lg:px-10 bg-white overflow-x-clip">
      <div className="max-w-[1260px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Flagship Clinic Lounge with Subtle Glow */}
          <div className="lg:col-span-6 relative">
            <Reveal variant="scale">
              <div className="absolute -inset-6 hero-radial-glow pointer-events-none" />
              <div className="relative rounded-[28px] overflow-hidden hairline-card bg-[#fdf8f5]">
                <img
                  src="/assets/clinic-lounge.jpg"
                  alt="Flagship Aceveda Modern Ayurvedic Clinic Reception"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Right Concise Investor & Franchise Pitch */}
          <div className="lg:col-span-6">
            <Reveal variant="left" delay={80}>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#7a1f1f] mb-3">
                <TrendingUp className="w-4 h-4" />
                Investors &amp; Clinic Partners
              </span>
              <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-bold tracking-[-0.03em] leading-[1.12] text-[#261214]">
                Be a Part of{' '}
                <span className="text-[#5c494b] font-semibold">Our Growth Story!</span>
              </h2>
              <p className="mt-4 text-[16px] text-[#5c494b] leading-[1.68] max-w-[540px]">
                Scale modern Ayurveda with a proven 25-year clinical brand, in-house GMP pharmacy
                margins, and Aceveda&apos;s digital ERP clinic platform.
              </p>

              {/* 4 Iconized KPI Tiles */}
              <div className="mt-7 grid grid-cols-2 gap-3.5">
                {compactStats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <Reveal key={stat.label} delay={140 + idx * 60}>
                      <div className="rounded-[18px] bg-[#fdf8f5] border border-[#7a1f1f]/10 p-4 flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-full bg-[#f9eaea] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#7a1f1f]" />
                        </div>
                        <div>
                          <p className="text-[18px] font-extrabold text-[#261214] leading-tight">
                            {stat.value}
                          </p>
                          <p className="text-[12px] font-medium text-[#5c494b]">{stat.label}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenInvestorModal}
                  className="inline-flex items-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-semibold text-[15px] px-6 py-3.5 rounded-full transition-all shadow-sm cursor-pointer"
                >
                  <span>Get Started / Invest</span>
                  <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                </button>
                <button
                  type="button"
                  onClick={onOpenInvestorModal}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#261214] hover:text-[#7a1f1f] px-5 py-3.5 rounded-full bg-[#fdf8f5] hover:bg-[#f9eaea] border border-[#7a1f1f]/12 transition-colors cursor-pointer"
                >
                  <span>Request Unit Economics</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
