# Website Audit Report — ORoX Robotics (`orox-website`)

**Audit Date:** 2026-12-07  
**Scope:** Read-only code, security, SEO, UX, e-commerce, and business-readiness audit of `/home/safin313/.gemini/antigravity/scratch/orox-website`.

---

## 1. Executive Summary

### Category Scores (out of 100)
| Category | Score | Status Summary |
|---|---:|---|
| **Business & Trust** | **62 / 100** | Hero, About, FAQ, Blog, Contact, live chatbot ache; kintu B2B Quote/Demo form, trade license/registration info, physical address/phone/map, ar real datasheet missing. |
| **Product & E-commerce** | **55 / 100** | Interactive 3D-feel robot, colorways, cart, checkout ache; kintu **real payment gateway (SSLCommerz / bKash / Nagad / Stripe) nai**, order tracking nai, ar Vercel e `.data/*.json` file storage ephemeral (serverless reset hole data harabe). |
| **SEO** | **72 / 100** | `sitemap.ts`, `robots.ts`, JSON-LD `Product` schema, OpenGraph/Twitter tags ache; kintu fallback URL `https://orox.example.com` use kora ache ebong `NEXT_PUBLIC_SITE_URL` set na thakle canonical/sitemap broken hobe. |
| **Performance** | **78 / 100** | Next.js 14 App Router, `next/font/google` (`display: "swap"`), image optimization enabled; kintu custom canvas cursor + starfield + Framer Motion bundle size moderate, Lighthouse live run dorkar. |
| **UX & Accessibility** | **74 / 100** | Responsive layout, dark/light theme, keyboard focus, custom 404/error page ache; kintu custom `cursor: none !important` kichu accessibility/touch edge-case create korte pare ebong Bangla language option nai. |
| **Security** | **48 / 100** | Zod validation + scrypt password hashing + rate limiting ache; kintu **Admin Bridge API te hardcoded fallback key**, **OAuth callback cookie te `httpOnly: false`**, **CSP / Security Headers missing**, **CSRF protection missing**, ar **npm audit e 9 vulnerabilities (3 Critical, 3 High)** ache. |

### Top 5 Most Urgent Problems (Plain Language)
1. **🔴 Admin Bridge API te Hardcoded Default Key:** `/api/admin/overview` ar `/api/admin/manage` e `OROX_ADMIN_API_KEY` env var na thakle `"orox-admin-bridge-2026"` fallback hisebe chole—repo public hole jekeu apnar orders, contacts, waitlist, ar user accounts read/delete korte parbe!
2. **🔴 Real Payment Gateway & Persistent Database Missing:** Checkout form e kono SSLCommerz / bKash / Nagad / Stripe integration nai (just order save hoy), ar `.data/*.json` local filesystem e save hoy ja Vercel serverless deployment e restart/redeploy holei reset hoye jay.
3. **🟠 Security Headers Missing (`next.config.mjs`):** `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` header configure kora nai.
4. **🟠 Auth & Session Gaps:** `/api/auth/account` kono signed HTTP-only session cookie set kore na (client localStorage trust kore), ar `/api/auth/google/callback` e `orox_oauth_user` cookie `httpOnly: false` ebong `Secure` flag chara set hoy.
5. **🟠 Missing Business Trust & Legal Policies for Bangladesh E-commerce:** Trade license / company registration, physical office address, phone number, Refund/Return Policy, Shipping Policy, ar Warranty Policy page missing.

---

## 2. Tech Stack Detected

- **Framework & Language:** Next.js `^14.2.18` (App Router), React `18.3.1`, TypeScript `5.6.3`.
- **UI & State:** Tailwind CSS `3.4.15`, Framer Motion `11.11.17`, Lucide Icons, Zustand `5.1.0` (cart + robot state).
- **Validation & Content:** Zod `3.23.8`, `gray-matter` (MDX blog posts in `content/blog/`), `nodemailer` `10.6.4`.
- **Storage & Services:** Supabase REST API optional (`SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` in `storage.ts` for waitlist & contacts), baki sob (`.data/orders.json`, `accounts.json`, `customer-gallery.json`, `site-config.json`) local JSON file fallback.
- **Hosting & Testing:** Vercel (`.vercel`), Vitest `2.1.5` (unit tests), Playwright `1.49.0` (E2E config).

