import React from 'react';
import { motion, useTransform } from 'motion/react';

/**
 * Scroll-driven wireframe assembly into a miniature desktop website.
 * Individual pieces converge from opposing / criss-crossing directions
 * with varied tilts and scales as `progress` scrubs from 0 -> 1.
 */
const WireframeBuildAnimation = ({ progress }) => {
  const borderGlowOpacity = useTransform(progress, [0.76, 0.95], [0, 1]);
  const frameScale = useTransform(progress, [0, 0.6, 1], [0.95, 1, 1.01]);

  // 1. Navbar — split across opposing corners
  const navLogoX = useTransform(progress, [0.04, 0.36], [-72, 0]);
  const navLogoY = useTransform(progress, [0.04, 0.36], [-56, 0]);
  const navLogoRot = useTransform(progress, [0.04, 0.36], [-7, 0]);
  const navLinksY = useTransform(progress, [0.08, 0.4], [-68, 0]);
  const navBtnX = useTransform(progress, [0.06, 0.38], [84, 0]);
  const navBtnY = useTransform(progress, [0.06, 0.38], [-48, 0]);
  const navBtnRot = useTransform(progress, [0.06, 0.38], [6, 0]);
  const navOpacity = useTransform(progress, [0.02, 0.24], [0.15, 1]);

  // 2. Hero Heading — two lines sweeping from opposite sides
  const h1X = useTransform(progress, [0.12, 0.48], [-115, 0]);
  const h1Y = useTransform(progress, [0.12, 0.48], [-22, 0]);
  const h1Rot = useTransform(progress, [0.12, 0.48], [-5, 0]);

  const h2X = useTransform(progress, [0.16, 0.52], [110, 0]);
  const h2Y = useTransform(progress, [0.16, 0.52], [12, 0]);
  const h2Rot = useTransform(progress, [0.16, 0.52], [4, 0]);
  const titleOpacity = useTransform(progress, [0.08, 0.3], [0.15, 1]);

  // 3. Hero Subtitle — from bottom-left
  const subX = useTransform(progress, [0.2, 0.54], [-88, 0]);
  const subY = useTransform(progress, [0.2, 0.54], [46, 0]);
  const subRot = useTransform(progress, [0.2, 0.54], [-2.5, 0]);
  const subOpacity = useTransform(progress, [0.15, 0.36], [0.1, 1]);

  // 4. CTA Buttons — opposing diagonal pops
  const cta1X = useTransform(progress, [0.24, 0.58], [92, 0]);
  const cta1Y = useTransform(progress, [0.24, 0.58], [58, 0]);
  const cta1Scale = useTransform(progress, [0.24, 0.58], [0.72, 1]);
  const cta1Rot = useTransform(progress, [0.24, 0.58], [8, 0]);

  const cta2X = useTransform(progress, [0.28, 0.6], [-64, 0]);
  const cta2Y = useTransform(progress, [0.28, 0.6], [-38, 0]);
  const cta2Scale = useTransform(progress, [0.28, 0.6], [0.8, 1]);
  const ctaOpacity = useTransform(progress, [0.2, 0.4], [0, 1]);

  // 5. Hero Image Block — sweeping in from top-right
  const imgX = useTransform(progress, [0.16, 0.56], [130, 0]);
  const imgY = useTransform(progress, [0.16, 0.56], [-56, 0]);
  const imgRotate = useTransform(progress, [0.16, 0.56], [9, 0]);
  const imgScale = useTransform(progress, [0.16, 0.56], [0.9, 1]);
  const imgOpacity = useTransform(progress, [0.12, 0.34], [0.15, 1]);

  // 6. Three Feature Cards — criss-crossing opposing trajectories
  // Card 1 (left slot) comes from bottom-right
  const card1X = useTransform(progress, [0.32, 0.7], [96, 0]);
  const card1Y = useTransform(progress, [0.32, 0.7], [88, 0]);
  const card1Rot = useTransform(progress, [0.32, 0.7], [8, 0]);
  const card1Opacity = useTransform(progress, [0.28, 0.48], [0.1, 1]);

  // Card 2 (center slot) drops down from above
  const card2Y = useTransform(progress, [0.38, 0.74], [-74, 0]);
  const card2Scale = useTransform(progress, [0.38, 0.74], [0.82, 1]);
  const card2Rot = useTransform(progress, [0.38, 0.74], [-4, 0]);
  const card2Opacity = useTransform(progress, [0.34, 0.54], [0.1, 1]);

  // Card 3 (right slot) comes from bottom-left
  const card3X = useTransform(progress, [0.42, 0.78], [-96, 0]);
  const card3Y = useTransform(progress, [0.42, 0.78], [92, 0]);
  const card3Rot = useTransform(progress, [0.42, 0.78], [-8, 0]);
  const card3Opacity = useTransform(progress, [0.38, 0.58], [0.1, 1]);

  // 7. Footer — left and right halves converge from opposite edges
  const footerLeftX = useTransform(progress, [0.5, 0.84], [-90, 0]);
  const footerRightX = useTransform(progress, [0.5, 0.84], [90, 0]);
  const footerY = useTransform(progress, [0.5, 0.84], [36, 0]);
  const footerOpacity = useTransform(progress, [0.46, 0.68], [0, 1]);

  return (
    <div className="relative w-full max-w-xl mx-auto lg:mx-0 py-2 sm:py-4">
      {/* Subtle ambient glow behind assembled frame */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: borderGlowOpacity }}
        className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#00FFD1]/10 blur-2xl"
      />

      {/* Desktop Browser Frame */}
      <motion.div
        style={{ scale: frameScale }}
        className="relative rounded-xl border border-white/15 bg-[#0a0a0a] shadow-2xl overflow-hidden will-change-transform"
      >
        {/* Crisp accent border overlay on completion */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: borderGlowOpacity }}
          className="pointer-events-none absolute inset-0 rounded-xl border border-[#00FFD1]/50"
        />

        {/* Browser Window Chrome */}
        <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-white/10 bg-white/[0.02] rounded-t-xl">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#00FFD1]/70" />
          </div>
          <div className="flex-1 mx-3 h-5 rounded-md bg-white/[0.04] border border-white/10 flex items-center px-2.5">
            <span className="text-[10px] font-mono text-white/40 truncate">
              yourwebsite.com
            </span>
          </div>
          <div className="w-8 h-1.5 rounded-full bg-white/10" />
        </div>

        {/* Wireframe Assembly Canvas */}
        <div className="p-3.5 sm:p-5 space-y-3 sm:space-y-4 overflow-hidden">
          {/* 1. Navbar Wireframe (split converging) */}
          <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03]">
            <motion.div
              style={{
                x: navLogoX,
                y: navLogoY,
                rotate: navLogoRot,
                opacity: navOpacity,
              }}
              className="flex items-center gap-2 will-change-transform"
            >
              <span className="w-3.5 h-3.5 rounded bg-[#00FFD1]/80" />
              <span className="w-12 h-2 rounded-full bg-white/40" />
            </motion.div>

            <motion.div
              style={{ y: navLinksY, opacity: navOpacity }}
              className="hidden sm:flex items-center gap-2.5 will-change-transform"
            >
              <span className="w-8 h-1.5 rounded-full bg-white/25" />
              <span className="w-8 h-1.5 rounded-full bg-white/25" />
              <span className="w-8 h-1.5 rounded-full bg-white/25" />
            </motion.div>

            <motion.span
              style={{
                x: navBtnX,
                y: navBtnY,
                rotate: navBtnRot,
                opacity: navOpacity,
              }}
              className="w-10 h-4 rounded bg-[#00FFD1]/20 border border-[#00FFD1]/50 will-change-transform"
            />
          </div>

          {/* 2. Hero Row (opposing headline sweeps + image from top-right) */}
          <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center py-1">
            <div className="col-span-7 space-y-2.5">
              <div className="space-y-1.5">
                <motion.div
                  style={{
                    x: h1X,
                    y: h1Y,
                    rotate: h1Rot,
                    opacity: titleOpacity,
                  }}
                  className="h-3.5 sm:h-4 w-[92%] rounded bg-white/80 will-change-transform"
                />
                <motion.div
                  style={{
                    x: h2X,
                    y: h2Y,
                    rotate: h2Rot,
                    opacity: titleOpacity,
                  }}
                  className="h-3.5 sm:h-4 w-[68%] rounded bg-white/55 will-change-transform"
                />
              </div>

              <motion.div
                style={{
                  x: subX,
                  y: subY,
                  rotate: subRot,
                  opacity: subOpacity,
                }}
                className="space-y-1.5 pt-1 will-change-transform"
              >
                <div className="h-2 w-[88%] rounded-full bg-white/20" />
                <div className="h-2 w-[72%] rounded-full bg-white/15" />
              </motion.div>

              <div className="flex items-center gap-2 pt-1.5">
                <motion.span
                  style={{
                    x: cta1X,
                    y: cta1Y,
                    scale: cta1Scale,
                    rotate: cta1Rot,
                    opacity: ctaOpacity,
                  }}
                  className="h-6 w-20 rounded bg-[#00FFD1] will-change-transform"
                />
                <motion.span
                  style={{
                    x: cta2X,
                    y: cta2Y,
                    scale: cta2Scale,
                    opacity: ctaOpacity,
                  }}
                  className="h-6 w-14 rounded border border-white/25 bg-white/[0.03] will-change-transform"
                />
              </div>
            </div>

            <motion.div
              style={{
                x: imgX,
                y: imgY,
                rotate: imgRotate,
                scale: imgScale,
                opacity: imgOpacity,
              }}
              className="col-span-5 aspect-[4/3] rounded-lg border border-[#00FFD1]/30 bg-gradient-to-br from-[#00FFD1]/15 via-white/[0.03] to-transparent flex items-center justify-center relative overflow-hidden will-change-transform"
            >
              <div className="w-8 h-8 rounded-full border border-[#00FFD1]/50 flex items-center justify-center">
                <span className="w-3 h-3 rounded-sm bg-[#00FFD1]/70 rotate-45" />
              </div>
              <span className="absolute bottom-2 left-2 right-2 h-1.5 rounded-full bg-white/15" />
            </motion.div>
          </div>

          {/* 3. Three Feature Cards — criss-cross opposing paths */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-1">
            {[
              { x: card1X, y: card1Y, rotate: card1Rot, opacity: card1Opacity },
              {
                y: card2Y,
                scale: card2Scale,
                rotate: card2Rot,
                opacity: card2Opacity,
              },
              { x: card3X, y: card3Y, rotate: card3Rot, opacity: card3Opacity },
            ].map((motionStyle, idx) => (
              <motion.div
                key={idx}
                style={motionStyle}
                className="p-2.5 sm:p-3 rounded-lg border border-white/10 bg-white/[0.03] space-y-2 will-change-transform"
              >
                <span className="block w-5 h-5 rounded-md bg-[#00FFD1]/15 border border-[#00FFD1]/40" />
                <div className="space-y-1">
                  <span className="block h-2 w-[85%] rounded-full bg-white/40" />
                  <span className="block h-1.5 w-[65%] rounded-full bg-white/20" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* 4. Footer Wireframe (left & right halves converge) */}
          <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
            <motion.span
              style={{ x: footerLeftX, y: footerY, opacity: footerOpacity }}
              className="w-16 h-1.5 rounded-full bg-white/25 will-change-transform"
            />
            <motion.div
              style={{ x: footerRightX, y: footerY, opacity: footerOpacity }}
              className="flex items-center gap-1.5 will-change-transform"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#00FFD1]/50" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WireframeBuildAnimation;
