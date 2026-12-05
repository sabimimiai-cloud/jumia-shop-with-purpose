import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { COVER_HERO_IMAGE } from '../data/missions';
import { useStore } from '../context/StoreContext';

export const OpeningCover: React.FC = () => {
  const { enterApp } = useStore();
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#222222] flex flex-col justify-between">
      {/* Minimal Top Brand Strip */}
      <header className="w-full max-w-[1180px] mx-auto px-5 sm:px-8 py-6 flex items-center justify-between border-b border-black/[0.06]">
        <div className="flex items-baseline gap-2.5 whitespace-nowrap">
          <span className="font-display text-xl font-extrabold tracking-tight text-[#222222]">
            JUMIA
          </span>
          <span aria-hidden="true" className="text-[#777777]">·</span>
          <span className="text-sm font-medium text-[#777777]">Shop With Purpose</span>
        </div>
        <span className="text-xs text-[#777777] whitespace-nowrap">Concept Prototype</span>
      </header>

      {/* Main Cover Composition */}
      <main className="w-full max-w-[1180px] mx-auto px-5 sm:px-8 py-10 lg:py-16 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch w-full">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F68B1E] mb-4">
              Mission-Based Shopping Experience
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#222222] leading-[1.08] [text-wrap:balance]">
              JUMIA
              <span className="block mt-1 text-[#222222]">
                SHOP WITH <span className="text-[#F68B1E]">PURPOSE.</span>
              </span>
            </h1>

            <p className="mt-4 font-display text-xl sm:text-2xl font-medium text-[#222222]/90 [text-wrap:balance]">
              Find what you need. Make every choice count.
            </p>

            <p className="mt-5 text-base sm:text-lg text-[#777777] leading-relaxed max-w-lg">
              “Tell us what you’re shopping for. We’ll help you organise your next purchase.”
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#222222] max-w-lg">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F68B1E] shrink-0" />
                <span>Start from a life goal or budget</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F68B1E] shrink-0" />
                <span>Compare specs side by side</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F68B1E] shrink-0" />
                <span>Track Naira spending live</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F68B1E] shrink-0" />
                <span>Save and refine shopping plans</span>
              </div>
            </div>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={enterApp}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#F68B1E] hover:bg-[#E07810] text-white font-display font-semibold text-sm tracking-wide rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F68B1E]"
              >
                <span>START EXPLORING</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#777777] leading-snug">
                No sign-up required to explore the prototype.
              </span>
            </div>
          </div>

          {/* Right Lifestyle Image Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#F5F5F5] border border-black/[0.06]">
              {!imgError ? (
                <img
                  src={COVER_HERO_IMAGE}
                  alt="Sunlit contemporary Nigerian living space prepared with home essentials and workspace setup"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F5F5F5]">
                  <p className="font-display text-lg font-semibold text-[#222222]">
                    Organised Shopping Starts With Purpose
                  </p>
                  <p className="text-sm text-[#777777] mt-1">
                    New Home · Back to School · Work Setup · New Baby · Travel Ready
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/75 via-black/35 to-transparent text-white">
                <p className="text-xs font-medium text-white/85">
                  New Home · Back to School · Work Setup · New Baby · Travel Ready · Shop on a Budget
                </p>
                <p className="text-sm sm:text-base font-medium mt-1">
                  Organise several purchases together without losing track of your Naira budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Secondary Disclaimer Footer */}
      <footer className="w-full max-w-[1180px] mx-auto px-5 sm:px-8 py-5 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#777777]">
        <p className="font-medium text-[#222222]/80">
          Independent concept experience. Not affiliated with Jumia.
        </p>
        <p>Demonstration product catalogue and illustrative Naira prices only.</p>
      </footer>
    </div>
  );
};