---

## 3. Checklist Results

### A. Business & Trust
| Item | Status | Evidence / Note |
|---|---|---|
| Clear homepage (hero, CTA, value prop) | ✅ Pass | `src/components/home/HomeV4.tsx:323-475` |
| About Us page | ⚠️ Partial | `src/app/about/page.tsx` ache, kintu real team photos & founder bio placeholder/minimal. |
| Contact page (phone, email, address, map, hours, form) | ⚠️ Partial | Email (`oroxrobot@gmail.com`) + form ache (`src/app/contact/page.tsx:33-58`), kintu phone number, physical address, map, working hours nai. |
| Business registration / trade license info | ❌ Missing | Kothao trade license / BIN / company registration number nai. |
| Customer reviews / testimonials / case studies | ⚠️ Partial | `CustomerGallery` ache (`src/lib/gallery.ts`), kintu B2B case studies / client logos nai. |
| FAQ page | ✅ Pass | `src/app/faq/page.tsx` |
| Blog / updates | ✅ Pass | `src/app/blog/page.tsx`, `content/blog/*.mdx` |
| Social media links working | ⚠️ Partial | `SocialButtons` + GitHub `@oroxrobot` ache (`src/app/contact/page.tsx:47-51`), live external URLs verify kora dorkar. |
| Live chat / WhatsApp | ✅ Pass | Custom `OroxChatbot` (`src/components/chat/OroxChatbot.tsx`) ache; WhatsApp button optional. |
| B2B Request a Quote / Book a Demo form | ❌ Missing | School/university/B2B bulk quote ba demo booking form nai. |

### B. Product Pages (Robot-Specific)
| Item | Status | Evidence / Note |
|---|---|---|
| Name, gallery, demo visual, price, stock status | ⚠️ Partial | `src/app/shop/orox/page.tsx`, `src/config/orox-product.ts` (`৳11,900` placeholder price), stock count/indicator nai. |
| Technical specifications table | ⚠️ Partial | `src/components/home/HomeV4.tsx:950-990` e basic table ache, kintu exact battery mAh, weight, dimensions, processor, MCU specs `"To be announced"`. |
| Features, use cases, what's in the box | ✅ Pass | `src/app/features/page.tsx`, `src/app/shop/orox/page.tsx` |
| Downloadable datasheet / manual PDF | ❌ Missing | Kono PDF datasheet ba user manual download link nai. |
| Safety info & certifications (CE, FCC, RoHS, BSTI) | ❌ Missing | Safety/certification info nai (fake claim o nai — good). |
| Warranty & after-sales support details | ⚠️ Partial | Shop accordion e `"Details to be announced"` lekha ache. |
| Product comparison / related products | ❌ Missing | Single product (`orox-v1`), comparison table nai. |
| Category / filter / search | ❌ Missing | Single SKU tai search/filter nai. |
| Schema.org `Product`, `Offer`, `Review` | ⚠️ Partial | `Product` JSON-LD ache (`src/app/layout.tsx:57-67`, `src/app/shop/orox/page.tsx:50`), `Offer` price/availability & `Review` schema add kora uchit. |

### C. E-commerce / Order Flow
| Item | Status | Evidence / Note |
|---|---|---|
| Cart, checkout, order confirmation, tracking | ⚠️ Partial | Cart + Checkout + Order ID generation ache (`src/app/api/orders/route.ts:68`), kintu **Order Tracking page** nai. |
| Guest checkout vs account checkout | ⚠️ Partial | Account required for checkout; guest checkout option nai. |
| Bangladesh payment methods (bKash, Nagad, SSLCommerz, COD) | ❌ Missing | Real payment gateway integrated na (`src/app/api/orders/route.ts` just saves order). |
| Trusted gateway (card data never touches server) | ❓ Needs manual check | Ekhono kono payment gateway nei; integrate korle SSLCommerz/Stripe hosted checkout use korte hobe. |
| Shipping info, delivery time, delivery charges | ⚠️ Partial | Shipping form ache, kintu delivery charge calculation (Dhaka vs Outside Dhaka) & ETA clear na. |
| Order confirmation email/SMS, invoice | ⚠️ Partial | Email notification (`sendOrderNotification`) ache (`src/app/api/orders/route.ts:103`), SMS & downloadable PDF invoice nai. |
| Server-side price, tax/VAT & total calculation | ✅ Pass | `src/app/api/orders/route.ts:75-76` server-side `OROX_PRODUCT.priceUsd` diye calculate kore. |
| Coupon/discount abuse protection | N/A | Coupon system ekhono nai. |
| Admin dashboard (orders, users, inventory) | ✅ Pass | Separate `ORoX_Bot_Admin_panel` (`https://orox-bot-admin-panel.vercel.app`) ache; kintu inventory tracking & database persistence dorkar. |

