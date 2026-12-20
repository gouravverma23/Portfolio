import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Download, ArrowUpRight, Copy, Check } from 'lucide-react';
import { personalInfo, social } from '../pageData';

const formatIST = () => {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--';
  }
};

const ContactSection = () => {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState(formatIST);

  useEffect(() => {
    const timer = setInterval(() => setIstTime(formatIST()), 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 px-6 md:px-[7.6923%] py-24 sm:py-32 lg:py-36 overflow-x-clip"
    >
      {/* Subtle ambient glow matching site theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,255,209,0.1)_0%,transparent_65%)]"
      />

      <div className="relative w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Left Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#00FFD1]">
              <span className="w-2 h-2 rounded-full bg-[#00FFD1] animate-pulse" />
              <span>Open for Projects &amp; Collaborations</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.04] text-white">
              Let&apos;s Build{' '}
              <span className="text-[#00FFD1]">Something Real.</span>
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-white/70 max-w-xl leading-relaxed">
              Have a website, web app, or idea in mind? Reach out and let&apos;s turn it into a fast, minimal product built to last.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2.5 bg-[#00FFD1] text-black hover:bg-[#00FFD1]/90 px-6 sm:px-8 py-4 text-base sm:text-lg font-semibold transition-transform duration-300 hover:scale-[1.03] hero-button"
              >
                <Mail className="w-5 h-5" />
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white/[0.04] border border-white/20 text-white hover:border-[#00FFD1] hover:text-[#00FFD1] px-6 sm:px-8 py-4 text-base sm:text-lg font-medium transition-colors duration-300"
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Right Direct Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.55,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 space-y-6"
          >
            {/* Direct Email + Copy */}
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">
                Direct Email
              </p>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm sm:text-base font-mono text-white hover:text-[#00FFD1] transition-colors truncate"
                >
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email'}
                  title={copied ? 'Copied!' : 'Copy email'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/10 bg-white/[0.03] hover:border-[#00FFD1]/50 text-xs font-mono text-white/70 hover:text-[#00FFD1] transition-colors flex-shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#00FFD1]" />
                      <span className="text-[#00FFD1]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-white/50">
                I usually reply within a day.
              </p>
            </div>

            <div className="h-px bg-white/10" />

            {/* Timezone */}
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">
                Local Time · IST
              </span>
              <span className="text-sm font-mono text-[#00FFD1] tabular-nums">
                {istTime}
              </span>
            </div>

            <div className="h-px bg-white/10" />

            {/* Social Links */}
            <div className="space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">
                Find Me On
              </p>
              <div className="flex flex-wrap gap-2.5">
                {social.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform.name}
                    title={platform.name}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/10 bg-white/[0.03] text-white/75 hover:border-[#00FFD1]/60 hover:bg-[#00FFD1]/10 hover:text-[#00FFD1] text-xs font-medium transition-all duration-300"
                  >
                    <platform.icon className="w-4 h-4" />
                    <span>{platform.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
