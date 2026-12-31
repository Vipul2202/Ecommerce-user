import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X, Sparkles, Clock, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { accent, navy, border, fraunces, useGoogleFont } from "./redesignTheme";
import Bubble from "./Bubble";
import { isChristmasDecorActive, isMobileServiceLive } from "./promoSchedule";

const SantaHat = ({ className = "" }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
    <path d="M6 46 L27 6 Q30 1 33 6 L52 46 Z" fill="#c23b3b" />
    <circle cx="29.5" cy="6" r="6.5" fill="#fff" />
    <rect x="2" y="42" width="54" height="13" rx="6.5" fill="#fff" />
  </svg>
);

const MYAREE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=4%2F41+McCoy+Street%2C+Myaree+WA+6154";
const MIDLAND_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=7+Loton+Avenue%2C+Midland+WA+6056";

const FOOTER_SERVICE_LINKS = [
  { label: "Outside Only", href: "/outside" },
  { label: "Inside & Out", href: "/inside_outside" },
  { label: "Full Detail", href: "/full_detail" },
  { label: "The Works", href: "/the_works" },
  { label: "Ultra-Premium Finishes", href: "/ultrapremium" },
  { label: "Add on Enhancements", href: "/extras" },
  { label: "Products", href: "/products" },
];

const FOOTER_COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

const FOOTER_LEGAL_LINKS = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Offer T&Cs", href: "/promotional-terms" },
];

const MARQUEE_ITEMS = ["GTechniq Ceramic Coating", "Full Detail", "Tinting"];

// Height of the marquee strip below, so the sticky nav header docks right
// underneath it instead of overlapping (matches the old site's stacked
// sticky marquee + nav behavior).
const MARQUEE_HEIGHT = "36px";