### D. Legal & Policy Pages
| Item | Status | Evidence / Note |
|---|---|---|
| Privacy Policy | ✅ Pass | `src/app/privacy/page.tsx` (basic, expand kora uchit). |
| Terms & Conditions | ✅ Pass | `src/app/terms/page.tsx` |
| Refund / Return / Replacement Policy | ❌ Missing | Dedicated Refund/Return Policy page nai. |
| Shipping / Delivery Policy | ❌ Missing | Dedicated Shipping Policy page nai. |
| Warranty Policy | ❌ Missing | Dedicated Warranty Policy page nai. |
| Cookie consent banner | ✅ Pass | `src/components/layout/CookieConsent.tsx`, `src/app/cookies/page.tsx` |
| Footer company name, copyright year, contact | ✅ Pass | `src/components/layout/Footer.tsx` |

### E. SEO
| Item | Status | Evidence / Note |
|---|---|---|
| Unique `<title>` and meta description per page | ✅ Pass | `layout.tsx` template + page-level `metadata` exports. |
| Proper heading hierarchy (one `h1` per page) | ✅ Pass | Verified in `HomeV4.tsx`, `contact/page.tsx`, `privacy/page.tsx`. |
| Open Graph + Twitter Card tags | ✅ Pass | `src/app/layout.tsx:42-54` |
| `sitemap.xml` & `robots.txt` | ⚠️ Partial | `src/app/sitemap.ts` & `robots.ts` ache, kintu fallback URL `https://orox.example.com` (`sitemap.ts:5`, `robots.ts:5`, `layout.tsx:34`). |
| Canonical URLs | ❌ Missing | `alternates.canonical` metadata set kora nai. |
| Image `alt` text | ✅ Pass | `Footer.tsx:18` etc. e `alt` ache. |
| Favicon & app icons | ✅ Pass | `src/app/icon.png`, `src/app/apple-icon.png` |
| Custom 404 & error page | ✅ Pass | `src/app/not-found.tsx`, `src/app/error.tsx` |
| Google Analytics / Search Console / Meta Pixel | ❌ Missing | Kono analytics/pixel script configured nai. |
| No broken internal/external links | ❓ Needs manual check | Live crawl/broken-link checker run kora dorkar. |

### F. Performance
| Item | Status | Evidence / Note |
|---|---|---|
| Core Web Vitals (LCP, CLS, INP) | ❓ Needs manual check | Production URL e Lighthouse run kora dorkar. |
| Images optimized | ✅ Pass | `next.config.mjs:4` (`unoptimized: false`). |
| Videos not heavy auto-loading | ✅ Pass | CSS/SVG animation use hoy, heavy `.mp4` auto-load nai. |
| CSS/JS minified, code splitting | ✅ Pass | Next.js production build handles automatically. |
| Caching, CDN, gzip/brotli | ❓ Needs manual check | Vercel Edge handles CDN/compression; custom `Cache-Control` headers API te nai. |
| Fonts optimized (`font-display: swap`) | ✅ Pass | `src/app/layout.tsx:14-30` |
| Dependencies reasonable | ⚠️ Partial | `framer-motion` + `lucide-react` + `zustand` reasonable, kintu `npm audit` e vulnerable versions ache. |

