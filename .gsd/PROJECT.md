# ORoX Website — Project Specification

## Overview
Production website for **ORoX**, an IoT desk-companion robot startup.
Tagline: *"A tiny desk buddy that actually feels."*

## Product Facts (Strict — No Invented Specs)
1. Shows many emotion faces, triggered by touch, shaking, and movement
2. 1.3-inch RGB display
3. Plays sounds
4. Speaks the owner's words, entered through the phone (v1; voice upgrade planned later)
5. Vibrates (haptics)
6. Shows time and weather
7. Works as a phone app too
8. Has online and offline modes
9. Personal desk buddy and day-to-day assistant
*Note: Any price, battery, size, or ship date shown must be clearly marked as a placeholder.*

## Tech Stack
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui-compatible primitives
- **Animation**: Framer Motion + CSS transitions
- **Validation & APIs**: Zod, Next.js Route Handlers (`/api/waitlist`, `/api/contact`, `/api/weather-demo`)
- **Storage & Email**: Supabase/Firebase-ready adapters with local JSON fallback + Resend email adapter
- **Testing**: Vitest (unit tests) + Playwright (smoke tests)
- **Deploy Target**: Vercel
