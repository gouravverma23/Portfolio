import React, { useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

const ABOUT_TEXT =
  'I’m Gaurav Verma, a Computer Science student at USICT, GGSIPU building full-stack web apps, AI/ML solutions, and scalable backend systems—turning hard engineering problems into fast, minimal digital products.';

const SPRING_CONFIG = {
  stiffness: 120,
  damping: 30,
  mass: 0.4,
  restDelta: 0.001,
};

const RevealWord = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block mr-[0.28em] will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
};

const HeroAboutTransition = ({ heroContent }) => {
  const aboutRef = useRef(null);

  const words = useMemo(() => ABOUT_TEXT.split(' '), []);

  // Track Hero exit as About slides up over the sticky Hero (0 -> 1 over 100vh)
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'start start'],
  });

  const smoothHeroProgress = useSpring(heroScrollProgress, SPRING_CONFIG);
  const heroScale = useTransform(smoothHeroProgress, [0, 1], [1, 0.9]);
  const heroOpacity = useTransform(smoothHeroProgress, [0, 1], [1, 0]);
  const heroY = useTransform(smoothHeroProgress, [0, 1], ['0%', '-10%']);

  // Track About text reveal while sticky viewport is pinned
  const { scrollYProgress: aboutScrollProgress } = useScroll({
    target: aboutRef,
    offset: ['start start', 'end end'],
  });

  const smoothAboutProgress = useSpring(aboutScrollProgress, SPRING_CONFIG);

  return (
    <div className="relative bg-black">
      {/* Hero Section (sticky background layer) */}
      <section
        id="home"
        className="sticky top-0 h-screen h-[100svh] z-0 flex items-center justify-center overflow-hidden"
      >
        <motion.div
          style={{
            scale: heroScale,
            opacity: heroOpacity,
            y: heroY,
          }}
          className="w-full h-full flex items-center justify-center will-change-transform"
        >
          {typeof heroContent === 'function'
            ? heroContent(heroScrollProgress)
            : heroContent}
        </motion.div>
      </section>

      {/* About Section (slides directly over fading Hero) */}
      <section
        ref={aboutRef}
        id="about"
        className="relative z-10 h-[220vh] bg-black"
      >
        <div className="sticky top-0 h-screen h-[100svh] flex items-center px-5 sm:px-8 md:px-[7.6923%]">
          <div className="w-full max-w-5xl mx-auto">
            <h2 className="text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] text-[#00FFD1] font-medium mb-6 md:mb-8">
              About Me
            </h2>
            <p className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.45] sm:leading-[1.38] md:leading-[1.35] tracking-tight text-white">
              {words.map((word, index) => {
                const start = index / words.length;
                const end = (index + 1) / words.length;
                return (
                  <RevealWord
                    key={`${word}-${index}`}
                    word={word}
                    progress={smoothAboutProgress}
                    range={[start, end]}
                  />
                );
              })}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroAboutTransition;
