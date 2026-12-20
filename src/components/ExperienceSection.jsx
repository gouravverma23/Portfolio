import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Briefcase } from 'lucide-react';

const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e) => setIsDesktop(e.matches);

    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isDesktop;
};

const ExperienceBlock = ({ exp, index, isLast, isDesktop }) => {
  const blockRef = useRef(null);

  // Drive parallax directly from scrollYProgress — Lenis already provides smooth inertia,
  // so skipping double-damping with useSpring keeps motion crisp and lag-free.
  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ['start end', 'end start'],
  });

  // Differential-speed parallax without sticky pinning:
  // Left column drifts down slightly (appears to scroll slower than the page).
  // Right column drifts up faster (glides past the left column smoothly).
  const leftParallaxY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const rightParallaxY = useTransform(scrollYProgress, [0, 1], [90, -90]);

  const indexLabel = `${String(index + 1).padStart(2, '0')} / Experience`;

  return (
    <div
      ref={blockRef}
      className={`relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start lg:items-center py-14 sm:py-20 lg:py-36 lg:pl-12 ${
        !isLast ? 'border-b border-white/10' : ''
      }`}
    >
      {/* Experience node on the outer connecting spine (desktop) */}
      <motion.span
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block absolute -left-[6px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#00FFD1] ring-4 ring-black z-10"
      />

      {/* Left Column — slower parallax speed (no sticky lock) */}
      <motion.div
        style={isDesktop ? { y: leftParallaxY } : undefined}
        className="lg:col-span-5 space-y-5 will-change-transform"
      >
          <div className="flex items-center gap-4">
            {exp.logo ? (
              <div className="w-14 h-14 rounded-full p-0.5 border border-[#00FFD1]/40 bg-[#00FFD1]/5 flex-shrink-0 overflow-hidden">
                <img
                  src={exp.logo}
                  alt={exp.company}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            ) : (
              <div className="w-14 h-14 rounded-full bg-[#00FFD1]/10 border border-[#00FFD1]/40 flex items-center justify-center text-[#00FFD1] flex-shrink-0">
                <Briefcase className="w-6 h-6" />
              </div>
            )}
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-[#00FFD1]/80 font-mono">
              {indexLabel}
            </span>
          </div>

          <h3 className="text-3xl md:text-4xl font-semibold text-white leading-tight tracking-tight">
            {exp.role}
          </h3>

          <div className="space-y-1.5">
            <p className="text-base md:text-lg text-[#00FFD1] font-medium">
              {exp.company}
            </p>
            <p className="text-sm md:text-base text-[#00FFD1]/70 font-mono">
              {exp.duration}
            </p>
          </div>
      </motion.div>

      {/* Right Scrolling Bullet Cards Column — faster parallax speed */}
      <motion.div
        style={isDesktop ? { y: rightParallaxY } : undefined}
        className="lg:col-span-7 flex flex-col gap-4 sm:gap-6 md:gap-8 will-change-transform"
      >
        {exp.responsibilities.map((resp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-start gap-3.5 sm:gap-4 p-5 sm:p-6 md:p-7 bg-white/[0.03] border border-white/10 rounded-xl hover:border-[#00FFD1]/40 transition-colors duration-300"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#00FFD1] flex-shrink-0 mt-2" />
            <p className="text-white/85 text-base md:text-lg leading-relaxed">
              {resp}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

const ExperienceSection = ({ items }) => {
  const isDesktop = useIsDesktop();
  const listRef = useRef(null);

  // Single outer vertical timeline spine connecting all experience entries together
  const { scrollYProgress: spineProgress } = useScroll({
    target: listRef,
    offset: ['start center', 'end center'],
  });

  return (
    <section
      id="experience"
      className="px-6 md:px-[7.6923%] py-20 lg:py-28 relative z-10 overflow-x-clip"
    >
      <div className="w-full max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold mb-4 lg:mb-8 text-[#00FFD1] section-title">
          Experience
        </h2>
        <div ref={listRef} className="relative">
          {/* Outer background spine (desktop) */}
          <span className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-white/10" />
          {/* Outer scroll-animated #00FFD1 spine connecting all experience blocks */}
          <motion.span
            style={{ scaleY: spineProgress, transformOrigin: 'top' }}
            className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#00FFD1] via-[#00FFD1] to-[#00FFD1]/40 will-change-transform"
          />

          {items.map((exp, index) => (
            <ExperienceBlock
              key={exp.id}
              exp={exp}
              index={index}
              isLast={index === items.length - 1}
              isDesktop={isDesktop}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
