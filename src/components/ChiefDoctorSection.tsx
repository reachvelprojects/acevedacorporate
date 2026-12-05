import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface ChiefDoctorSectionProps {
  onBookDoctor: (doctorName: string) => void;
  onOpenDoctorsDirectory: () => void;
}

export const ChiefDoctorSection: React.FC<ChiefDoctorSectionProps> = ({
  onOpenDoctorsDirectory,
}) => {
  return (
    <section id="about" className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10 bg-white overflow-x-clip">
      <div className="max-w-[1220px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Concise Editorial Bio (Prevekta Proportions) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <Reveal variant="right">
              <span className="inline-block text-[13px] font-medium text-[#7a1f1f] mb-2">
                Our Chief Doctor
              </span>
              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#261214]">
                Meet Dr. Shreevarma
              </h2>

              <p className="mt-4 text-[15px] sm:text-[15.5px] text-[#5c494b] leading-[1.68] max-w-[500px]">
                Dr. Shreevarma is a dedicated Ayurvedic &amp; Siddha physician with over 25 years of
                clinical experience in holistic healing since founding Shree Varma Gurukulam in
                1999. Known for his compassionate approach and deep root-cause diagnostic mastery,
                he leads Aceveda&apos;s integrated wellness centers serving mind, body, and spirit.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onOpenDoctorsDirectory}
                  className="inline-flex items-center gap-2 bg-[#7a1f1f] hover:bg-[#5e1616] text-white font-semibold text-[13.5px] sm:text-[14px] px-5 py-2.5 sm:py-3 rounded-full transition-all shadow-xs cursor-pointer"
                >
                  <span>Meet our Doctors</span>
                  <ArrowUpRight className="w-4 h-4 text-[#f2c679]" />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Landscape Editorial Photo with Subtle Glow */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative flex justify-center lg:justify-end">
            <Reveal variant="scale" delay={120} className="w-full max-w-[500px] relative">
              <div className="absolute -inset-6 hero-radial-glow pointer-events-none" />
              <div className="relative rounded-[18px] overflow-hidden hairline-card bg-[#fdf8f5]">
                <img
                  src="/assets/dr-shreevarma-v2.webp"
                  alt="Dr. Shreevarma - Chief Ayurvedic Physician"
                  className="w-full aspect-[4/3] object-cover object-[center_16%]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
