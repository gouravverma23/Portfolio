import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import profileCutout from './ui/profilecutout.png';
import { personalInfo } from '../pageData';

const formatIST = () => {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
};

const HeroSection = ({ onScrollToSection }) => {
  const [istTime, setIstTime] = useState(formatIST);

  useEffect(() => {
    const timer = setInterval(() => {
      setIstTime(formatIST());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nameParts = personalInfo.name.split(' ');
  const firstName = nameParts[0] || personalInfo.name;
  const lastName = nameParts.slice(1).join(' ');

  return (
    <div className="relative w-full h-full flex flex-col justify-between bg-black overflow-hidden select-none">
      {/* Subtle radial glow behind portrait using site accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,rgba(0,255,209,0.14)_0%,transparent_60%)]"
      />

      {/* Massive Background Condensed Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[88px] sm:top-[92px] md:top-[96px] flex justify-center items-start z-0 px-2"
      >
        <span
          className="uppercase font-normal leading-[0.8] tracking-[-0.03em] text-center whitespace-nowrap"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(7.5rem, 26vw, 29rem)',
            transform: 'scaleX(0.84) scaleY(1.18)',
            transformOrigin: 'top center',
            background:
              'linear-gradient(180deg, rgba(0, 255, 209, 0.92) 0%, rgba(0, 255, 209, 0.58) 52%, rgba(0, 0, 0, 0) 98%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          PORTFOLIO
        </span>
      </div>

      {/* Foreground Profile Cutout anchored bottom-center */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center items-end">
        <div className="relative w-[88vw] sm:w-[68vw] md:w-[54vw] lg:w-[44vw] max-w-[660px] h-[66vh] sm:h-[74vh] md:h-[82vh] flex items-end justify-center">
          <img
            src={profileCutout}
            alt={personalInfo.name}
            className="w-full h-full object-contain object-bottom drop-shadow-[0_0_50px_rgba(0,0,0,0.9)]"
          />
          {/* Smooth bottom fade into #000000 */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/75 to-transparent"
          />
        </div>
      </div>

      {/* Main Overlay Content (Left Name/Buttons + Right Tagline/IST Clock) */}
      <div className="relative z-20 flex-1 flex flex-col justify-end px-6 md:px-12 pb-8 md:pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Left Column */}
          <div className="max-w-md space-y-4 pointer-events-auto">
            <div>
              <p
                className="text-2xl sm:text-3xl md:text-4xl text-white/95 -mb-1 sm:-mb-2"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Hello, I&apos;m
              </p>
              <h1
                className="text-6xl sm:text-7xl lg:text-8xl uppercase font-normal leading-[0.88] tracking-[0.01em] text-white"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                <span className="block">{firstName}</span>
                {lastName && <span className="block">{lastName}</span>}
              </h1>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm uppercase tracking-[0.16em] text-[#00FFD1] font-semibold">
                {personalInfo.title}
              </p>
              <p className="text-xs sm:text-sm text-white/70 max-w-xs leading-relaxed">
                Building fast full-stack web apps, AI/ML solutions, and scalable backend systems with clean design.
              </p>
            </div>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onScrollToSection('contact')}
                className="inline-flex items-center gap-2 bg-[#00FFD1] text-black hover:bg-[#00FFD1]/90 px-5 sm:px-6 py-3 text-sm sm:text-base font-semibold tracking-wide transition-transform duration-300 hover:scale-[1.03] hero-button"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('projects')}
                className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-sm border border-white/25 text-white hover:border-[#00FFD1] hover:text-[#00FFD1] px-5 sm:px-6 py-3 text-sm sm:text-base font-medium tracking-wide transition-all duration-300"
              >
                View My Work
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col md:items-end justify-between gap-6 md:gap-12 pointer-events-auto">
            {/* Subtle Tagline Callout */}
            <div className="hidden md:flex items-center gap-3 max-w-[230px]">
              <span className="w-8 h-8 rounded-full border border-[#00FFD1]/50 bg-[#00FFD1]/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-[#00FFD1]" />
              </span>
              <p className="text-xs text-white/75 leading-relaxed">
                {personalInfo.tagline}
              </p>
            </div>

            {/* Bottom-Right IST Clock & Reply Note */}
            <div className="md:text-right border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#00FFD1] font-mono mb-1">
                IST · India
              </p>
              <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight tabular-nums leading-none">
                {istTime}
              </p>
              <p className="text-xs sm:text-sm text-white/65 mt-2">
                I usually reply within a day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
