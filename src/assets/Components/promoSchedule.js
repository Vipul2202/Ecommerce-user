// Central place to schedule time-boxed promos (popups, carousel slides) so
// they turn off automatically once their run ends, instead of needing a
// manual code removal each time.

export const FATHERS_DAY_PROMO_END = new Date('2026-09-30T17:00:00+08:00');

// Permanently off — not date-based anymore. A device holding a stale
// cached bundle (e.g. an old mobile session) must never be able to see
// the popup/slide or claim the discount again, regardless of its clock.
export const isFathersDayPromoActive = () => false;

export const NOVEMBER_SPECIAL_START = new Date('2026-10-31T00:00:00+08:00');
// Cut short a day early (was 2026-11-30T23:59:59+08:00) so it hands off
// cleanly to the December Special below instead of both running at once.
export const NOVEMBER_SPECIAL_END = new Date('2026-11-29T23:59:59+08:00');

export const isNovemberSpecialActive = () => {
  const now = Date.now();
  return now >= NOVEMBER_SPECIAL_START.getTime() && now <= NOVEMBER_SPECIAL_END.getTime();
};

// Moved up from 2026-12-01 to go live immediately, per request.
export const DECEMBER_SPECIAL_START = new Date('2026-11-30T00:00:00+08:00');
export const DECEMBER_SPECIAL_END = new Date('2026-12-24T23:59:59+08:00');

export const isDecemberSpecialActive = () => {
  const now = Date.now();
  return now >= DECEMBER_SPECIAL_START.getTime() && now <= DECEMBER_SPECIAL_END.getTime();
};

// Purely decorative (Santa hat on the logo, hero snowfall) - runs a day
// past the December Special itself so the site still feels festive on
// Christmas Day, after the booking deadline has passed.
export const CHRISTMAS_DECOR_START = new Date('2026-11-30T00:00:00+08:00');
export const CHRISTMAS_DECOR_END = new Date('2026-12-25T23:59:59+08:00');

export const isChristmasDecorActive = () => {
  const now = Date.now();
  return now >= CHRISTMAS_DECOR_START.getTime() && now <= CHRISTMAS_DECOR_END.getTime();
};

// Starts today, per request. Both the December Special (ended 2026-12-24)
// and the Christmas decor (ended 2026-12-25) have already expired on their
// own by this point, so there's no overlap to manage.
export const NEW_YEAR_SPECIAL_START = new Date('2026-12-26T00:00:00+08:00');
export const NEW_YEAR_SPECIAL_END = new Date('2027-01-31T23:59:59+08:00');

export const isNewYearSpecialActive = () => {
  const now = Date.now();
  return now >= NEW_YEAR_SPECIAL_START.getTime() && now <= NEW_YEAR_SPECIAL_END.getTime();
};

// Not a time-limited promo like the ones above - a permanent new page, just
// with its public launch (nav/footer link, homepage teaser) held back until
// this date. The /mobile-service page itself is always reachable directly;
// this only controls whether the site links to it yet.
export const MOBILE_SERVICE_LAUNCH = new Date('2027-01-01T00:00:00+08:00');

export const isMobileServiceLive = () => Date.now() >= MOBILE_SERVICE_LAUNCH.getTime();

// Time-boxed, unlike the permanent gate above - a confetti burst on first
// page load only makes sense as a one-off launch moment, not forever.
// Runs the full month of January per request; extend this if a longer
// (or shorter) run is decided later.
export const LAUNCH_CELEBRATION_START = MOBILE_SERVICE_LAUNCH;
export const LAUNCH_CELEBRATION_END = new Date('2027-01-31T23:59:59+08:00');

export const isLaunchCelebrationActive = () => {
  const now = Date.now();
  return now >= LAUNCH_CELEBRATION_START.getTime() && now <= LAUNCH_CELEBRATION_END.getTime();
};
