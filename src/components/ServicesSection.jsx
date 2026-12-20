import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll } from 'motion/react';
import { Layers } from 'lucide-react';
import WireframeBuildAnimation from './WireframeBuildAnimation';
import FullStackStackAnimation from './FullStackStackAnimation';

const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
};

const SERVICE_LIST = [
  {
    id: 'website-development',
    index: '01 / Service',
    title: 'Website Development',
    description:
      'Fast, responsive landing pages, portfolios, and modern frontend experiences built with React, Tailwind CSS, and smooth scroll-driven interactions.',
    highlights: ['Responsive UI', 'Smooth Animations', 'SEO & Performance'],
    visual: 'wireframe',
  },
  {
    id: 'fullstack-apps',
    index: '02 / Service',
    title: 'Full-Stack Web Apps',
    description:
      'Complete end-to-end web applications combining polished frontends, scalable backends, and continuous management.',
    highlights: ['End-to-End Build', 'Long-Term Support'],
    visual: 'fullstack',
    icon: Layers,
  },
];

const ServiceRow = ({ service, isLast, isDesktop }) => {
  const containerRef = useRef(null);
  const visualRef = useRef(null);

  // Desktop: sticky pinned stage — text stays centered below navbar while animation scrubs 0 -> 1.
  // Mobile/Tablet: natural vertical flow — text never pushes off-screen and animation scrubs
  // cleanly while the visual frame travels into the center of the viewport.
  const { scrollYProgress: desktopProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const { scrollYProgress: mobileProgress } = useScroll({
    target: visualRef,
    offset: ['start 92%', 'center 52%'],
  });

  const activeProgress = isDesktop ? desktopProgress : mobileProgress;

  return (
    <div
      ref={containerRef}
      className={`relative ${isDesktop ? 'h-[200vh]' : 'py-12 sm:py-16'} ${
        !isLast ? 'border-b border-white/10' : ''
      }`}
    >
      <div
        className={
          isDesktop
            ? 'sticky top-0 h-screen flex items-center pt-24 pb-12'
            : 'w-full'
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center w-full">
          {/* Left Text Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.2em] text-[#00FFD1]/80 font-mono">
              {service.index}
            </span>

            <h3 className="text-3xl sm:text-4xl font-semibold text-white leading-tight tracking-tight">
              {service.title}
            </h3>

            <p className="text-white/75 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {service.highlights.map((item) => (
                <span
                  key={item}
                  className="text-xs font-mono text-[#00FFD1] border border-[#00FFD1]/35 bg-[#00FFD1]/10 px-3 py-1.5 rounded-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Minimal scroll progress hairline */}
            <div className="pt-2 max-w-[180px]">
              <div className="relative h-px w-full bg-white/15 overflow-hidden">
                <motion.span
                  style={{ scaleX: activeProgress, transformOrigin: 'left' }}
                  className="absolute inset-0 bg-[#00FFD1] will-change-transform"
                />
              </div>
            </div>
          </div>

          {/* Right Visual Column */}
          <div
            ref={visualRef}
            className="lg:col-span-7 w-full flex items-center justify-center lg:justify-end"
          >
            {service.visual === 'wireframe' ? (
              <WireframeBuildAnimation progress={activeProgress} />
            ) : (
              <FullStackStackAnimation progress={activeProgress} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ServicesSection = () => {
  const isDesktop = useIsDesktop();

  return (
    <section
      id="services"
      className="px-5 sm:px-6 md:px-[7.6923%] pt-20 lg:pt-28 pb-12 relative z-10 overflow-x-clip"
    >
      <div className="w-full max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-semibold mb-4 lg:mb-6 text-[#00FFD1] section-title"
        >
          Services
        </motion.h2>

        <div>
          {SERVICE_LIST.map((service, index) => (
            <ServiceRow
              key={service.id}
              service={service}
              isLast={index === SERVICE_LIST.length - 1}
              isDesktop={isDesktop}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
