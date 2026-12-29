import React, { useState, useEffect } from 'react';
import { motion, useTransform, useMotionValue } from 'motion/react';
import { ArrowRight, Sparkles, Mail, Copy, Check } from 'lucide-react';
import { personalInfo, social } from '../pageData';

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

const HeroSection = ({ onScrollToSection, scrollProgress }) => {
  const [istTime, setIstTime] = useState(formatIST);
  const [copied, setCopied] = useState(false);

  const heroTitles =
    personalInfo.titles && personalInfo.titles.length > 0
      ? personalInfo.titles
      : [personalInfo.title];

  const [titleIndex, setTitleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullTitle = heroTitles[titleIndex % heroTitles.length];
    let timeout;

    if (!isDeleting && typedText === currentFullTitle) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && typedText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % heroTitles.length);
      }, 300);
    } else {
      timeout = setTimeout(
        () => {
          setTypedText((prev) =>
            isDeleting
              ? currentFullTitle.slice(0, prev.length - 1)
              : currentFullTitle.slice(0, prev.length + 1)
          );
        },
        isDeleting ? 40 : 75
      );
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, titleIndex, heroTitles]);

  const fallbackProgress = useMotionValue(0);
  const progress = scrollProgress || fallbackProgress;

  // Multi-layer depth parallax driven directly by scroll (Lenis handles smoothing)
  const glowY = useTransform(progress, [0, 1], [0, 48]);
  const glowOpacity = useTransform(progress, [0, 1], [1, 0.35]);

  const wordmarkY = useTransform(progress, [0, 1], ['0%', '22%']);
  const wordmarkScale = useTransform(progress, [0, 1], [1, 0.94]);
  const wordmarkOpacity = useTransform(progress, [0, 1], [1, 0.35]);

  const portraitY = useTransform(progress, [0, 1], ['0%', '-6%']);
  const portraitScale = useTransform(progress, [0, 1], [1, 1.04]);

  const foregroundY = useTransform(progress, [0, 1], ['0%', '-14%']);
  const foregroundOpacity = useTransform(progress, [0, 0.85], [1, 0]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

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
    <div className="relative w-full h-full flex flex-col justify-end bg-black overflow-hidden select-none">
      {/* Subtle radial glow behind portrait using site accent */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY, opacity: glowOpacity }}
        className="pointer-events-none absolute inset-0 will-change-transform bg-[radial-gradient(ellipse_at_50%_34%,rgba(0,255,209,0.18)_0%,transparent_58%)] md:bg-[radial-gradient(ellipse_at_55%_45%,rgba(0,255,209,0.14)_0%,transparent_60%)]"
      />

      {/* Massive Background Condensed Wordmark (deepest parallax layer) */}
      <motion.div
        aria-hidden="true"
        style={{ y: wordmarkY, scale: wordmarkScale, opacity: wordmarkOpacity }}
        className="pointer-events-none absolute inset-x-0 top-[68px] sm:top-[76px] md:top-[96px] flex justify-center items-start z-0 px-2 will-change-transform"
      >
        <span
          className="uppercase font-normal leading-[0.82] tracking-[-0.03em] text-center whitespace-nowrap"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(5.2rem, 29vw, 29rem)',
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
      </motion.div>

      {/* Foreground Profile Cutout (mid parallax layer) */}
      <motion.div
        style={{ y: portraitY, scale: portraitScale }}
        className="pointer-events-none absolute inset-x-0 top-[118px] bottom-[250px] sm:top-[128px] sm:bottom-[230px] md:inset-x-0 md:top-auto md:bottom-0 z-10 flex justify-center items-end will-change-transform"
      >
        <div className="relative w-[96vw] sm:w-[76vw] md:w-[54vw] lg:w-[44vw] max-w-[660px] h-full md:h-[82vh] flex items-end justify-center">
          <img
            src={personalInfo.profileImage}
            alt={personalInfo.name}
            className="w-full h-full object-contain object-bottom scale-[1.06] sm:scale-[1.03] md:scale-100 origin-bottom drop-shadow-[0_0_50px_rgba(0,0,0,0.9)]"
          />
          {/* Smooth bottom fade into #000000 */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 md:h-28 bg-gradient-to-t from-black via-black/80 to-transparent"
          />
        </div>
      </motion.div>

      {/* Bottom dark scrim on mobile so overlaid text & buttons always stay crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none md:hidden absolute inset-x-0 bottom-0 h-[50vh] z-10 bg-gradient-to-t from-black via-black/92 to-transparent"
      />

      {/* Main Overlay Content (foreground parallax layer) */}
      <motion.div
        style={{ y: foregroundY, opacity: foregroundOpacity }}
        className="relative z-20 px-5 sm:px-8 md:px-12 pb-5 sm:pb-7 md:pb-12 pt-2 md:pt-4 will-change-transform"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-5 md:gap-8">
          {/* Left Column */}
          <div className="w-full md:max-w-md space-y-2.5 sm:space-y-3 md:space-y-4 pointer-events-auto">
            <div>
              <p
                className="text-2xl sm:text-3xl md:text-4xl text-white/95 -mb-1 sm:-mb-2"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Hello, I&apos;m
              </p>
              <h1
                className="text-[3.1rem] sm:text-6xl md:text-7xl lg:text-8xl uppercase font-normal leading-[0.88] tracking-[0.01em] text-white"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                <span className="inline md:block mr-2 md:mr-0">{firstName}</span>
                {lastName && <span className="inline md:block">{lastName}</span>}
              </h1>
            </div>

            <div className="space-y-1">
              <p
                className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.16em] text-[#00FFD1] font-semibold min-h-[1.25rem] flex items-center"
                aria-label={heroTitles[titleIndex % heroTitles.length]}
              >
                <span>{typedText}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1em] bg-[#00FFD1] ml-1 animate-pulse"
                />
              </p>
              <p className="text-xs sm:text-sm text-white/75 max-w-[320px] md:max-w-xs leading-relaxed">
                {personalInfo.bio}
              </p>
            </div>

            {/* Primary & Secondary Buttons */}
            <div className="flex items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => onScrollToSection('contact')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#00FFD1] text-black hover:bg-[#00FFD1]/90 px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold tracking-wide transition-transform duration-300 hover:scale-[1.03] hero-button whitespace-nowrap"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('projects')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-black/60 backdrop-blur-sm border border-white/25 text-white hover:border-[#00FFD1] hover:text-[#00FFD1] px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-medium tracking-wide transition-all duration-300 whitespace-nowrap"
              >
                View My Work
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col md:items-end justify-between gap-3 md:gap-12 pointer-events-auto">
            {/* Subtle Tagline Callout (desktop only) */}
            <div className="hidden md:flex items-center gap-3 max-w-[230px]">
              <span className="w-8 h-8 rounded-full border border-[#00FFD1]/50 bg-[#00FFD1]/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-[#00FFD1]" />
              </span>
              <p className="text-xs text-white/75 leading-relaxed">
                {personalInfo.tagline}
              </p>
            </div>

            {/* Bottom-Right IST Clock, Reply Note & Social Icons */}
            <div className="flex flex-col gap-2.5 md:gap-3 md:items-end border-t md:border-t-0 border-white/10 pt-3 md:pt-0">
              <div className="flex items-end justify-between md:block md:text-right w-full">
                <div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#00FFD1] font-mono mb-0.5 md:mb-1">
                    IST · India
                  </p>
                  <p className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-tight tabular-nums leading-none">
                    {istTime}
                  </p>
                </div>
                <p className="text-[11px] sm:text-xs md:text-sm text-white/65 md:mt-2 text-right">
                  {personalInfo.replyNote}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between md:justify-end gap-2 md:gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-white/60 hover:text-[#00FFD1] transition-colors duration-300 p-1"
                  aria-label="Email"
                  title={`Email: ${personalInfo.email}`}
                >
                  <Mail className="w-5 h-5" />
                </a>
                {social.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-[#00FFD1] transition-colors duration-300 p-1"
                    aria-label={platform.name}
                    title={platform.name}
                  >
                    <platform.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Center-Bottom Email with Minimal Copy Button */}
        <div className="mt-2.5 md:mt-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-12 flex items-center justify-center gap-2 pointer-events-auto border-t border-white/10 md:border-t-0 pt-2 md:pt-0">
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-xs sm:text-sm text-white/70 hover:text-white transition-colors duration-200 tracking-wide font-mono"
          >
            {personalInfo.email}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? 'Email copied' : 'Copy email'}
            title={copied ? 'Copied!' : 'Copy email'}
            className="text-white/50 hover:text-[#00FFD1] transition-colors duration-200 p-1"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#00FFD1]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
