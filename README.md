# TerraMove Tours — Website

A production-ready React + TypeScript website for TerraMove Tours, a Rwanda-based tourism company.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **Zustand** (state management)
- **React Router v6** (routing)
- **Radix UI / Shadcn-compatible** components
- **Lucide React** (icons)

## Project Structure

```
src/
├── assets/
│   └── images/
│       └── index.ts          ← ALL image URLs live here — swap placeholders here
├── components/
│   ├── layout/
│   │   ├── Layout.tsx         ← Root layout (Navbar + Footer + FAB)
│   │   ├── Navbar.tsx         ← Sticky transparent→solid navbar + mobile drawer
│   │   ├── Footer.tsx         ← Full footer with links and contact
│   │   └── WhatsAppFAB.tsx    ← Floating WhatsApp button
│   ├── sections/
│   │   ├── HeroSection.tsx    ← Full-bleed hero with image slider
│   │   ├── HomeSections.tsx   ← Stats, Services, Experiences, Why Us, How It Works, CTA
│   │   ├── TestimonialsSection.tsx
│   │   └── PageHero.tsx       ← Reusable inner-page hero
│   └── ui/
│       ├── Button.tsx         ← All button variants
│       └── index.tsx          ← SectionHeader, Badge, Divider, StarRating, Section
├── data/
│   └── index.ts               ← All site content (experiences, packages, services, etc.)
├── pages/
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   ├── ServicesPage.tsx
│   ├── ExperiencesPage.tsx
│   ├── PricingPage.tsx
│   ├── ContactPage.tsx
│   └── NotFoundPage.tsx
├── store/
│   └── index.ts               ← Zustand stores (UI + Booking). Admin stub included.
├── types/
│   └── index.ts               ← TypeScript types including admin stubs
├── lib/
│   └── utils.ts               ← cn(), WhatsApp URL builder, scroll helpers
├── App.tsx                    ← Router with admin route stubs in comments
└── main.tsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Replacing Placeholder Images

All images are registered in one file: `src/assets/images/index.ts`

To replace a placeholder with a real photo:
1. Add your image to `public/assets/images/`
2. Update the corresponding URL in `src/assets/images/index.ts`

No need to touch any component files.

## Adding the Admin Dashboard (Future)

The project is pre-wired for admin functionality:

1. **Router**: Uncomment the admin routes in `src/App.tsx`
2. **Store**: Uncomment the `useAdminStore` in `src/store/index.ts`
3. **Types**: `AdminUser` and `BookingRecord` types are already defined in `src/types/index.ts`
4. Create `src/pages/admin/` directory with dashboard pages
5. Create `src/components/layout/AdminLayout.tsx` with auth guard

## WhatsApp Integration

All booking CTAs use WhatsApp. The phone number is defined in:
- `src/lib/utils.ts` → `WHATSAPP_NUMBER`
- `src/store/index.ts` → `WHATSAPP_NUMBER`

Update both when the number changes.

## Brand Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Forest Green | `#1B5E3B` | Primary brand color |
| Gold | `#F5C518` | Accent, CTAs |
| Teal | `#2A9D8F` | Water/wave accent |
| Mint | `#A8D8C8` | Highlight |

## SEO

Meta tags and page titles are set in `index.html`. Update per-page titles by modifying the `<title>` tag and adding per-route meta updates as needed.

## Deployment

This is a standard Vite SPA. Deploy to Vercel, Netlify, or any static host:

```bash
npm run build
# Upload the dist/ folder
```

For Vercel, add a `vercel.json` with SPA rewrites:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
