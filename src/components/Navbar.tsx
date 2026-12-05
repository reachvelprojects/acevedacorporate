import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  ShoppingBag,
  Stethoscope,
  Building2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  onBookConsult: (presetSpecialty?: string) => void;
  onNavigateAbout: () => void;
  onNavigateFranchise: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onShopClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onBookConsult,
  onNavigateAbout,
  onNavigateFranchise,
  onNavigateHome,
  onShopClick,
}) => {
  const [careOpen, setCareOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCareOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSectionLink = (sectionId?: string) => {
    setMobileOpen(false);
    setCareOpen(false);
    onNavigateHome(sectionId);
  };

  const handleAboutLink = () => {
    setMobileOpen(false);
    setCareOpen(false);
    onNavigateAbout();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#7a1f1f]/12 shadow-[0_4px_20px_-10px_rgba(38,18,20,0.12)]'
          : 'bg-white/95 backdrop-blur-sm border-b border-[#7a1f1f]/10'
      }`}
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-10 h-[78px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleSectionLink('top');
          }}
          className="flex items-center gap-3 shrink-0 group focus:outline-none"
          aria-label="Aceveda Home"
        >
          <img
            src={SITE_CONFIG.logoSrc}
            alt="Dr. Shreevarma's Aceveda Logo"
            className="h-12 sm:h-[52px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div className="hidden sm:flex flex-col leading-tight border-l border-[#7a1f1f]/18 pl-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7a1f1f]">
              Integrated Ayurveda
            </span>
            <span className="text-[12px] font-medium text-[#5c494b]">
              Clinical &amp; Wellness Ecosystem
            </span>
          </div>
        </a>

        {/* Desktop Navigation: Home, Our Care, About, Treatments, Shop */}
        <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#261214]">
          <a
            href="/#top"
            onClick={(e) => {
              e.preventDefault();
              handleSectionLink('top');
            }}
            className="hover:text-[#7a1f1f] transition-colors"
          >
            Home
          </a>

          {/* Care Ecosystem Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCareOpen((prev) => !prev)}
              onMouseEnter={() => setCareOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-[#7a1f1f] transition-colors py-2 cursor-pointer"
            >
              <span>Our Care</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${careOpen ? 'rotate-180 text-[#7a1f1f]' : ''}`}
              />
            </button>

            {careOpen && (
              <div
                onMouseLeave={() => setCareOpen(false)}
                className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[310px]"
              >
                <div className="bg-white rounded-[20px] p-3 hairline-card shadow-[0_24px_48px_-14px_rgba(38,18,20,0.18)] border border-[#7a1f1f]/12">
                  <div className="space-y-1">
                    {[
                      { title: 'Aceveda Care™', sub: 'Online & Family Consultations' },
                      { title: 'Aceveda Cure™', sub: 'Panchakarma & Therapy Suites' },
                      { title: 'Aceveda Nest™', sub: 'Integrated Wellness Hospitals' },
                    ].map((tier) => (
                      <a
                        key={tier.title}
                        href="/#ecosystem"
                        onClick={(e) => {
                          e.preventDefault();
                          handleSectionLink('ecosystem');
                        }}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#fdf8f5] transition-colors group"
                      >
                        <div>
                          <p className="text-[14px] font-semibold text-[#261214] group-hover:text-[#7a1f1f]">
                            {tier.title}
                          </p>
                          <p className="text-[12px] text-[#5c494b]">{tier.sub}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#7a1f1f]" />
                      </a>
                    ))}
                  </div>
                  <div className="mt-2 pt-2.5 px-3 border-t border-[#7a1f1f]/10 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#7a1f1f] tracking-wide">
                      DR. SHREEVARMA&apos;S LEGACY
                    </span>
                    <span className="text-[11px] text-[#5c494b]">Est. 1999</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleAboutLink();
            }}
            className="hover:text-[#7a1f1f] transition-colors"
          >
            About
          </a>
          <a
            href="/#treatments"
            onClick={(e) => {
              e.preventDefault();
              handleSectionLink('treatments');
            }}
            className="hover:text-[#7a1f1f] transition-colors"
          >
            Treatments
          </a>
          <button
            type="button"
            onClick={onShopClick}
            className="inline-flex items-center gap-1.5 text-[#261214] hover:text-[#7a1f1f] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#7a1f1f]" />
            <span>Shop</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#7a1f1f]" />
          </button>
        </nav>

        {/* Right Actions: Book Consultation followed by Get Franchise CTA */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onBookConsult()}
            className="text-[14px] font-semibold text-[#261214] hover:text-[#7a1f1f] px-3.5 py-2.5 rounded-full hover:bg-[#fdf8f5] transition-colors cursor-pointer"
          >
            Book Consultation
          </button>
          <a
            href="/franchise#req-franchise"
            onClick={(e) => {
              e.preventDefault();
              onNavigateFranchise();
            }}
            className="inline-flex items-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-semibold text-[14px] px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow cursor-pointer"
          >
            <span>Get Franchise</span>
            <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
          </a>
        </div>

        {/* Mobile Menu Trigger (Clean Logo Left + Hamburger Right) */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-10 h-10 rounded-full border border-[#7a1f1f]/25 flex items-center justify-center text-[#261214] hover:bg-[#fdf8f5] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#7a1f1f]/12 px-4 pt-3 pb-6 shadow-xl">
          <div className="flex flex-col space-y-1">
            {[
              { label: 'Home', id: 'top' },
              { label: 'Our Care', id: 'ecosystem' },
              { label: 'About', id: 'about' },
              { label: 'Treatments', id: 'treatments' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === 'about' ? handleAboutLink() : handleSectionLink(item.id)
                }
                className="w-full text-left px-3 py-3 rounded-xl text-[15px] font-medium text-[#261214] hover:bg-[#fdf8f5] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#7a1f1f]" />
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onShopClick();
              }}
              className="w-full text-left px-3 py-3 rounded-xl text-[15px] font-medium text-[#261214] bg-[#fdf8f5] flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#7a1f1f]" />
                Shop
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#7a1f1f]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4 pt-4 border-t border-[#7a1f1f]/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookConsult();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#fdf8f5] border border-[#7a1f1f]/15 text-[#261214] font-semibold text-[14px] py-3 rounded-full"
            >
              <Stethoscope className="w-4 h-4 text-[#7a1f1f]" />
              Book Consultation
            </button>
            <a
              href="/franchise#req-franchise"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onNavigateFranchise();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#7a1f1f] text-white font-semibold text-[14px] py-3 rounded-full"
            >
              <Building2 className="w-4 h-4 text-[#f2c679]" />
              <span>Get Franchise</span>
              <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
