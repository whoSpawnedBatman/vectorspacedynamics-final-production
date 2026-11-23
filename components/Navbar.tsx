'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Sparkle, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Work', href: '#philosophy' },
  { label: 'Services', href: '#philosophy' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'About', href: '#philosophy' },
  { label: 'Insights', href: '#philosophy' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 font-hero ${
          scrolled
            ? 'bg-[#07081C]/82 backdrop-blur-xl border-b border-white/[0.08] py-2.5 sm:py-3'
            : 'bg-transparent py-3.5 sm:py-4'
        }`}
      >
        <div className="relative w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-9 flex items-center justify-between gap-6">
          {/* Left Zone: Original VSD Sparkle Mark + Single-Line Wordmark */}
          <a
            href="#top"
            aria-label="VSD — Vector Space Dynamics"
            className="inline-flex items-center gap-2 shrink-0 group py-1"
          >
            <Sparkle
              className="w-[20px] h-[20px] sm:w-[21px] sm:h-[21px] text-white stroke-[1.7] transition-transform duration-300 group-hover:rotate-12 shrink-0"
              aria-hidden="true"
            />
            <span className="text-[16.5px] sm:text-[17.5px] font-semibold tracking-[-0.025em] leading-none text-white whitespace-nowrap">
              VSD
            </span>
          </a>

          {/* Center Zone: Dead-Centered Quiet Single-Line Navigation Links (Reference Spacing & Type) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-8 absolute left-1/2 -translate-x-1/2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="py-1 text-[13.5px] lg:text-[14px] font-normal tracking-[-0.008em] text-white/85 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Zone: Translucent Secondary Pill + Solid High-Contrast Primary Pill (Reference Sizing) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="hidden sm:inline-flex items-center justify-center h-[36px] lg:h-[38px] px-[18px] rounded-full bg-white/[0.13] hover:bg-white/[0.21] border border-white/[0.1] backdrop-blur-md text-[13px] lg:text-[13.5px] font-medium tracking-[-0.01em] text-white/95 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact us
            </button>

            <a
              href="#philosophy"
              className="inline-flex items-center justify-center h-[36px] lg:h-[38px] px-[18px] lg:px-5 rounded-full bg-white hover:bg-white/90 text-[#070816] text-[13px] lg:text-[13.5px] font-medium tracking-[-0.01em] shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Explore Work
            </a>

            {/* Mobile Menu Button (< md) */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="vsd-navigation-drawer"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.12] hover:bg-white/[0.2] text-white transition-colors duration-150 shrink-0 cursor-pointer"
            >
              <Menu className="w-[17px] h-[17px] stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation & Contact Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="vsd-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation and contact menu"
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#050618]/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md bg-[#080A1E] border-l border-white/[0.1] h-full flex flex-col justify-between p-6 sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/[0.09]">
                  <span className="text-xs tracking-[0.2em] uppercase text-white/65">
                    Vector Space Dynamics
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white/80 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Full navigation" className="mt-8 flex flex-col">
                  {NAV_LINKS.map((item, index) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="group flex items-baseline justify-between py-4 border-b border-white/[0.07] text-white/85 hover:text-white transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-white/40 tabular-nums">
                          0{index + 1}.
                        </span>
                        <span className="text-xl font-light tracking-[-0.015em]">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-8 pb-4 sm:pb-0 border-t border-white/[0.09] space-y-4">
                <p className="text-sm text-white/65 leading-relaxed">
                  Have an applied AI, engineering, or orbital systems challenge?
                  Reach our team directly.
                </p>
                <a
                  href="mailto:hello@vectorspacedynamics.com"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center justify-center gap-2 w-full bg-white text-[#070816] hover:bg-white/90 rounded-full px-6 py-3 text-sm font-medium transition-colors"
                >
                  <span>hello@vectorspacedynamics.com</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <p className="text-[11px] text-white/45 tracking-[0.16em] uppercase">
                  AI × Engineering × Space
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