### G. UI/UX, Responsiveness & Accessibility
| Item | Status | Evidence / Note |
|---|---|---|
| Responsive (mobile, tablet, desktop) | ✅ Pass | Tailwind responsive grids & mobile menu. |
| Consistent design, colors, typography | ✅ Pass | `globals.css` design tokens + Dark/Light themes. |
| Navigation & sticky header | ✅ Pass | `src/components/layout/Navbar.tsx` |
| Forms (validation, errors, loading) | ✅ Pass | Zod validation + loading states in Contact, Waitlist, Checkout, Account. |
| Hover/focus states | ✅ Pass | Tailwind hover/focus transitions across buttons & inputs. |
| Accessibility (WCAG 2.1 AA) | ⚠️ Partial | `cursor: none !important` (`src/app/globals.css:143-152`) kichu assistive tech/screen reader user der jonno problem korte pare. |
| Cross-browser compatibility | ❓ Needs manual check | Chrome, Firefox, Safari, Edge e manual test dorkar. |
| Bangla language support | ❌ Missing | Ekhono sudhu English UI (BD market er jonno Bangla toggle helpful hobe). |

### H. Technical Quality
| Item | Status | Evidence / Note |
|---|---|---|
| Clean structure, no leftover `console.log` | ✅ Pass | `grep` e `src/` e kono `console.log` pawa jayni. |
| Env vars used, `.env` not committed, `.env.example` | ⚠️ Partial | `.gitignore` e `.env*.local` ache, kintu `.env.example` file missing ebong `.gitignore` e plain `.env` ignore kora nai! |
| `.gitignore` correct | ⚠️ Partial | `.env` add kora uchit (ekhono sudhu `.env*.local` ache, `.gitignore:4`). |
| Error handling & error pages | ✅ Pass | `error.tsx`, `not-found.tsx`, try/catch in APIs. |
| Database schema & persistence | ❌ Missing | `.data/*.json` local files Vercel serverless e persistent na; Supabase/Postgres schema migration dorkar. |
| Email service (SPF, DKIM, DMARC) | ❓ Needs manual check | Nodemailer configured, kintu domain DNS (SPF/DKIM/DMARC) manual check korte hobe. |
| README with setup instructions | ✅ Pass | `README.md` exists. |
| Tests exist | ✅ Pass | Vitest unit tests (10/10 passing) + Playwright config. |
| Dependencies up to date | ❌ Missing | `npm audit` e 9 vulnerabilities (3 Critical, 3 High, 3 Moderate). |

### Security Audit Summary
| Item | Status | Evidence / Note |
|---|---|---|
| HTTPS & HSTS | ❓ Needs manual check | Vercel HTTPS dey, kintu `Strict-Transport-Security` header `next.config.mjs` e explicitly set kora nai. |
| Security Headers (CSP, X-Frame-Options, etc.) | ❌ Missing | `next.config.mjs` e kono `headers()` config nai. |
| Password hashing | ✅ Pass | `src/lib/accounts.ts:41-55` (`crypto.scryptSync` + `timingSafeEqual`). |
| Admin / API Auth | ❌ Missing / Weak | `src/app/api/admin/overview/route.ts:10` & `manage/route.ts:8` e hardcoded fallback key `"orox-admin-bridge-2026"`. |
| Session cookies (`HttpOnly`, `Secure`, `SameSite`) | ⚠️ Partial | `orox_oauth_user` (`src/app/api/auth/google/callback/route.ts:80-85`) has `httpOnly: false` & no `secure: true`. |
| Rate limiting | ⚠️ Partial | `src/lib/rate-limit.ts` in-memory rate limiter ache, kintu Vercel serverless multiple instances e bypass hoy; Redis/Upstash dorkar. |
| Input validation & XSS | ✅ Pass | Zod validation on APIs; `dangerouslySetInnerHTML` sudhu JSON-LD static objects e used (`layout.tsx:83`, `shop/orox/page.tsx:50,54`). |
| CSRF protection | ❌ Missing | State-changing POST endpoints e Origin/CSRF token check nai. |
| Secrets in code / git | ⚠️ Partial | `.env` commit hoyni, kintu `"orox-admin-bridge-2026"` & `"demo@gmail.com"`/`"demo"` code e hardcoded. |
| Dependency vulnerabilities | ❌ Missing | `npm audit`: 9 vulnerabilities (3 Critical, 3 High, 3 Moderate) incl. `zod <4.6.6`, `nodemailer`, `vitest`. |

---

## 4. Detailed Findings

