/**
 * IMAGE REGISTRY
 * ─────────────────────────────────────────────────────────────────────────────
 * All images used across the site are defined here.
 * To replace a placeholder with a real photo, simply update the URL below.
 *
 * Placeholder images use Unsplash (Rwanda/Africa nature & travel themes).
 * When you have real photography, swap the URL — no need to hunt through components.
 *
 * Dimensions guide:
 *   HERO        → 1920×1080  (16:9 landscape, very wide)
 *   CARD        → 800×600    (4:3 landscape)
 *   PORTRAIT    → 600×800    (3:4 portrait, good for team/testimonials)
 *   GALLERY     → 1200×800   (3:2, general gallery)
 *   THUMBNAIL   → 400×400    (1:1 square)
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── Brand ─────────────────────────────────────────────────────────────────

export const LOGO_IMAGE = "/assets/images/terra-nobg.png";
// TODO: Replace with the actual TerraMove logo file placed in /public/assets/images/

// ─── Hero Slides ───────────────────────────────────────────────────────────

export const HERO_IMAGES = {
  slide1:
    "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1920&q=85",
  // Rwanda mountain gorilla habitat – misty jungle
  slide2:
    "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&q=85",
  // Africa savanna landscape – golden hour
  slide3:
    "https://images.unsplash.com/photo-1687986261123-b17f08f2796c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lnYWxpfGVufDB8fDB8fHww",
  // Kigali city aerial at dusk
};

// ─── Experience / Tour Cards ───────────────────────────────────────────────

export const EXPERIENCE_IMAGES = {
  gorillaTrekking:
    "https://plus.unsplash.com/premium_photo-1686232986531-b26f3ceacf4d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8UndhbmRhJTIwR29yaWxsYSUyMHRyZWtraW5nfGVufDB8fDB8fHww",
  // Mountain gorilla in Volcanoes National Park
  waterfalls:
    "https://images.unsplash.com/photo-1578507065211-1c4e99a5fd24?w=800&q=80",
  // African waterfall in lush forest
  kigaliCity:
    "https://images.unsplash.com/photo-1687986261123-b17f08f2796c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lnYWxpfGVufDB8fDB8fHww",
  // Kigali city skyline / street scene
  culinaryFood:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  // African cuisine platter – colorful and vibrant
  cultureHeritage:
    "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80",
  // Traditional African cultural scene
  adventure:
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
  // Scenic green Rwanda hills / nature
};

// ─── Experiences Gallery ───────────────────────────────────────────────────

export const GALLERY_IMAGES = {
  gorillaTrekking: [
    "https://images.unsplash.com/photo-1611161923514-a3f2a4a645be?w=1200&q=80",
    "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1200&q=80",
    "https://images.unsplash.com/photo-1472491235688-bdc81a63246e?w=1200&q=80",
  ],
  waterfalls: [
    "https://images.unsplash.com/photo-1578507065211-1c4e99a5fd24?w=1200&q=80",
    "https://images.unsplash.com/photo-1504884790557-80ffe8e4d4c7?w=1200&q=80",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
  ],
  kigaliCity: [
    "https://images.unsplash.com/photo-1612437118882-a0a0abf64c5e?w=1200&q=80",
    "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=1200&q=80",
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80",
  ],
  culinaryFood: [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
    "https://images.unsplash.com/photo-1476224203421-9ac39bcb3b42?w=1200&q=80",
    "https://images.unsplash.com/photo-1567529692333-de9fd6772897?w=1200&q=80",
  ],
};

// ─── About Page ────────────────────────────────────────────────────────────

export const ABOUT_IMAGES = {
  teamPhoto:
    "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?w=800&q=80",
  // Friendly travel guides/team in Rwanda
  landscape:
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
  // Rwanda rolling hills – "land of a thousand hills"
  guide:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
  // Professional tour guide with tourists
};

// ─── Testimonials / Avatars ────────────────────────────────────────────────

export const AVATAR_IMAGES = {
  // These are generic portrait placeholders
  person1:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  person2:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  person3:
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  person4:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
};
