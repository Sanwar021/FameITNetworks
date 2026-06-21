import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, FOOTER_SERVICES } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-brand-blue px-6 pt-16 font-body text-white">
      <div className="container-page !px-0">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr] lg:gap-12">
          {/* Brand column */}
          <div>
            <Link to="/" className="mb-5 flex items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-[10px] border-2 border-brand-orange bg-white">`r`n              <img src="/logo.svg" alt="Fame IT Networks logo" className="h-full w-full object-contain p-0.5" />`r`n            </div>
              <div>
                <div className="font-display text-[20px] font-bold leading-tight">
                  {COMPANY.nameLong}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[2px] text-brand-teal">
                  {COMPANY.tagline}
                </div>
              </div>
            </Link>
            <p className="mb-6 max-w-[300px] text-[15px] leading-relaxed text-white/75">
              {COMPANY.description}
            </p>
            <div className="flex gap-3">
              {["Li", "Tw", "Fb"].map((s) => (
                <div
                  key={s}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-xs font-bold transition-colors duration-200 hover:bg-brand-teal"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <h4 className="mb-5 font-display text-[15px] font-bold uppercase tracking-wide text-brand-orange">
              🇺🇸 USA
            </h4>
            <div className="flex flex-col gap-2.5">
              {["Dallas / Plano, TX", "Houston / Bellaire, TX"].map((loc) => (
                <div key={loc} className="flex items-center gap-2 text-sm text-white/80">
                  <MapPin size={14} className="text-brand-teal" />
                  {loc}
                </div>
              ))}
            </div>
            <h4 className="mb-5 mt-7 font-display text-[15px] font-bold uppercase tracking-wide text-brand-orange">
              🇧🇩 Bangladesh
            </h4>
            <div className="flex flex-col gap-2.5">
              {["Banani, Dhaka", "Greater Dhaka Metro"].map((loc) => (
                <div key={loc} className="flex items-center gap-2 text-sm text-white/80">
                  <MapPin size={14} className="text-brand-teal" />
                  {loc}
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-5 font-display text-[15px] font-bold uppercase tracking-wide text-brand-orange">
              Services
            </h4>
            <div className="flex flex-col gap-2.5">
              {FOOTER_SERVICES.map((s) => (
                <Link
                  key={s}
                  to="/services"
                  className="text-sm text-white/80 transition-colors duration-200 hover:text-brand-teal"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 font-display text-[15px] font-bold uppercase tracking-wide text-brand-orange">
              Contact Us
            </h4>
            <div className="flex flex-col gap-3.5">
              <a
                href={COMPANY.phoneHref}
                className="flex items-center gap-2.5 text-sm text-white/85"
              >
                <Phone size={16} className="text-brand-teal" />
                {COMPANY.phone}
              </a>
              <a
                href={COMPANY.emailHref}
                className="flex items-center gap-2.5 text-sm text-white/85"
              >
                <Mail size={16} className="text-brand-teal" />
                {COMPANY.email}
              </a>
            </div>

            <Link
              to="/contact"
              className="mt-7 inline-block rounded-lg bg-brand-orange px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-brand-orange-dark"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-5">
          <p className="m-0 text-[13px] text-white/50">
            © {new Date().getFullYear()} {COMPANY.nameLong}. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[13px] text-white/50 transition-colors duration-200 hover:text-brand-teal"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}



