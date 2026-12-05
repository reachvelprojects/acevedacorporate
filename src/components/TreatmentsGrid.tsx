import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, TreatmentProgram } from '../config/site';
import { Reveal } from './Reveal';

interface TreatmentsGridProps {
  onSelectTreatment: (treatment: TreatmentProgram) => void;
}

export const TreatmentsGrid: React.FC<TreatmentsGridProps> = ({ onSelectTreatment }) => {
  return (
    <section id="treatments" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-[1320px] mx-auto">
        {/* Centered Header (Prevekta Style) */}
        <Reveal>
          <div className="text-center max-w-[660px] mx-auto mb-9 sm:mb-11">
            <span className="inline-block text-[13px] font-medium text-[#7a1f1f] mb-1.5">
              Treatments
            </span>
            <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.14] text-[#261214]">
              Our Exclusive Treatments
            </h2>
          </div>
        </Reveal>

        {/* 6 Side-by-Side Cards on Desktop (2x3 on Mobile, 3x2 on Tablet, 6x1 on Laptop+) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {SITE_CONFIG.exclusiveTreatments.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 65} className="h-full">
              <div
                onClick={() => onSelectTreatment(item)}
                className="h-full group cursor-pointer rounded-[18px] bg-[#fcf7ef] hover:bg-[#f8efe3] p-2.5 pb-4 sm:p-3.5 sm:pb-5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_-18px_rgba(122,31,31,0.22)]"
              >
                {/* Clean Square Image Top */}
                <div className="w-full aspect-square rounded-[14px] overflow-hidden mb-3 sm:mb-3.5 bg-white">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>

                {/* Title & Concise Centered Description */}
                <h3 className="text-[15px] sm:text-[17px] lg:text-[18px] font-semibold tracking-[-0.015em] text-[#261214] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 sm:mt-2 px-0.5 text-[11.5px] sm:text-[12.5px] leading-[1.52] text-[#5c494b] flex-1">
                  {item.shortDesc}
                </p>

                {/* Centered Single-Line Pill CTA */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTreatment(item);
                  }}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#7a1f1f] hover:bg-[#5e1616] text-white text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <span>Know More</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#f2c679]" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
