import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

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
      {group.items.map((skill, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.35,
            delay: idx * 0.03,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="space-y-2"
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
                  expandedSkills[skill.name] ? 'rotate-180' : ''
                }`}
              />
            )}
          </div>
          {skill.subItems && expandedSkills[skill.name] && (
            <div className="ml-8 space-y-2 relative animate-fade-in">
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
          )}
        </motion.div>
      ))}
    </div>
  );
};

const SkillsSection = ({ skills }) => {
  const sectionRef = useRef(null);

  // Subtle differential scroll parallax directly from scrollYProgress (Lenis handles smoothing)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftColumnY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rightColumnY = useTransform(scrollYProgress, [0, 1], [42, -42]);

  return (
    <section
      id="skills"
      ref={sectionRef}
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
            <motion.div
              key={index}
              style={{ y: index % 2 === 0 ? leftColumnY : rightColumnY }}
              initial={{ opacity: 0, y: 32, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: (index % 2) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="will-change-transform"
            >
              <Card className="bg-[#121212] border-white/25 rounded-2xl card-hover skills-card h-full">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl text-[#00FFD1]">
                    {skillGroup.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <SkillGroup group={skillGroup} />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