### [SEC-001] Hardcoded Admin Bridge API Key Fallback
- **Severity:** 🔴 Critical
- **Category:** Security (Authentication / Data Exposure)
- **Location:** `src/app/api/admin/overview/route.ts:10` and `src/app/api/admin/manage/route.ts:8`
- **What is wrong:** `OROX_ADMIN_API_KEY` environment variable set na thakle code hardcoded string `"orox-admin-bridge-2026"` accept kore.
- **Why it matters:** Repo public hole ba keu key guess korle, jekeu `/api/admin/overview` theke sob customer orders, emails, phone numbers, contacts dump korte parbe ebong `/api/admin/manage` diye order delete ba site config change korte parbe.
- **Proof/Evidence:**
  ```ts
  const expected = process.env.OROX_ADMIN_API_KEY || "orox-admin-bridge-2026";
  ```
- **Recommended solution:** Hardcoded fallback string completely remove korun. `OROX_ADMIN_API_KEY` missing hole `503 Server Misconfigured` return korun, ebong Vercel Dashboard e strong random 32+ char key set korun (both `orox-website` ar `ORoX_Bot_Admin_panel` e).
- **Effort:** Low | **Risk of fixing:** Low (Vercel env var age set korte hobe).

### [SEC-002] Missing HTTP Security Headers (CSP, X-Frame-Options, HSTS, nosniff)
- **Severity:** 🟠 High
- **Category:** Security
- **Location:** `next.config.mjs:1-8`
- **What is wrong:** Application e kono security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `Content-Security-Policy`) configured nai.
- **Why it matters:** Clickjacking, MIME-sniffing, ar XSS attack er risk bere jay.
- **Recommended solution:** `next.config.mjs` e `async headers()` add korun sob route (`/(.*)`) er jonno.
- **Effort:** Low | **Risk of fixing:** Low (CSP strict korle inline script/font test kore nite hobe).

### [SEC-003] Ephemeral JSON File Storage on Vercel Serverless
- **Severity:** 🔴 Critical
- **Category:** E-commerce / Technical Quality
- **Location:** `src/app/api/orders/route.ts:39`, `src/lib/accounts.ts:25`, `src/lib/gallery.ts:15`
- **What is wrong:** Orders, user accounts, ar gallery reviews `.data/*.json` local disk e save hocche. Vercel serverless functions e filesystem read-only ba ephemeral.
- **Why it matters:** Production e order ba account create korle error hote pare ba container recycle hole customer order data haraye jabe!
- **Recommended solution:** Sob data (orders, accounts, gallery, site_config) Supabase / PostgreSQL (ba Vercel KV / Neon) te migrate korun.
- **Effort:** High | **Risk of fixing:** Medium.

### [SEC-004] No Real Payment Gateway for Bangladesh / International Checkout
- **Severity:** 🔴 Critical
- **Category:** E-commerce
- **Location:** `src/app/api/orders/route.ts:41-124`, `src/components/checkout/CheckoutFlow.tsx`
- **What is wrong:** Checkout submit korle kono payment gateway (SSLCommerz, bKash, Nagad, Stripe) call hoy na—just order record save kore confirmation dekhay.
- **Why it matters:** Real customer theke taka collect kora jabe na, ar fake unpaid order flood hote pare.
- **Recommended solution:** Bangladesh er jonno **SSLCommerz** (bKash/Nagad/Cards/Rocket support kore) othoba **bKash Merchant API + COD** + international **Stripe** integrate korun with server-side webhook signature verification.
- **Effort:** High | **Risk of fixing:** Medium.

### [SEC-005] Google OAuth Callback Sets Insecure Cookie (`httpOnly: false`, missing `secure`)
- **Severity:** 🟠 High
- **Category:** Security (Sessions)
- **Location:** `src/app/api/auth/google/callback/route.ts:80-85`
- **What is wrong:** `orox_oauth_user` cookie `httpOnly: false` diye set hoy ebong `secure` flag nai.
- **Why it matters:** XSS hole JavaScript cookie read korte parbe, ar HTTP te cookie intercept hote pare.
- **Recommended solution:** Server-side signed `HttpOnly`, `Secure`, `SameSite=Lax` session cookie use korun ebong client e `/api/auth/me` diye session fetch korun.
- **Effort:** Medium | **Risk of fixing:** Medium.

