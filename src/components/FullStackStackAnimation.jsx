import React from 'react';
import { motion, useTransform } from 'motion/react';
import { Layout, ShieldCheck, Database, CheckCircle2 } from 'lucide-react';

/**
 * Scroll-driven Layered Stack Merge animation for Full-Stack Web Apps.
 * Three architectural layers (Frontend, API/Auth, Database) start spread
 * apart with opposing offsets and subtle tilt, then converge cleanly into a
 * unified production stack with a `LIVE · 99.9% Uptime` status badge.
 */
const FullStackStackAnimation = ({ progress }) => {
  const borderGlowOpacity = useTransform(progress, [0.76, 0.95], [0, 1]);
  const frameScale = useTransform(progress, [0, 0.65, 1], [0.95, 1, 1.01]);

  // 3 layers converging from spread opposing positions into a tight unified stack
  const l1Y = useTransform(progress, [0.04, 0.7], [-28, 0]);
  const l1X = useTransform(progress, [0.04, 0.7], [-24, 0]);
  const l1Rot = useTransform(progress, [0.04, 0.7], [-2.5, 0]);
  const l1Opacity = useTransform(progress, [0.02, 0.22], [0.25, 1]);

  const l2Y = useTransform(progress, [0.08, 0.72], [0, 0]);
  const l2X = useTransform(progress, [0.08, 0.72], [28, 0]);
  const l2Rot = useTransform(progress, [0.08, 0.72], [2, 0]);
  const l2Opacity = useTransform(progress, [0.05, 0.26], [0.25, 1]);

  const l3Y = useTransform(progress, [0.12, 0.74], [28, 0]);
  const l3X = useTransform(progress, [0.12, 0.74], [-24, 0]);
  const l3Rot = useTransform(progress, [0.12, 0.74], [-2, 0]);
  const l3Opacity = useTransform(progress, [0.08, 0.3], [0.25, 1]);

  // Vertical sync connectors drawn once layers start converging
  const syncScaleY = useTransform(progress, [0.46, 0.8], [0, 1]);

  // Final status pill reveal
  const statusOpacity = useTransform(progress, [0.7, 0.92], [0, 1]);
  const statusY = useTransform(progress, [0.7, 0.92], [18, 0]);
  const badgeScale = useTransform(progress, [0.76, 0.95], [0.85, 1]);

  const layers = [
    {
      label: 'Frontend UI',
      meta: 'React · Tailwind',
      tag: 'Client',
      icon: Layout,
      style: { x: l1X, y: l1Y, rotate: l1Rot, opacity: l1Opacity },
    },
    {
      label: 'API & Auth',
      meta: 'Node.js · JWT',
      tag: 'Gateway',
      icon: ShieldCheck,
      style: { x: l2X, y: l2Y, rotate: l2Rot, opacity: l2Opacity },
    },
    {
      label: 'Database',
      meta: 'PostgreSQL · Cache',
      tag: 'Storage',
      icon: Database,
      style: { x: l3X, y: l3Y, rotate: l3Rot, opacity: l3Opacity },
    },
  ];

  return (
    <div className="relative w-full max-w-xl mx-auto lg:mx-0 py-2 sm:py-4">
      {/* Subtle completion glow */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: borderGlowOpacity }}
        className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#00FFD1]/10 blur-2xl"
      />

      <motion.div
        style={{ scale: frameScale }}
        className="relative rounded-xl border border-white/15 bg-[#0a0a0a] shadow-2xl overflow-hidden will-change-transform"
      >
        <motion.div
          aria-hidden="true"
          style={{ opacity: borderGlowOpacity }}
          className="pointer-events-none absolute inset-0 rounded-xl border border-[#00FFD1]/50"
        />

        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.02] rounded-t-xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00FFD1]" />
            <span className="text-[11px] font-mono text-white/60">
              fullstack.architecture
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#00FFD1]/80 px-2 py-0.5 rounded border border-[#00FFD1]/30 bg-[#00FFD1]/10">
            End-to-End
          </span>
        </div>

        {/* Stacked Layers Canvas */}
        <div className="p-4 sm:p-6 space-y-5 overflow-hidden">
          <div className="relative space-y-2.5">
            {/* Vertical sync rails on left & right */}
            <motion.span
              aria-hidden="true"
              style={{ scaleY: syncScaleY, transformOrigin: 'top' }}
              className="hidden sm:block absolute left-3 top-4 bottom-4 w-px bg-gradient-to-b from-[#00FFD1] via-[#00FFD1]/60 to-[#00FFD1] will-change-transform"
            />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: syncScaleY, transformOrigin: 'bottom' }}
              className="hidden sm:block absolute right-3 top-4 bottom-4 w-px bg-gradient-to-t from-[#00FFD1] via-[#00FFD1]/60 to-[#00FFD1] will-change-transform"
            />

            {layers.map((layer) => {
              const Icon = layer.icon;
              return (
                <motion.div
                  key={layer.label}
                  style={layer.style}
                  className="relative sm:mx-6 flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-white/12 bg-white/[0.03] hover:border-[#00FFD1]/40 transition-colors will-change-transform"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg border border-[#00FFD1]/35 bg-[#00FFD1]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#00FFD1]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-white truncate">
                        {layer.label}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-mono text-white/45 truncate">
                        {layer.meta}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#00FFD1]/80 flex-shrink-0">
                    {layer.tag}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Live Status Bar */}
          <motion.div
            style={{ opacity: statusOpacity, y: statusY }}
            className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-white/10 bg-white/[0.03] font-mono text-xs will-change-transform"
          >
            <span className="text-white/65">production.stack</span>
            <motion.div
              style={{ scale: badgeScale }}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-black bg-[#00FFD1] px-2.5 py-1 rounded-sm will-change-transform"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>LIVE · 99.9% Uptime</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default FullStackStackAnimation;
