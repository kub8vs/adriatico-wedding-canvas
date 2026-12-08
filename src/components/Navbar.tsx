import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const navLinks = [
  { label: "O Nas", href: "#about" },
  { label: "Sale", href: "#halls" },
  { label: "Gastronomia", href: "#gastronomy" },
  { label: "Menu", href: "#menu" },
  { label: "Ogród", href: "#garden" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontakt", href: "#contact" },
];


/** Wyróżniony przycisk „Sylwester” — czarny z złotą ramką, połyskiem i iskierkami */
const SylwesterButton = ({ compact = false, large = false }: { compact?: boolean; large?: boolean }) => (
  <a
    href="#sylwester"
    className={`btn-sylwester group ${
      large ? "px-8 py-4 text-sm" : compact ? "px-3.5 py-2 text-[10px]" : "px-5 py-2.5 text-[11px]"
    }`}
  >
    <Sparkles size={large ? 18 : compact ? 12 : 14} className="text-gold-light transition-transform duration-500 group-hover:rotate-12" />
    <span>Sylwester</span>
    {!compact && <span className="text-gold-light font-display normal-case tracking-normal">26/27</span>}
  </a>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
        }`}
      >
        {/* ZMIANA: justify-between rozsuwa logo i menu na przeciwległe końce */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* LOGO ADRIATICO */}
          <a href="/" className="z-50">
            <span className="font-display text-xl tracking-[0.1em] font-bold text-black uppercase">
              Adriatico
            </span>
            {/* Jeśli masz plik graficzny, zamień powyższy span na:
            <img src="/logo.png" alt="Adriatico Logo" className="h-8 w-auto" /> 
            */}
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-body text-[11px] tracking-[0.2em] uppercase text-black hover:text-gold transition-colors duration-300 font-semibold"
                >
                  {link.label}
                </a>
              ))}
            </div>
            {/* Separator między menu a przyciskiem Sylwester */}
            <span className="w-px h-7 bg-black/15 mx-8" aria-hidden="true" />
            <SylwesterButton />
          </div>

          {/* Mobile: przycisk Sylwester + menu */}
          <div className="lg:hidden flex items-center gap-4 z-50">
            {!mobileOpen && <SylwesterButton compact />}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-black p-2"
              aria-label="Menu"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setMobileOpen(false)}
            >
              <SylwesterButton large />
            </motion.div>
            <div className="gold-line w-24 my-2" />
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (i + 1) * 0.1 }}
                className="font-display text-3xl text-black hover:text-gold transition-colors font-medium"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;