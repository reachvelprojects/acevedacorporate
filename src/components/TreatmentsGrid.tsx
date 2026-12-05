import React from 'react';
import {
  ArrowUpRight,
  Bone,
  Activity,
  HeartHandshake,
  Sparkles,
  Leaf,
  BrainCircuit,
} from 'lucide-react';
import { SITE_CONFIG, TreatmentProgram } from '../config/site';
import { Reveal } from './Reveal';

interface TreatmentsGridProps {
  onSelectTreatment: (treatment: TreatmentProgram) => void;
}

const iconByTreatmentId: Record<string, React.ComponentType<{ className?: string }>> = {
  'joint-spine': Bone,
  metabolic: Activity,
  'stree-care': HeartHandshake,
  'skin-derma': Sparkles,
  'digestive-gut': Leaf,
  'neuro-respiratory': BrainCircuit,
};

export const TreatmentsGrid: React.FC<TreatmentsGridProps> = ({ onSelectTreatment }) => {
  return (
    <section id="treatments" className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-[1340px] mx-auto">
        {/* Centered Header */}
        <Reveal>
          <div className="text-center max-w-[660px] mx-auto mb-8 sm:mb-10">
            <span className="inline-block text-[13px] font-semibold tracking-[0.06em] text-[#7a1f1f] mb-2">
              Treatments
            </span>
            <h2 className="text-[34px] sm:text-[44px] lg:text-[50px] font-bold tracking-[-0.03em] leading-[1.12] text-[#261214]">
              Our Exclusive Treatments
            </h2>
          </div>
        </Reveal>

        {/* 6 Side-by-Side Fluid Visual Cards with Staggered Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5">
          {SITE_CONFIG.exclusiveTreatments.map((item, idx) => {
            const Icon = iconByTreatmentId[item.id] ?? Sparkles;
            return (
              <Reveal key={item.id} delay={idx * 70} className="h-full">
                <div
                  onClick={() => onSelectTreatment(item)}
                  className="h-full group cursor-pointer rounded-[22px] bg-[#fdf7f2] hover:bg-[#faf0ea] border border-[#7a1f1f]/8 p-3.5 pb-5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-18px_rgba(122,31,31,0.20)]"
                >
                  {/* Relatable Image Top with Floating Specialty Icon */}
                  <div className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden mb-4 bg-white">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/92 backdrop-blur-sm shadow-sm flex items-center justify-center text-[#7a1f1f]"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Short Title & Fluid 2-Line Copy */}
                  <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#261214] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 px-1 text-[13px] leading-[1.55] text-[#5c494b] flex-1">
                    {item.shortDesc}
                  </p>

                  {/* Centered Pill Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTreatment(item);
                    }}
                    className="mt-5 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#f5dfdf] group-hover:bg-[#7a1f1f] text-[#7a1f1f] group-hover:text-white text-[13px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>Know More</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