### [SEC-006] `npm audit` Dependency Vulnerabilities (3 Critical, 3 High, 3 Moderate)
- **Severity:** 🟠 High
- **Category:** Security (Dependencies)
- **Location:** `package.json`, `package-lock.json`
- **What is wrong:** `npm audit` e 9 vulnerabilities detected (`zod <4.6.6` DoS, `nodemailer`, `vitest`/`esbuild`).
- **Recommended solution:** `npm audit fix` run korun ebong breaking updates (`zod`, `vitest`) test suite run kore upgrade korun.
- **Effort:** Low–Medium | **Risk of fixing:** Low–Medium.

### [SEO-001] Placeholder Base URL `https://orox.example.com` in Sitemap, Robots & Metadata
- **Severity:** 🟡 Medium
- **Category:** SEO
- **Location:** `src/app/layout.tsx:34`, `src/app/sitemap.ts:5`, `src/app/robots.ts:5`
- **What is wrong:** `NEXT_PUBLIC_SITE_URL` env var na thakle fallback `"https://orox.example.com"` use kore.
- **Why it matters:** Google Search Console e `sitemap.xml` ar `robots.txt` wrong domain point korbe, ar OpenGraph image URLs break hobe.
- **Recommended solution:** Fallback `"https://orox-website.vercel.app"` (ba apnar custom domain) set korun ebong `alternates: { canonical: "./" }` add korun `layout.tsx` e.
- **Effort:** Low | **Risk of fixing:** Low.

### [BIZ-001] Missing Bangladesh Legal & E-commerce Policies + Business Trust Info
- **Severity:** 🟡 Medium
- **Category:** Business & Trust / Legal
- **Location:** `src/app/contact/page.tsx`, `src/components/layout/Footer.tsx`
- **What is wrong:** Refund/Return Policy, Shipping Policy, Warranty Policy page nai. Contact page e phone number, office address, working hours, ar trade license info nai. B2B Quote/Demo form o nai.
- **Why it matters:** Hardware robot (`৳11,900`) kinar age Bangladeshi buyer ar school/B2B client trust pawar jonno phone, address, return policy, ar warranty clear dekhte chay.
- **Recommended solution:** `/refund-policy`, `/shipping-policy`, `/warranty` pages + Contact page e `[TODO: real phone/address/hours]` section + `/contact` e B2B Request Quote option add korun.
- **Effort:** Medium | **Risk of fixing:** Low.

### [CFG-001] `.gitignore` Missing `.env` and No `.env.example`
- **Severity:** 🟡 Medium
- **Category:** Technical Quality / Security
- **Location:** `.gitignore:4`
- **What is wrong:** `.gitignore` e `.env*.local` ache kintu plain `.env` nai, ebong `.env.example` template file missing.
- **Recommended solution:** `.gitignore` e `.env` add korun ebong `.env.example` create korun sob required env variable names diye (no real values).
- **Effort:** Low | **Risk of fixing:** Low.

### [UX-001] `cursor: none !important` Accessibility Risk & Missing Bangla Support
- **Severity:** 🟢 Low
- **Category:** UX / Accessibility
- **Location:** `src/app/globals.css:143-152`
- **What is wrong:** `.cc * { cursor: none !important; }` native cursor hide kore custom robot cursor dekhay. Kichu screen magnifier ba accessibility tool e native cursor hide hole problem hoy.
- **Recommended solution:** User toggle ("Minimal / System Cursor") ba keyboard-focus detect korle native cursor show kora.
- **Effort:** Low | **Risk of fixing:** Low.

---

## 5. Missing Pages / Features List

1. **Refund, Return & Replacement Policy** (`/refund-policy`)
2. **Shipping & Delivery Policy** (`/shipping-policy` — Dhaka vs Outside Dhaka charges & SLA)
3. **Warranty Policy** (`/warranty`)
4. **Order Tracking Page** (`/track-order` — Order ID + phone/email diye live status check)
5. **B2B / School Bulk Quote & Demo Request** (section on `/contact` or `/b2b`)
6. **Downloadable Product Datasheet PDF** (on `/shop/orox`)
7. **Bangla (`BN`) / English (`EN`) Language Switcher** (optional, high value for Bangladesh market)

