import React, { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { Server, Layers } from 'lucide-react';
import WireframeBuildAnimation from './WireframeBuildAnimation';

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
    id: 'backend-management',
    index: '02 / Service',
    title: 'Backend & API Management',
    description:
      'Reliable REST APIs, custom authentication, relational databases, and ongoing server monitoring so your product stays fast and secure.',
    highlights: ['Node.js & Express', 'Auth & Databases', 'Ongoing Maintenance'],
    visual: 'backend-placeholder',
    icon: Server,
  },
  {
    id: 'fullstack-apps',
    index: '03 / Service',
    title: 'Full-Stack Web Apps',
    description:
      'Complete end-to-end web applications combining polished frontends, scalable backends, cloud deployment, and continuous management.',
    highlights: ['End-to-End Build', 'Cloud Deployment', 'Long-Term Support'],
    visual: 'fullstack-placeholder',
    icon: Layers,
  },
];

const ServiceRow = ({ service, isLast }) => {
  const visualRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start end', 'center center'],
  });

  const PlaceholderIcon = service.icon;

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center py-16 sm:py-24 lg:py-28 ${
        !isLast ? 'border-b border-white/10' : ''
      }`}
    >
      {/* Left Text Column */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-5 space-y-5"
      >
        <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.2em] text-[#00FFD1]/80 font-mono">
          {service.index}
        </span>

        <h3 className="text-3xl sm:text-4xl font-semibold text-white leading-tight tracking-tight">
          {service.title}
        </h3>

        <p className="text-white/75 text-base sm:text-lg leading-relaxed">
          {service.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {service.highlights.map((item) => (
            <span
              key={item}
              className="text-xs font-mono text-[#00FFD1] border border-[#00FFD1]/35 bg-[#00FFD1]/10 px-3 py-1.5 rounded-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Right Visual Column */}
      <div
        ref={visualRef}
        className="lg:col-span-7 flex items-center justify-center lg:justify-end"
      >
        {service.visual === 'wireframe' ? (
          <WireframeBuildAnimation progress={scrollYProgress} />
        ) : (
          <div className="w-full max-w-xl aspect-[16/10] rounded-xl border border-dashed border-white/15 bg-white/[0.02] flex flex-col items-center justify-center gap-3 text-center px-6">
            <div className="p-3.5 rounded-full bg-[#00FFD1]/10 border border-[#00FFD1]/30">
              {PlaceholderIcon && (
                <PlaceholderIcon className="w-6 h-6 text-[#00FFD1]" />
              )}
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/45 font-mono">
              Animation Coming Next
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="px-6 md:px-[7.6923%] py-20 lg:py-28 relative z-10 overflow-x-clip"
    >
      <div className="w-full max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-semibold mb-4 lg:mb-8 text-[#00FFD1] section-title"
        >
          Services
        </motion.h2>

        <div>
          {SERVICE_LIST.map((service, index) => (
            <ServiceRow
              key={service.id}
              service={service}
              isLast={index === SERVICE_LIST.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
