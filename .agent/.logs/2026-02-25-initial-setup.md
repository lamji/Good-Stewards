# Project Log - Domestic Helper Agency Landing Page

## 2026-02-25
- Created Navbar component.
- Created Hero component with generated placeholder image and specific text. Later updated to Unsplash image.
- Created HowItWorks component with 4 steps.
- Created Mission component.
- Created Footer component, and later updated contact section based on user feedback.
- Created Welcome section with an Unsplash image below the Hero based on user request.
- Created Features section below the Welcome component, with circular images and framed-motion animations.
- Created CallToAction section with an arrow button based on user request.
- Linked all components in `app/page.tsx`
- Implemented bilingual support (EN/ZH) using `next-intl`.
- Move `layout.tsx` and `page.tsx` to `app/[locale]` and updated middleware (via `proxy.ts`).
- Created translations in `messages/` directory.
- Added `LanguageToggle` component to `Navbar`.
- Ran and passed linting and build checks.
