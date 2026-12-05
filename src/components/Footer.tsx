import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, Clock } from 'lucide-react';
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8 pb-10 border-b border-[#7a1f1f]/12">
            {/* Left Brand Column: Aceveda Logo, Description & EBG Group Card */}
            <div className="lg:col-span-3">
              <img
                src={SITE_CONFIG.logoSrc}
                alt="Dr. Shreevarma's Aceveda Transparent Logo"
                className="h-16 w-auto object-contain mb-4"
              />
              <p className="text-[14px] font-semibold text-[#7a1f1f]">{SITE_CONFIG.tagline}</p>
              <p className="mt-2 text-[13.5px] text-[#5c494b] leading-relaxed">
                Modern clinical Ayurveda &amp; Siddha healthcare backed by 25+ years of clinical
                mastery, 100+ physicians, and GMP-certified herbal formulations.
              </p>

              {/* EBG Group Company Card (Matched to Aceveda Logo Maroon #7a1f1f) */}
              <a
                href="https://theebg.com"
                target="_blank"
                rel="noreferrer"
                className="mt-5 group inline-flex items-center gap-3.5 rounded-[14px] bg-[#7a1f1f] hover:bg-[#5e1616] border border-[#f2c679]/35 px-4 py-2.5 shadow-sm transition-all"
              >
                <img
                  src="/assets/ebg-logo.png"
                  alt="EBG Group"
                  className="h-6 w-auto object-contain shrink-0"
                />
                <div className="border-l border-white/25 pl-3 leading-tight text-left">
                  <p className="text-[12px] font-medium text-white whitespace-nowrap">
                    An <span className="text-[#f2c679] font-semibold">EBG</span> Group Company
                  </p>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-white/85 group-hover:text-[#f2c679] transition-colors">
                    <span>theebg.com</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </a>
            </div>

            {/* Center Navigation Columns */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-7 lg:px-4">
              <div>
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

              <div>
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
                      Chief Physician
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h4 className="text-[14px] font-bold text-[#261214] mb-4">Quick Links</h4>
                <ul className="space-y-2.5 text-[14px] text-[#5c494b]">
                  <li>
                    <button
                      type="button"
                      onClick={onBookConsult}
                      className="hover:text-[#7a1f1f] transition-colors cursor-pointer text-left"
                    >
                      Book Consultation
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onShopClick}
                      className="inline-flex items-center gap-1 whitespace-nowrap text-left font-semibold text-[#7a1f1f] hover:underline transition-colors cursor-pointer"
                    >
                      <span>Shop Formulations</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <a
                      href="/franchise#req-franchise"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateFranchise();
                      }}
                      className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[#7a1f1f] hover:underline transition-colors"
                    >
                      <span>Get Franchise</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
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
            </div>

            {/* Right Column: Contact Number, Email & Corporate Address */}
            <div className="lg:col-span-3">
              <h4 className="text-[14px] font-bold text-[#261214] mb-4">Contact Us</h4>
              <div className="space-y-3 text-[13.5px] text-[#5c494b]">
                <p className="flex items-start gap-2.5 font-semibold text-[#261214]">
                  <Phone className="w-4 h-4 text-[#7a1f1f] shrink-0 mt-0.5" />
                  <span>
                    {SITE_CONFIG.contact.helplinePrimary}
                    <span className="block font-medium text-[#5c494b] mt-0.5">
                      {SITE_CONFIG.contact.helplineSecondary}
                    </span>
                  </span>
                </p>

                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#7a1f1f] shrink-0" />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-medium text-[#261214] hover:text-[#7a1f1f] transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>

                <p className="flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#7a1f1f] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.contact.corporateAddress}</span>
                </p>

                <p className="flex items-center gap-2.5 text-[12.5px] text-[#5c494b]/90 pt-0.5">
                  <Clock className="w-4 h-4 text-[#7a1f1f] shrink-0" />
                  <span>{SITE_CONFIG.contact.hours}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#5c494b]">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.fullBrandName}. All rights reserved.</p>
            <p className="font-medium text-[#261214]">
              Integrated Ayurveda Ecosystem • {SITE_CONFIG.parentEntity}
            </p>
          </div>
        </div>
      </Reveal>

      {/* Subtle Bottom-Right Watermark */}
      <img
        src={SITE_CONFIG.logoSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -bottom-10 right-6 w-[220px] opacity-[0.04]"
      />
    </footer>
  );
};
