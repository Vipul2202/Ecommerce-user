import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { accent, navy, border, fraunces, useGoogleFont } from "./redesignTheme";
import { NEW_YEAR_SPECIAL_END } from "./promoSchedule";

const SIDE_BANNER_DELAY_MS = 1000;
const DISMISS_KEY = "newYearSpecialDismissed";

const MYAREE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=4%2F41+McCoy+Street%2C+Myaree+WA+6154";
const MIDLAND_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=7+Loton+Avenue%2C+Midland+WA+6056";

const NewYearSpecialOfferV2 = () => {
  useGoogleFont();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showSideBanner, setShowSideBanner] = useState(false);
  const [sideBannerExpanded, setSideBannerExpanded] = useState(false);
  const sideBannerTimerRef = useRef(null);

  const offerExpired = Date.now() > NEW_YEAR_SPECIAL_END.getTime();

  useEffect(() => {
    if (offerExpired) return;

    let dismissedThisSession = false;
    try {
      dismissedThisSession = sessionStorage.getItem(DISMISS_KEY) === "true";
    } catch (e) {
      // sessionStorage unavailable (private mode, etc.) - fall back to showing the modal
    }

    if (dismissedThisSession) {
      // Already closed once this browser session - keep the side tab docked, skip the modal.
      setShowSideBanner(true);
      return;
    }

    const modalTimer = setTimeout(() => setShowModal(true), 1500);
    return () => {
      clearTimeout(modalTimer);
      clearTimeout(sideBannerTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCloseModal = () => {
    setShowModal(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "true");
    } catch (e) {
      // ignore - worst case the modal can reappear on a future page load this session
    }
    if (offerExpired) return;
    // The sticky side banner takes over once the modal is dismissed, and
    // stays docked there for the rest of the visit (no re-popping toast).
    sideBannerTimerRef.current = setTimeout(() => setShowSideBanner(true), SIDE_BANNER_DELAY_MS);
  };

  const handleCloseSideBanner = () => {
    setShowSideBanner(false);
    setSideBannerExpanded(false);
    clearTimeout(sideBannerTimerRef.current);
  };

  const goBook = () => navigate("/booking");

  if (offerExpired) return null;

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[9999] px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 relative" style={{ border: `1px solid ${border}` }}>
            <button
              onClick={handleCloseModal}
              className="absolute top-3 right-3 text-2xl text-[#8a8f94] hover:text-[#13242c]"
              aria-label="Close"
            >
              &times;
            </button>

            <div className="relative mx-auto mb-4 w-24 h-24 rounded-full flex flex-col items-center justify-center text-center px-2" style={{ backgroundColor: "#f4c430" }}>
              <span style={fraunces} className="text-2xl font-bold leading-none text-[#13242c]">15%</span>
              <span className="text-[10px] font-semibold uppercase tracking-wide mt-1 leading-tight text-[#13242c]">off each car</span>
            </div>

            <p className="text-center text-xs font-bold uppercase tracking-widest mb-1" style={{ color: accent }}>
              New Year Special
            </p>
            <h2 style={fraunces} className="text-center text-2xl font-semibold text-[#13242c] mb-2">
              Bring A Mate. You Both Save.
            </h2>
            <p className="text-center text-sm text-[#6b7278] mb-4">
              Get two cars detailed on the same day and both cars get 15% off. Perfect for couples, families and neighbours.
            </p>

            <div className="flex flex-col gap-2 mb-4">
              <div className="flex items-center justify-between rounded-xl px-4 py-2.5" style={{ border: `1px solid ${border}` }}>
                <span className="text-sm font-semibold text-[#13242c]">Signature Detail</span>
                <span className="text-sm font-semibold" style={{ color: accent }}>15% off</span>
              </div>
              <div className="flex items-center justify-between rounded-xl px-4 py-2.5" style={{ backgroundColor: navy }}>
                <span className="text-sm font-semibold text-white">The Works</span>
                <span className="text-sm font-semibold text-white">15% off</span>
              </div>
              <p className="text-[11px] text-[#8a8f94] text-center -mt-1">
                Both cars must be Signature Detail or above. Mix and match is fine.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => { handleCloseModal(); goBook(); }}
                className="py-2.5 rounded-full font-semibold text-sm text-white"
                style={{ backgroundColor: navy }}
              >
                Book Your Pair
              </button>
              <a
                href={MYAREE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCloseModal}
                className="text-center py-2.5 rounded-full font-semibold text-sm"
                style={{ border: `1px solid ${border}`, color: "#4a5056" }}
              >
                Myaree Direction
              </a>
              <a
                href={MIDLAND_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCloseModal}
                className="text-center py-2.5 rounded-full font-semibold text-sm"
                style={{ border: `1px solid ${border}`, color: "#4a5056" }}
              >
                Midland Direction
              </a>
            </div>

            <p className="text-center text-[11px] uppercase tracking-wide text-[#8a8f94] mt-4">
              Valid till 31/01/2027
            </p>
            <p className="text-center text-[10px] text-[#8a8f94] mt-1">
              *Applies to Signature Detail and The Works only. Both vehicles must be Signature Detail or above and detailed on the same day. Discount applies to each car. Prices may vary with vehicle size and condition. Not valid with any other offer.
            </p>
          </div>
        </div>
      )}

      {showSideBanner && !sideBannerExpanded && (
        <button
          type="button"
          onClick={() => setSideBannerExpanded(true)}
          className="fixed bottom-24 right-0 z-[9999] rounded-l-2xl shadow-2xl px-2.5 py-4 flex flex-col items-center gap-2 hover:pr-3.5 transition-all"
          style={{ backgroundColor: navy, border: `1px solid ${border}`, borderRight: "none" }}
          aria-label="Open New Year Special offer"
        >
          <span className="text-[10px] font-bold text-white" style={{ writingMode: "vertical-rl" }}>
            NEW YEAR SPECIAL
          </span>
          <span className="relative flex items-center justify-center w-6 h-6">
            <span className="absolute inline-flex w-full h-full rounded-full animate-ping" style={{ backgroundColor: accent, opacity: 0.6 }} />
            <span className="relative flex items-center justify-center w-6 h-6 rounded-full text-[9px] font-bold text-white" style={{ backgroundColor: accent }}>
              %
            </span>
          </span>
        </button>
      )}

      {showSideBanner && sideBannerExpanded && (
        <div
          className="fixed bottom-24 right-0 z-[9999] w-72 max-w-[calc(100vw-1.5rem)] bg-white rounded-l-2xl shadow-2xl p-4 flex gap-3"
          style={{ border: `1px solid ${border}`, borderRight: "none" }}
        >
          <div className="w-1.5 self-stretch rounded-full shrink-0" style={{ backgroundColor: accent }} />
          <div className="flex-1 min-w-0">
            <button
              onClick={() => setSideBannerExpanded(false)}
              className="absolute top-2 right-2 text-lg text-[#8a8f94] hover:text-[#13242c]"
              aria-label="Collapse"
            >
              &times;
            </button>
            <div className="flex items-start gap-3 pr-4">
              <div className="flex-none w-10 h-10 rounded-lg flex items-center justify-center text-[#13242c] text-xs font-bold" style={{ backgroundColor: "#f4c430" }}>
                15%
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: accent }}>
                  New Year Special
                </p>
                <p className="font-semibold text-sm text-[#13242c]">Bring A Mate. You Both Save.</p>
                <p className="text-xs text-[#6b7278] mt-1">Two cars, same day - 15% off both</p>
              </div>
            </div>
            <div className="flex flex-col gap-1 mt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#4a5056]">Signature Detail</span>
                <span className="font-semibold" style={{ color: accent }}>15% off</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#4a5056]">The Works</span>
                <span className="font-semibold" style={{ color: accent }}>15% off</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-3">
              <button
                onClick={() => { handleCloseSideBanner(); goBook(); }}
                className="py-2 rounded-full font-semibold text-xs text-white"
                style={{ backgroundColor: navy }}
              >
                Book Your Pair
              </button>
              <a
                href={MYAREE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2 rounded-full font-semibold text-xs"
                style={{ border: `1px solid ${border}`, color: "#4a5056" }}
              >
                Myaree Direction
              </a>
              <a
                href={MIDLAND_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2 rounded-full font-semibold text-xs"
                style={{ border: `1px solid ${border}`, color: "#4a5056" }}
              >
                Midland Direction
              </a>
            </div>
            <p className="text-[10px] uppercase tracking-wide text-[#8a8f94] mt-2">Valid till 31/01/2027</p>
            <p className="text-[9px] text-[#8a8f94] mt-0.5">*Signature Detail/The Works only, both cars same day. Not valid with any other offer.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewYearSpecialOfferV2;
