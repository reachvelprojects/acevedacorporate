import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

interface FooterProps {
  onBookConsult: () => void;
  onNavigateFranchise: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onShopClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onBookConsult,
  onNavigateFranchise,
  onNavigateHome,
  onShopClick,
}) => {
  return (
    <footer className="relative bg-white border-t border-[#7a1f1f]/12 pt-12 pb-8 px-4 sm:px-6 lg:px-10 overflow-hidden">
      <Reveal className="max-w-[1260px] mx-auto relative z-10">
        <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#7a1f1f]/12">
          {/* Brand Column with Transparent PNG Logo */}
          <div className="lg:col-span-4">
            <img
              src={SITE_CONFIG.logoSrc}
              alt="Dr. Shreevarma's Aceveda Transparent Logo"
              className="h-16 w-auto object-contain mb-4"
            />
            <p className="text-[14px] font-semibold text-[#7a1f1f]">{SITE_CONFIG.tagline}</p>
            <p className="mt-2 text-[14px] text-[#5c494b] leading-relaxed max-w-[330px]">
              Modern clinical Ayurveda &amp; Siddha healthcare backed by 25+ years of clinical
              mastery, 100+ physicians, and GMP-certified herbal formulations.
            </p>

            {/* Helpline & Address */}
            <div className="mt-5 space-y-2 text-[13px] text-[#5c494b]">
              <p className="flex items-center gap-2 font-semibold text-[#261214]">
                <Phone className="w-4 h-4 text-[#7a1f1f] shrink-0" />
                <span>
                  {SITE_CONFIG.contact.helplinePrimary} / {SITE_CONFIG.contact.helplineSecondary}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#7a1f1f] shrink-0" />
                <span>{SITE_CONFIG.contact.email}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#7a1f1f] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.corporateAddress}</span>
              </p>
            </div>
          </div>

          {/* 4 Structured Navigation Columns */}
          <div className="lg:col-span-2">
            <h4 className="text-[14px] font-bold text-[#261214] mb-4">Ecosystem</h4>
            <ul className="space-y-2.5 text-[14px] text-[#5c494b]">
              <li>
                <a
                  href="/#ecosystem"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('ecosystem');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Aceveda Care™
                </a>
              </li>
              <li>
                <a
                  href="/#ecosystem"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('ecosystem');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Aceveda Cure™
                </a>
              </li>
              <li>
                <a
                  href="/#ecosystem"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('ecosystem');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Aceveda Nest™
                </a>
              </li>
              <li>
                <a
                  href="/#locations"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('locations');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  15+ Clinic Centers
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[14px] font-bold text-[#261214] mb-4">Clinical Care</h4>
            <ul className="space-y-2.5 text-[14px] text-[#5c494b]">
              <li>
                <a
                  href="/#treatments"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('treatments');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Ortho &amp; Joint Care
                </a>
              </li>
              <li>
                <a
                  href="/#treatments"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('treatments');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Metabolic &amp; Diabetes
                </a>
              </li>
              <li>
                <a
                  href="/#treatments"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('treatments');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Stree &amp; Skin Wellness
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('about');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Senior Doctors Panel
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[14px] font-bold text-[#261214] mb-4">Patients &amp; Shop</h4>
            <ul className="space-y-2.5 text-[14px] text-[#5c494b]">
              <li>
                <button
                  type="button"
                  onClick={onBookConsult}
                  className="hover:text-[#7a1f1f] transition-colors cursor-pointer text-left"
                >
                  Book Video Consult
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onShopClick}
                  className="inline-flex items-center gap-1 font-semibold text-[#7a1f1f] hover:text-[#5e1616] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#7a1f1f]" />
                  <span>Shop Formulations</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  WhatsApp Helpline
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[14px] font-bold text-[#261214] mb-4">Franchise &amp; Growth</h4>
            <ul className="space-y-2.5 text-[14px] text-[#5c494b]">
              <li>
                <a
                  href="/#investors"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('investors');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Growth Thesis
                </a>
              </li>
              <li>
                <a
                  href="/franchise#req-franchise"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateFranchise();
                  }}
                  className="font-semibold text-[#7a1f1f] hover:underline transition-colors inline-flex items-center gap-1"
                >
                  <span>Get Franchise</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="/#locations"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('locations');
                  }}
                  className="hover:text-[#7a1f1f] transition-colors"
                >
                  Clinic Footprint
                </a>
              </li>
              <li>
                <span className="text-[12px] text-[#5c494b]/80">
                  {SITE_CONFIG.contact.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#5c494b]">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.fullBrandName}. All rights reserved.</p>
          <p className="font-medium text-[#261214]">
            A Clinical &amp; Digital Wellness Platform by {SITE_CONFIG.parentEntity}
          </p>
        </div>
        </div>
      </Reveal>

      {/* Subtle Bottom-Right Watermark */}
      <img
        src={SITE_CONFIG.logoSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -bottom-10 right-6 w-[240px] opacity-[0.045]"
      />
    </footer>
  );
};
