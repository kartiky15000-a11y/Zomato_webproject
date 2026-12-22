// index.js: landing page (index.html). Needs data.js to be loaded first.

// Swap any broken image for the fallback graphic
document.addEventListener("error", (event) => {
  const el = event.target;
  if (el.tagName === "IMG" && el.src !== FALLBACK_IMAGE) el.src = FALLBACK_IMAGE;
}, true);

// Numbers come from data.js, so they always match the real data
const STATS = {
  restaurants: RESTAURANTS.length,
  cities: CITIES.length,
  dishes: RESTAURANTS.reduce((sum, r) => sum + r.menu.length, 0)
};

const COUPON_TEXT = {
  code: PRICING.coupon.code,
  percent: PRICING.coupon.percent,
  max: PRICING.coupon.maxDiscount
};

document.querySelectorAll("[data-stat]").forEach((el) => (el.textContent = STATS[el.dataset.stat]));
document.querySelectorAll("[data-coupon]").forEach((el) => (el.textContent = COUPON_TEXT[el.dataset.coupon]));

function countUp(el) {
  const target = STATS[el.dataset.stat];
  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - start) / 1200, 1);
    el.textContent = Math.round(target * progress);
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Count up once, when the numbers scroll into view
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    document.querySelectorAll("[data-stat]").forEach(countUp);
    observer.disconnect();
  });
  observer.observe(document.querySelector("#stats"));
}
