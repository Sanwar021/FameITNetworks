import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { COMPANY, NAV_ITEMS } from "@/lib/data";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] font-body transition-all duration-300 ${
        isScrolled ? "bg-brand-blue shadow-[0_2px_20px_rgba(0,0,0,0.3)]" : "bg-brand-blue/95"
      }`}
    >
      <div className="container-page">
        <div className="flex h-[72px] items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border-2 border-brand-orange bg-white">`r`n              <img src="/logo.svg" alt="Fame IT Networks logo" className="h-full w-full object-contain p-0.5" />`r`n            </div>
            <div>
              <div className="font-display text-[18px] font-bold leading-tight text-white">
                {COMPANY.name}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[2px] text-brand-teal">
                Networks
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-white" : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative">
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-[9px] left-0 right-0 h-[2px] rounded-full bg-brand-orange"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href={COMPANY.phoneHref}
              className="hidden items-center gap-1.5 text-sm font-semibold text-brand-orange transition-opacity hover:opacity-80 md:flex"
            >
              <Phone size={16} />
              {COMPANY.phone}
            </a>

            <Link
              to="/contact"
              className="hidden rounded-md bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-brand-teal-dark sm:inline-block"
            >
              Get a Quote
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex p-1 text-white md:hidden"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden border-t border-white/10 md:hidden"
            >
              <div className="flex flex-col pb-4">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `border-b border-white/8 py-3 text-base font-medium ${
                        isActive ? "text-brand-orange" : "text-white/85"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-1.5 py-3 text-base font-semibold text-brand-orange"
                >
                  <Phone size={18} />
                  {COMPANY.phone}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}