const SERVICE_LINKS = [
  { label: "Outside Only", href: "/outside" },
  { label: "Inside & Out", href: "/inside_outside" },
  { label: "Premium Wash", href: "/premium_wash" },
  { label: "Full Detail", href: "/full_detail" },
  { label: "Signature Detail", href: "/signature_detail" },
  { label: "The Works", href: "/the_works" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Premium", href: "/ultrapremium" },
  { label: "Add on Enhancements", href: "/extras" },
  { label: "Products", href: "/products" },
];

export const RedesignNav = () => {
  const navigate = useNavigate();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const serviceLinks = isMobileServiceLive()
    ? [...SERVICE_LINKS, { label: "Mobile Service", href: "/mobile-service" }]
    : SERVICE_LINKS;

  const marqueeItems = isMobileServiceLive()
    ? [...MARQUEE_ITEMS, "Mobile Service - Coming Soon"]
    : MARQUEE_ITEMS;

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <>
      {/* Marquee */}
      <div className="sticky top-0 z-50 py-2.5 text-xs font-bold tracking-wide overflow-hidden" style={{ backgroundColor: navy, color: "#fff" }}>
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-2 mx-3">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
                <Sparkles className="w-3 h-3" style={{ color: accent }} />
                {item}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Info bar — scrolls away, not sticky */}
      <div className="border-b" style={{ borderColor: border, backgroundColor: "#ffffff" }}>
        <div className="lg:hidden text-center py-2 text-xs font-semibold" style={{ backgroundColor: "#f1ece2", color: navy }}>
          Mon&ndash;Fri: 7am&ndash;5pm &middot; Sat &amp; Sun: By appointment
        </div>
        <div className="max-w-6xl mx-auto px-6 py-2.5 hidden lg:flex items-center justify-center gap-10 text-xs">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4" style={{ color: accent }} />
            <div className="leading-tight">
              <div className="font-bold" style={{ color: navy }}>Opening Hours</div>
              <div className="text-[#6b7278]">Mon&ndash;Fri 7am&ndash;5pm &middot; Sat &amp; Sun by appt.</div>
            </div>
          </div>
          <div className="w-px h-8" style={{ backgroundColor: border }}></div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4" style={{ color: accent }} />
            <div className="leading-tight">
              <div className="font-bold" style={{ color: navy }}>Call Us</div>
              <div className="text-[#6b7278]">
                <a href="tel:+61478551640" className="hover:underline">Midland: 0478 551 640</a> &middot; <a href="tel:+61451288164" className="hover:underline">Myaree: 0451 288 164</a>
              </div>
            </div>
          </div>
          <div className="w-px h-8" style={{ backgroundColor: border }}></div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4" style={{ color: accent }} />
            <div className="leading-tight">
              <div className="font-bold" style={{ color: navy }}>Email Us</div>
              <div className="text-[#6b7278]">info@carsaloon.com.au</div>
            </div>
          </div>
        </div>
      </div>

      <header className="sticky z-40 bg-[#f8f6f1]/90 backdrop-blur border-b" style={{ top: MARQUEE_HEIGHT, borderColor: border }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
        <a href="/" className="flex items-center gap-2.5">
          <div className="relative shrink-0">
            <img src="/logo.png" alt="Car Saloon" draggable="false" className="h-16 w-auto object-contain drop-shadow-sm" />
            {isChristmasDecorActive() && (
              <SantaHat className="absolute -top-2.5 -right-1.5 w-7 h-auto rotate-[-10deg] drop-shadow-sm" />
            )}
          </div>
          <span style={fraunces} className="text-xl font-semibold text-[#1c2024]">Car Saloon</span>
        </a>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4a5056]">
          <a href="/" className="hover:text-[#0a3b4d]">Home</a>
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="flex items-center gap-1 hover:text-[#0a3b4d]">
              Services <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-0 pt-2">
                <div className="bg-white rounded-xl border shadow-lg py-2 min-w-[200px]" style={{ borderColor: border }}>
                  {serviceLinks.map((s) => (
                    <a key={s.href} href={s.href} className="block px-4 py-2 text-sm text-[#4a5056] hover:bg-[#f1ece2] hover:text-[#0a3b4d]">
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <a href="/ultrapremium" className="hover:text-[#0a3b4d]">Ultra-Premium Finishes</a>
          <a href="/extras" className="hover:text-[#0a3b4d]">Add on Enhancements</a>
          <a href="/products" className="hover:text-[#0a3b4d]">Products</a>
          <a href="/gallery" className="hover:text-[#0a3b4d]">Gallery</a>
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => navigate("/booking")}
            className="px-5 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ backgroundColor: navy }}
          >
            Book Now
          </button>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg"
            style={{ border: `1px solid ${border}` }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5 text-[#13242c]" /> : <Menu className="w-5 h-5 text-[#13242c]" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden border-t px-6 py-4 flex flex-col gap-1 text-sm font-medium text-[#4a5056]" style={{ borderColor: border }}>
          <a href="/" onClick={closeMobile} className="py-2.5">Home</a>
          <button
            onClick={() => setMobileServicesOpen((o) => !o)}
            className="flex items-center justify-between py-2.5 text-left"
          >
            Services
            <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
          </button>
          {mobileServicesOpen && (
            <div className="flex flex-col pl-4 border-l" style={{ borderColor: border }}>
              {serviceLinks.map((s) => (
                <a key={s.href} href={s.href} onClick={closeMobile} className="py-2 text-sm">
                  {s.label}
                </a>
              ))}
            </div>
          )}
          <a href="/ultrapremium" onClick={closeMobile} className="py-2.5">Ultra-Premium Finishes</a>
          <a href="/extras" onClick={closeMobile} className="py-2.5">Add on Enhancements</a>
          <a href="/products" onClick={closeMobile} className="py-2.5">Products</a>
          <a href="/gallery" onClick={closeMobile} className="py-2.5">Gallery</a>
        </nav>
      )}
    </header>
    </>
  );
};

export const RedesignFooter = () => {
  const navigate = useNavigate();

  const footerServiceLinks = isMobileServiceLive()
    ? [...FOOTER_SERVICE_LINKS, { label: "Mobile Service", href: "/mobile-service" }]
    : FOOTER_SERVICE_LINKS;

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: navy }}>
      <Bubble size={180} top="-10%" left="-6%" opacity={0.06} color="#ffffff" />
      <Bubble size={120} bottom="-8%" right="4%" opacity={0.07} color="#ffffff" />
      <Bubble size={70} top="40%" right="20%" opacity={0.05} color="#ffffff" />

      {/* CTA strip */}
      <div className="relative border-b border-white/10 px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 style={fraunces} className="text-2xl font-semibold text-white">Ready for the saloon treatment?</h3>
            <p className="text-white/70 text-sm mt-1">Book online in under a minute — Midland &amp; Myaree.</p>
          </div>
          <button
            onClick={() => navigate("/booking")}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm"
            style={{ backgroundColor: accent, color: "#fff" }}
          >
            Book Now <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main columns */}
      <div className="relative max-w-6xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Car Saloon" draggable="false" className="h-14 w-auto object-contain" />
            <span style={fraunces} className="text-lg font-semibold text-white">Car Saloon</span>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            Perth's Premium Car Detailing Studio — High-end detailing, ceramic coating, tinting and paint correction.
          </p>
          <div className="flex gap-3 pt-1">
            <a
              href="https://www.facebook.com/p/Carsaloon-Perth-100075514525242/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              aria-label="Facebook"
            >
              <FaFacebookF className="w-3.5 h-3.5 text-white" />
            </a>
            <a
              href="https://www.instagram.com/carsaloon_perth"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram className="w-4 h-4 text-white" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: accent }}>Services</h4>
          <div className="flex flex-col gap-2.5">
            {footerServiceLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-white/75 hover:text-white transition-colors">{l.label}</a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: accent }}>Company</h4>
          <div className="flex flex-col gap-2.5">
            {FOOTER_COMPANY_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-white/75 hover:text-white transition-colors">{l.label}</a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>Get In Touch</h4>

          <div className="text-sm text-white/75">
            <div className="font-semibold text-white/90 mb-1.5">Midland</div>
            <div className="flex items-start gap-2.5 mb-1">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              <a href={MIDLAND_MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">7 Loton Avenue, Midland, 6056</a>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 shrink-0 mt-0.5" />
              <a href="tel:+61478551640" className="hover:underline">0478 551 640</a>
            </div>
          </div>

          <div className="text-sm text-white/75 mt-2">
            <div className="font-semibold text-white/90 mb-1.5">Myaree</div>
            <div className="flex items-start gap-2.5 mb-1">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              <a href={MYAREE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">4/41 McCoy Street, Myaree, 6154</a>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 shrink-0 mt-0.5" />
              <a href="tel:+61451288164" className="hover:underline">0451 288 164</a>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-sm text-white/75 mt-1">
            <Mail className="w-4 h-4 shrink-0" />
            <a href="mailto:info@carsaloon.com.au" className="hover:underline">info@carsaloon.com.au</a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
          <div>&copy; {new Date().getFullYear()} Car Saloon — Midland &amp; Myaree, Perth WA</div>
          <div className="flex gap-5">
            {FOOTER_LEGAL_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white transition-colors">{l.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

// Wraps page content with the shared redesign nav + footer, and loads the
// shared fonts. Every /* page (except /, which builds its own
// hero around this same nav/footer) should use this.
const RedesignLayout = ({ children }) => {
  useGoogleFont();
  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif" }} className="bg-[#f8f6f1] text-[#1c2024] min-h-screen flex flex-col">
      <RedesignNav />
      <main className="flex-1">{children}</main>
      <RedesignFooter />
    </div>
  );
};

export default RedesignLayout;
