import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Lightbulb, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  onBookConsult: () => void;
  onShopClick: () => void;
}

const PROFILE_AVATARS = [
  { src: '/assets/avatar-1.jpg', alt: 'Aceveda Member Portrait' },
  { src: '/assets/avatar-2.jpg', alt: 'Aceveda Member Portrait' },
  { src: '/assets/avatar-4.jpg', alt: 'Aceveda Member Portrait' },
  { src: '/assets/avatar-3.jpg', alt: 'Aceveda Member Portrait' },
  { src: '/assets/avatar-5.jpg', alt: 'Aceveda Member Portrait' },
];

const DidYouKnowCard: React.FC<{ variant: 'desktop-glass' | 'mobile-strip' }> = ({ variant }) => {
  const counterRef = useRef<HTMLDivElement>(null);
  const [yearsCount, setYearsCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setYearsCount(3000);
      return;
    }

    const targetEl = counterRef.current;
    if (!targetEl) return;

    let rafId = 0;

    const startCountUp = () => {
      cancelAnimationFrame(rafId);
      const duration = 900;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setYearsCount(Math.round(eased * 3000));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      setYearsCount(0);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startCountUp();
          } else {
            cancelAnimationFrame(rafId);
            setYearsCount(0);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(targetEl);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const isMobileStrip = variant === 'mobile-strip';

  return (
    <div
      ref={counterRef}
      className={
        isMobileStrip
          ? 'rounded-[20px] bg-gradient-to-br from-[#5c1517] to-[#3a0a0c] border border-[#7a1f1f]/20 px-5 py-4 text-white shadow-md'
          : 'rounded-[20px] bg-[#220a0b]/36 backdrop-blur-xl border border-white/18 px-5 py-4 text-white shadow-[0_18px_45px_-16px_rgba(0,0,0,0.32)]'
      }
    >
      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/90 mb-2">
        <Lightbulb className="w-3.5 h-3.5 text-[#f2c679]" />
        <span>DID YOU KNOW</span>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div className="max-w-[220px]">
          <p className="text-[14px] font-semibold text-white mb-0.5">Powered by Nature</p>
          <p className="text-[12px] leading-[1.5] text-white/85">
            Ayurveda is India&apos;s wholesome healing science, practiced for over 3,000 years.
          </p>
        </div>
        <div className="shrink-0 text-right">
          <span className="tabular-nums text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-white leading-none">
            {yearsCount.toLocaleString('en-US')}
            <span className="text-[18px] sm:text-[20px] font-medium text-[#f2c679]">Yrs</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookConsult,
  onShopClick,
}) => {
  return (
    <>
      <section
        id="top"
        className="relative w-full overflow-hidden md:min-h-[540px] lg:min-h-[580px] flex flex-col justify-between bg-[#5a1618]"
      >
        {/* Responsive Hero Artwork: Mobile Vertical & Desktop Landscape */}
        <picture className="pointer-events-none select-none">
          <source media="(min-width: 768px)" srcSet="/assets/hero-desktop-v2.jpg" />
          <img
            src="/assets/hero-mobile-v2.jpg"
            alt="Radiant Indian woman smiling in warm sunlight — Aceveda Modern Ayurveda"
            className="absolute inset-0 w-full h-full object-cover object-bottom md:object-right"
          />
        </picture>

        {/* Ultra-light left edge vignette on desktop for crisp white typography */}
        <div
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(48, 10, 12, 0.35) 0%, rgba(48, 10, 12, 0.10) 42%, rgba(0, 0, 0, 0) 65%)',
          }}
        />

        {/* Main Content Area: Top-Centered Above Face on Mobile, Left-Aligned on Desktop */}
        <div className="relative z-10 w-full max-w-[1340px] mx-auto px-5 pt-8 pb-[270px] sm:pb-[320px] md:px-8 md:pt-14 md:pb-8 lg:px-12 lg:pt-20 lg:pb-10 flex-1 flex items-start md:items-center justify-center md:justify-start">
          <div className="max-w-[560px] w-full text-center md:text-left">
            <Reveal immediate delay={70} duration={600}>
              <h1 className="text-[32px] sm:text-[46px] lg:text-[56px] font-semibold tracking-[-0.028em] leading-[1.12] text-white">
                <span className="block sm:whitespace-nowrap">Ayurveda for</span>
                <span className="block text-[#f2c679] font-semibold">Modern Living</span>
              </h1>
            </Reveal>

            <Reveal immediate delay={140} duration={600}>
              <p className="mt-3.5 sm:mt-5 mx-auto md:mx-0 text-[14px] sm:text-[16px] lg:text-[17.5px] leading-[1.58] text-white/92 max-w-[340px] sm:max-w-[500px]">
                At Aceveda, we revive authentic Ayurvedic &amp; Siddha remedies into modern clinical
                care to help you overcome stress, restore balance, and thrive naturally.
              </p>
            </Reveal>

            {/* Primary Dual CTAs: Side-by-Side on Mobile & Desktop */}
            <Reveal immediate delay={210} duration={600}>
              <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3.5">
                <button
                  type="button"
                  onClick={onBookConsult}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#f2c679] hover:bg-[#e6b35e] text-[#261214] font-semibold text-[13px] sm:text-[15px] px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full transition-all duration-200 shadow-md cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>

                <button
                  type="button"
                  onClick={onShopClick}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-white hover:bg-[#fdf8f5] text-[#261214] font-semibold text-[13px] sm:text-[15px] px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full transition-all duration-200 shadow-md cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7a1f1f]" />
                  <span>Shop Remedies</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7a1f1f]" />
                </button>
              </div>
            </Reveal>

            {/* Mobile-Only Scrolling Small Profiles Right Below Buttons (Zero Face Overlap) */}
            <Reveal immediate delay={250} duration={600} className="mt-5 md:hidden">
              <div className="inline-flex items-center justify-center gap-2.5 max-w-full">
                <div
                  className="avatar-reel-wrapper relative w-[124px] overflow-hidden py-0.5 shrink-0"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
                    maskImage:
                      'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
                  }}
                >
                  <div className="avatar-reel-track">
                    {[0, 1].map((dup) => (
                      <div
                        key={dup}
                        aria-hidden={dup === 1}
                        className={`flex items-center -space-x-2 ${dup === 1 ? '-ml-2' : ''}`}
                      >
                        {PROFILE_AVATARS.map((avatar, idx) => (
                          <img
                            key={`${dup}-${idx}`}
                            src={avatar.src}
                            alt={avatar.alt}
                            className="w-8 h-8 rounded-full object-cover object-center border-2 border-white/90 shadow-sm shrink-0 bg-[#7a1f1f]"
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-[12px] font-medium text-white/95 text-left leading-snug max-w-[175px]">
                  {SITE_CONFIG.heroStats.customersLabel}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Desktop Bottom Corner Row: Scrolling Profiles (Left) & 3,000Yrs Card (Bottom-Right Corner) */}
        <div className="hidden md:flex relative z-10 w-full max-w-[1340px] mx-auto px-8 pb-6 lg:px-12 lg:pb-7 items-end justify-between gap-5">
          <Reveal immediate delay={260} duration={600}>
            <div className="flex items-center gap-3.5">
              <div
                className="avatar-reel-wrapper relative w-[156px] overflow-hidden py-0.5"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
                }}
              >
                <div className="avatar-reel-track">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1}
                      className={`flex items-center -space-x-2 ${dup === 1 ? '-ml-2' : ''}`}
                    >
                      {PROFILE_AVATARS.map((avatar, idx) => (
                        <img
                          key={`${dup}-${idx}`}
                          src={avatar.src}
                          alt={avatar.alt}
                          className="w-9 h-9 rounded-full object-cover object-center border-2 border-white/90 shadow-sm shrink-0 bg-[#7a1f1f]"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[14px] font-medium text-white/95 drop-shadow-xs">
                {SITE_CONFIG.heroStats.customersLabel}
              </p>
            </div>
          </Reveal>

          <Reveal
            immediate
            variant="scale"
            delay={280}
            duration={650}
            className="w-[395px] shrink-0 self-end"
          >
            <DidYouKnowCard variant="desktop-glass" />
          </Reveal>
        </div>
      </section>

      {/* Mobile-Only "DID YOU KNOW • 3,000Yrs" Strip Below Hero (Keeps Hero Portrait 100% Clear) */}
      <div className="md:hidden bg-white px-4 pt-4 pb-1">
        <Reveal variant="up">
          <DidYouKnowCard variant="mobile-strip" />
        </Reveal>
      </div>
    </>
  );
};
