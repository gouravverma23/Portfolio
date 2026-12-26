import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { CardContent, CardHeader, CardTitle } from './ui/card';

const SkillGroup = ({ group }) => {
  const [expandedSkills, setExpandedSkills] = useState({});

  const toggleSkill = (skillName) => {
    setExpandedSkills((prev) => ({
      ...prev,
      [skillName]: !prev[skillName],
    }));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {group.items.map((skill, idx) => {
        const isExpanded = Boolean(expandedSkills[skill.name]);
        return (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.035,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-2 will-change-transform"
          >
            <div
              onClick={() => skill.subItems && toggleSkill(skill.name)}
              className={`flex items-center justify-between p-3 bg-white/5 border border-white/10 skill-item group relative transition-all duration-300 ${
                skill.subItems ? 'cursor-pointer hover:bg-white/10' : 'cursor-default'
              }`}
            >
              <div className="flex items-center gap-3">
                <skill.icon className="w-5 h-5 text-[#00FFD1] skill-icon group-hover:scale-110 transition-transform duration-300" />
                <span className="text-white/85 text-sm md:text-base">{skill.name}</span>
              </div>
              {skill.subItems && (
                <ChevronDown
                  className={`w-4 h-4 text-[#00FFD1]/50 transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              )}
            </div>

            <AnimatePresence initial={false}>
              {skill.subItems && isExpanded && (
                <motion.div
                  key="sub-items"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="ml-8 space-y-2 relative pt-1">
                    {skill.subItems.map((subItem, sIdx) => (
                      <div key={sIdx} className="relative flex items-center gap-3 pl-4 py-1 group/sub">
                        <div className="absolute -left-4 top-0 bottom-1/2 w-4 border-l border-b border-[#00FFD1]/30 rounded-bl-lg"></div>
                        {sIdx < skill.subItems.length - 1 && (
                          <div className="absolute -left-4 top-1/2 bottom-0 border-l border-[#00FFD1]/30"></div>
                        )}
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00FFD1]/40 group-hover/sub:bg-[#00FFD1] group-hover/sub:shadow-[0_0_8px_#00FFD1] transition-all duration-300"></div>
                        <span className="text-white/60 text-xs md:text-sm group-hover/sub:text-white transition-colors duration-300 cursor-default">
                          {subItem}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};

const SpotlightSkillCard = ({ skillGroup, index }) => {
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl p-[1px] bg-white/15 overflow-hidden will-change-transform group"
    >
      {/* Interactive #00FFD1 border spotlight following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0, 255, 209, 0.85), transparent 55%)`,
        }}
      />

      {/* Card Inner Surface */}
      <div className="relative h-full rounded-[15px] bg-[#121212] overflow-hidden">
        {/* Subtle inner surface glow following cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spotlight.x}px ${spotlight.y}px, rgba(0, 255, 209, 0.08), transparent 60%)`,
          }}
        />

        <div className="relative z-10">
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl text-[#00FFD1]">
              {skillGroup.category}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SkillGroup group={skillGroup} />
          </CardContent>
        </div>
      </div>
    </motion.div>
  );
};

const SkillsSection = ({ skills }) => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center px-6 md:px-[7.6923%] py-20 relative z-10 overflow-x-clip"
    >
      <div className="w-full max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-semibold mb-12 text-[#00FFD1] section-title"
        >
          Skills
        </motion.h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skillGroup, index) => (
            <SpotlightSkillCard
              key={skillGroup.category}
              skillGroup={skillGroup}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