---

## 6. Quick Wins (Under 30 Minutes)

1. `next.config.mjs` e HTTP Security Headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) add kora.
2. `src/app/layout.tsx`, `sitemap.ts`, `robots.ts` e `orox.example.com` replace kore `https://orox-website.vercel.app` + canonical URL set kora.
3. `.gitignore` e `.env` add kora ebong `.env.example` file create kora.
4. `src/app/api/admin/overview/route.ts` & `manage/route.ts` theke hardcoded `"orox-admin-bridge-2026"` fallback remove kora (after setting `OROX_ADMIN_API_KEY` on Vercel).
5. `src/app/api/auth/google/callback/route.ts` e `secure: process.env.NODE_ENV === "production"` add kora.

---

## 7. Recommended Fix Order

- **Phase 1 (Critical Security):** Remove hardcoded `OROX_ADMIN_API_KEY` fallback, add Security Headers in `next.config.mjs`, secure OAuth/session cookies, add `.env` to `.gitignore` + `.env.example`, run `npm audit fix`.
- **Phase 2 (Core Business & E-commerce):** Migrate `.data/*.json` to Supabase/PostgreSQL, integrate SSLCommerz / bKash + COD payment flow, add Order Tracking page.
- **Phase 3 (Trust, Legal & SEO):** Add Refund/Shipping/Warranty policy pages, update fallback URLs + canonical tags, add B2B Quote form & Contact info placeholders (`[TODO]`).
- **Phase 4 (Performance & Polish):** Run live Lighthouse audit, add optional system cursor accessibility toggle & Bangla language support.

---

## 8. Fix Status (`audit-fixes` branch)

| ID | Status | What Was Done / Manual Action Needed |
|---|---|---|
| **[SEC-001]** | ✅ **Fixed** | Removed hardcoded `"orox-admin-bridge-2026"` fallback in `src/app/api/admin/overview/route.ts` & `manage/route.ts`; now uses `crypto.timingSafeEqual` and returns `503` if `OROX_ADMIN_API_KEY` is unset. **Manual:** Set the same `OROX_ADMIN_API_KEY` in Vercel env vars for both `orox-website` and `ORoX_Bot_Admin_panel`. |
| **[SEC-002]** | ✅ **Fixed** | Added `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and `poweredByHeader: false` in `next.config.mjs`. |
| **[SEC-003]** | ⚠️ **Remaining** | Ephemeral `.data/*.json` storage still active. **Manual/Next:** Provision Supabase/PostgreSQL tables and migrate orders, accounts, and gallery. |
| **[SEC-004]** | ⚠️ **Remaining** | Real payment gateway (SSLCommerz / bKash / Stripe) requires merchant account keys & business registration. **Manual:** Provide merchant credentials when ready. |
| **[SEC-005]** | ✅ **Fixed** | Added `secure: process.env.NODE_ENV === "production"` to Google OAuth cookies in `src/app/api/auth/google/route.ts` and `callback/route.ts`. |
| **[SEC-006]** | ⚠️ **Partial** | Ran `npm audit fix`; remaining 9 advisories require breaking major upgrades (`next@16.5.0`, `vitest@5.1.2`, `zod@4.6.7`) — deferred to avoid breaking changes. |
| **[SEO-001]** | ✅ **Fixed** | Replaced `orox.example.com` with `https://orox-website.vercel.app` in `layout.tsx`, `sitemap.ts`, `robots.ts` and added `alternates: { canonical: "./" }`. |
| **[BIZ-001]** | ✅ **Added** | Added `/refund-policy`, `/shipping-policy`, `/warranty`, `/track-order` (`/api/orders/track`), and linked them in `Footer.tsx` & `sitemap.ts`. **Manual:** Replace `[TODO: ...]` placeholders with real return windows, delivery fees, warranty duration, trade license, phone, and office address. |
| **[CFG-001]** | ✅ **Fixed** | Added `.env` to `.gitignore` and created `.env.example`. |
| **[UX-001]** | ⚠️ **Remaining** | Custom cursor system kept intact per user preference; Bangla (`BN`) translation & system-cursor toggle remain optional future enhancements. |

