import React from "react";
import { Sparkles, Check, ShieldCheck } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { RedesignNav, RedesignFooter } from "./RedesignLayout";
import { useGoogleFont, accent, navy, border, fraunces } from "./redesignTheme";
import Bubble from "./Bubble";
import gtechniqLogo from "../../img/gtechniq-logo.svg";

const ENQUIRY_MAILTO = "mailto:info@carsaloon.com.au?subject=Mobile%20Service%20Enquiry";

const tiers = [
  {
    title: "Full Detail",
    note: null,
    items: ["Wash and wax", "Windows", "Interior trims", "Roof lining", "Steam-cleaned seats and carpet", "Leather care"],
  },
  {
    title: "Signature Detail",
    note: "Full Detail, plus:",
    items: ["Headlight restoration", "Engine bay degrease", "Hand polish"],
    highlight: true,
  },
  {
    title: "The Works",
    note: "Signature, plus:",
    items: ["Machine buff and polish"],
  },
];

const premiumServices = ["Ceramic coating", "Stage 3 paint correction", "Interior protection"];

const MobileServiceV2 = () => {
  useGoogleFont();

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif" }} className="bg-[#f8f6f1] text-[#1c2024] min-h-screen flex flex-col">
      <RedesignNav />
      <main className="flex-1">
        <div className="relative px-6 pt-20 pb-16 text-center overflow-hidden">
          <Bubble size={140} top="-10%" left="-5%" opacity={0.1} />
          <Bubble size={90} top="50%" right="2%" opacity={0.1} />
          <Bubble size={60} bottom="0%" left="20%" opacity={0.08} />

          <span
            className="relative inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full"
            style={{ backgroundColor: "#fde8b8", color: "#8a6416" }}
          >
            <Sparkles className="w-3.5 h-3.5" /> Coming Soon
          </span>
          <h1 style={fraunces} className="relative text-3xl sm:text-5xl font-semibold text-[#13242c] mt-5 max-w-2xl mx-auto">
            Car Saloon Mobile Service
          </h1>
          <p className="relative text-[#6b7278] mt-4 max-w-xl mx-auto text-base">
            The full Car Saloon clean, in your driveway. Online bookings open soon — enquire now and we'll let you know the moment they're live.
          </p>
          <div className="relative flex flex-wrap items-center justify-center gap-3 mt-7">
            <a
              href={ENQUIRY_MAILTO}
              className="px-7 py-3.5 rounded-full font-semibold text-white shadow-lg hover:scale-105 transition-transform"
              style={{ backgroundColor: navy }}
            >
              Enquire Now
            </a>
            <a
              href="https://www.instagram.com/carsaloon_perth"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold border-2"
              style={{ borderColor: navy, color: navy }}
            >
              <FaInstagram className="w-4 h-4" /> Follow For Updates
            </a>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 pb-14">
          <div className="grid sm:grid-cols-3 gap-5">
            {tiers.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl p-6 flex flex-col gap-3"
                style={
                  t.highlight
                    ? { backgroundColor: navy, border: `1px solid ${navy}` }
                    : { backgroundColor: "#fff", border: `1px solid ${border}` }
                }
              >
                <h3 style={{ ...fraunces, color: t.highlight ? "#fff" : "#13242c" }} className="text-lg font-semibold">
                  {t.title}
                </h3>
                {t.note && (
                  <div className="text-xs font-semibold -mt-2" style={{ color: t.highlight ? "#fff9" : accent }}>
                    {t.note}
                  </div>
                )}
                <ul className="flex flex-col gap-1.5">
                  {t.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm" style={{ color: t.highlight ? "#fff" : "#4a5056" }}>
                      <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: t.highlight ? "#fff" : accent }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 pb-20">
          <div className="rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-5" style={{ border: `1px solid ${border}`, backgroundColor: "#fff" }}>
            <div className="flex items-center gap-2 shrink-0">
              <ShieldCheck className="w-5 h-5" style={{ color: accent }} />
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>Plus Premium Services</span>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 flex-1">
              {premiumServices.map((s) => (
                <span key={s} className="flex items-center gap-1.5 text-sm font-medium text-[#13242c]">
                  <Check className="w-4 h-4" style={{ color: accent }} /> {s}
                </span>
              ))}
            </div>
            <img src={gtechniqLogo} alt="GTechniq Certified" draggable="false" className="h-6 w-auto shrink-0" />
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 pb-20 text-center">
          <div className="rounded-2xl p-8" style={{ backgroundColor: navy }}>
            <h3 style={fraunces} className="text-xl font-semibold text-white mb-2">Want To Be The First To Know?</h3>
            <p className="text-white/80 text-sm mb-5">Online bookings open soon. Enquire by email or follow us on social and we'll share the launch details as soon as they're ready.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={ENQUIRY_MAILTO}
                className="px-6 py-3 rounded-full font-semibold text-sm"
                style={{ backgroundColor: accent, color: "#fff" }}
              >
                Enquire Now
              </a>
              <a
                href="https://www.facebook.com/p/Carsaloon-Perth-100075514525242/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://www.instagram.com/carsaloon_perth"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>
      </main>
      <RedesignFooter />
    </div>
  );
};

export default MobileServiceV2;
