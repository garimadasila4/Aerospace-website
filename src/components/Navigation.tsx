"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#features", label: "Our Fleet" },
  { href: "/#features", label: "Destinations" },
  { href: "/#features", label: "About" },
  { href: "/#features", label: "Contact" },
];

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4 sm:px-6 sm:py-5 md:px-12 md:py-8"
      style={{
        paddingTop: "max(1rem, env(safe-area-inset-top))",
        paddingLeft: "max(1rem, env(safe-area-inset-left))",
        paddingRight: "max(1rem, env(safe-area-inset-right))",
      }}
    >
      <div className="flex items-center justify-between">
        <a
          href="/"
          className="text-white text-lg sm:text-xl md:text-2xl font-light tracking-[0.15em] md:tracking-[0.2em] hover:opacity-80 transition-opacity py-2 min-h-[44px] flex items-center"
          aria-label="Jesko Jets home"
        >
          JESKO JETS
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/90 text-sm tracking-widest uppercase hover:text-white transition-colors py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#features"
            className="px-5 py-2.5 text-sm tracking-[0.2em] uppercase border border-white text-white hover:bg-white hover:text-background transition-all duration-300 min-h-[44px] inline-flex items-center justify-center"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Menu Button — 44px min touch target */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white p-3 min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-transform ${isMenuOpen ? "rotate-45 translate-y-1" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-transform ${isMenuOpen ? "-rotate-45 -translate-y-1" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu — full screen overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed inset-0 top-0 left-0 right-0 bottom-0 bg-black/80 -z-10"
              style={{ top: 0, left: 0, right: 0, bottom: 0 }}
              onClick={() => setIsMenuOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden mt-4 overflow-hidden"
            >
              <div className="flex flex-col gap-1 py-2">
                {LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white/90 text-sm tracking-widest uppercase hover:text-white transition-colors py-4 px-2 min-h-[48px] flex items-center"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="/#features"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white text-sm tracking-widest uppercase border border-white inline-flex items-center justify-center self-start mt-4 px-6 py-4 min-h-[48px]"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
