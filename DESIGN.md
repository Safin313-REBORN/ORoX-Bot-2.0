# DESIGN.md — ORoX Tactile Desk Hardware

## Identity & Vibe
- **Character**: Tactile, matte-hardware, warm-technical desk object (inspired by Dieter Rams, Teenage Engineering, and Playdate).
- **Voice**: Direct, human, un-hyped, plain English. Zero marketing buzzwords, zero em-dashes, zero decorative emojis.

## Visual Dials
- **ENERGY**: 2 (Confident, crisp contrast, tactile press states)
- **RHYTHM**: 3 (Asymmetric editorial ledger, interactive workbench, spec sheet; zero repetitive 3x3 card grids)
- **MOTION**: 2 (Tactile keycap press physics, smooth 1.3" screen mood transitions, `prefers-reduced-motion` respected)

## Color Palette
- **Ground (Dark Default)**: `#0B0D14` (matte obsidian)
- **Surface / Hardware Chassis**: `#141826` (matte slate)
- **Hairline Border**: `#232942`
- **Primary Text**: `#EEF1FF`
- **Secondary Text**: `#9AA3C7`
- **Single Primary UI Accent**: `#26E0C7` (phosphor mint, paired with `#081014` ink for high contrast)
- **Light Mode Surface**: `#F4F5F8` ground, `#FFFFFF` surface, `#111528` text, `#0F766E` accessible mint accent
- **1.3" Screen Mood Accents**: `#26E0C7` (idle/happy), `#FF6BD6` (love), `#6C7BFF` (sleepy/dizzy), `#FF5A5A` (grumpy) — confined strictly to the robot's 1.3" screen.

## Typography
- **Display / Headings**: `Outfit` (geometric hardware clarity)
- **Body / Interface**: `Work Sans` (clean, legible UI copy)
- **Numbers / Specs / Clocks**: `tabular-nums`

## Elevation, Radii & Rules
- **Flat matte elevation**: No floating shadows or glassmorphism on navbars/cards. Glow is confined strictly to the 1.3" RGB robot screen.
- **Varied border radii**: `10px` keycap buttons, `8px` inputs/chips, `12px` spec containers, `44%` hardware robot chassis.
- **Purposeful icons**: Minimal structural icons only where functionally needed; no sparkles, no decorative emojis.
