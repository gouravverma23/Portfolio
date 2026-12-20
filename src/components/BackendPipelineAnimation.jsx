import React from 'react';
import { motion, useTransform } from 'motion/react';
import { Globe, ShieldCheck, Server, Database, CheckCircle2 } from 'lucide-react';

/**
 * Scroll-driven API Request Pipeline animation for Backend & API Management.
 * Nodes enter from opposing directions, #00FFD1 connectors draw sequentially,
 * a data packet travels across the pipeline, and a `200 OK` badge resolves
 * as `progress` reaches 1 (at viewport center).
 */
const BackendPipelineAnimation = ({ progress }) => {
  const borderGlowOpacity = useTransform(progress, [0.76, 0.96], [0, 1]);
  const frameScale = useTransform(progress, [0, 0.6, 1], [0.95, 1, 1.01]);

  // Nodes entering from opposing directions
  const n1X = useTransform(progress, [0.05, 0.34], [-56, 0]);
  const n1Opacity = useTransform(progress, [0.02, 0.24], [0.15, 1]);

  const n2Y = useTransform(progress, [0.12, 0.42], [-50, 0]);
  const n2Opacity = useTransform(progress, [0.08, 0.3], [0.15, 1]);

  const n3Y = useTransform(progress, [0.18, 0.48], [50, 0]);
  const n3Opacity = useTransform(progress, [0.14, 0.36], [0.15, 1]);

  const n4X = useTransform(progress, [0.24, 0.54], [56, 0]);
  const n4Opacity = useTransform(progress, [0.2, 0.42], [0.15, 1]);

  // Sequential connector lines
  const line1Scale = useTransform(progress, [0.28, 0.48], [0, 1]);
  const line2Scale = useTransform(progress, [0.42, 0.62], [0, 1]);
  const line3Scale = useTransform(progress, [0.56, 0.76], [0, 1]);

  // Traveling packet dot across the pipeline track (desktop horizontal)
  const packetLeft = useTransform(progress, [0.28, 0.8], ['6%', '94%']);
  const packetOpacity = useTransform(
    progress,
    [0.24, 0.32, 0.78, 0.88],
    [0, 1, 1, 0]
  );

  // Node active rings as packet reaches each stage
  const authActive = useTransform(progress, [0.4, 0.52], [0, 1]);
  const serverActive = useTransform(progress, [0.54, 0.66], [0, 1]);
  const dbActive = useTransform(progress, [0.68, 0.8], [0, 1]);

  // Response bar & 200 OK badge reveal
  const respY = useTransform(progress, [0.66, 0.92], [24, 0]);
  const respOpacity = useTransform(progress, [0.64, 0.88], [0, 1]);
  const badgeScale = useTransform(progress, [0.76, 0.95], [0.8, 1]);

  const nodes = [
    {
      label: 'Client',
      sub: 'Request',
      icon: Globe,
      style: { x: n1X, opacity: n1Opacity },
      active: n1Opacity,
    },
    {
      label: 'JWT Auth',
      sub: 'Verified',
      icon: ShieldCheck,
      style: { y: n2Y, opacity: n2Opacity },
      active: authActive,
    },
    {
      label: 'API Server',
      sub: 'Node / Express',
      icon: Server,
      style: { y: n3Y, opacity: n3Opacity },
      active: serverActive,
    },
    {
      label: 'Database',
      sub: 'PostgreSQL',
      icon: Database,
      style: { x: n4X, opacity: n4Opacity },
      active: dbActive,
    },
  ];

  const connectorScales = [line1Scale, line2Scale, line3Scale];

  return (
    <div className="relative w-full max-w-xl mx-auto lg:mx-0 py-8 px-2 sm:px-4">
      {/* Subtle completion glow */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: borderGlowOpacity }}
        className="pointer-events-none absolute -inset-3 rounded-2xl bg-[#00FFD1]/10 blur-2xl"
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
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00FFD1]" />
            <span className="text-[11px] font-mono text-white/60">
              api.pipeline
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#00FFD1]/80 px-2 py-0.5 rounded border border-[#00FFD1]/30 bg-[#00FFD1]/10">
            REST · JWT
          </span>
        </div>

        {/* Pipeline Stage */}
        <div className="p-5 sm:p-6 space-y-6">
          <div className="relative">
            {/* Traveling packet dot (desktop horizontal track) */}
            <motion.span
              aria-hidden="true"
              style={{ left: packetLeft, opacity: packetOpacity }}
              className="hidden sm:block absolute top-7 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#00FFD1] shadow-[0_0_12px_rgba(0,255,209,0.95)] z-20 will-change-transform"
            />

            {/* Nodes + Connectors */}
            <div className="grid grid-cols-2 sm:flex sm:items-start sm:justify-between gap-4 sm:gap-0 relative z-10">
              {nodes.map((node, idx) => {
                const Icon = node.icon;
                return (
                  <React.Fragment key={node.label}>
                    <motion.div
                      style={node.style}
                      className="flex flex-col items-center text-center gap-2 sm:w-24 will-change-transform"
                    >
                      <div className="relative w-14 h-14 rounded-xl border border-white/15 bg-white/[0.03] flex items-center justify-center">
                        <motion.div
                          aria-hidden="true"
                          style={{ opacity: node.active }}
                          className="absolute inset-0 rounded-xl border border-[#00FFD1]/60 bg-[#00FFD1]/10"
                        />
                        <Icon className="relative w-5 h-5 text-[#00FFD1]" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-xs font-medium text-white">
                          {node.label}
                        </p>
                        <p className="text-[10px] font-mono text-white/45">
                          {node.sub}
                        </p>
                      </div>
                    </motion.div>

                    {/* Sequential connector line between nodes (desktop) */}
                    {idx < nodes.length - 1 && (
                      <div className="hidden sm:flex flex-1 items-center h-14 px-1">
                        <div className="relative w-full h-px bg-white/10">
                          <motion.span
                            style={{
                              scaleX: connectorScales[idx],
                              transformOrigin: 'left',
                            }}
                            className="absolute inset-0 bg-[#00FFD1] will-change-transform"
                          />
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Endpoint Response Bar */}
          <motion.div
            style={{ y: respY, opacity: respOpacity }}
            className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-white/10 bg-white/[0.03] font-mono text-xs will-change-transform"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[#00FFD1] font-semibold">POST</span>
              <span className="text-white/70 truncate">/api/v1/resource</span>
            </div>

            <motion.div
              style={{ scale: badgeScale }}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-black bg-[#00FFD1] px-2.5 py-1 rounded-sm will-change-transform"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>200 OK · 24ms</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default BackendPipelineAnimation;
