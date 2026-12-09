# TASKOO — Design & Implementation Plan

## 1. Workspace Analysis
Inspecting `/Users/abin/Documents/taskoo` revealed:
- Two existing system architecture deliverable directories (`marketplace-system-architecture/` and `mvp-modular-monolith-architecture/`).
- Existing brand asset [symbol.jpeg](file:///Users/abin/Documents/taskoo/symbol.jpeg) featuring the **TASKOO** wordmark ("Turn Plans Into Action.") with Deep Navy typography, an interlocking Sky-Blue-to-Orange infinity loop (`OO`), and three spark accents.
- No existing frontend `package.json` or web application codebase.

Accordingly, the public-facing marketing website and brand documentation are organized cleanly in `/Users/abin/Documents/taskoo/taskoo-website/` without modifying the architecture deliverable folders or building the actual customer/vendor/admin portals.

---

## 2. Visual Direction & Design System
Inspired by **Linear**, **Stripe**, **Airbnb**, **Urban Company**, and **Notion**, without copying any template:
- **Color Architecture**: Anchored in `symbol.jpeg` while disciplined for SaaS-grade clarity—Deep Navy (`#0A1D37`) primary authority, Electric Blue (`#0284C7`) for trust & navigation, Vibrant Orange (`#F97316`) for action CTAs, and crisp White (`#FFFFFF`) / Off-White (`#F8FAFC`) surfaces with `1px` `#E2E8F0` borders (minimal gradients, generous whitespace).
- **Typography**: `Plus Jakarta Sans` (display headlines), `Inter` (body & UI controls), and `Manrope` (labels/eyebrows/numbers).
- **Interactive Motion**: Restrained `framer-motion` reveal transitions and tactile card hover lifts respecting `prefers-reduced-motion`.

---

## 3. Website Information Architecture (All 11 Sections + Interactive Registration Flows)
1. **Navigation Bar**: Sticky translucent header with vector TASKOO logo, links (`Home`, `About Us`, `How It Works`, `For Professionals`, `For Suppliers`, `Our Vision`, `Contact`), responsive mobile drawer, and `Get Started` CTA.
2. **Hero Section**: Headline *"Your Local Needs. One Connected Platform."*, Nashik ecosystem copy, `"Explore TASKOO"` + `"Join as a Professional"` CTAs, and an interactive custom visual depicting Customer ↔ Service Professional ↔ Supplier connected through TASKOO (zero stock photos).
3. **Introducing TASKOO**: Headline *"More Than a Service Platform. A Connected Local Ecosystem."* with 3 balanced stakeholder cards (Customers, Professionals, Suppliers).
4. **How TASKOO Works**: Clear 4-step lead-generation ecosystem flow (`CUSTOMER → SERVICE PROFESSIONAL → SUPPLIER`) explicitly framed as **discovery and enquiry/lead generation** (not e-commerce or payments).
5. **Our Vision**: *"Building a Stronger Local Economy, One Connection at a Time."*
6. **Our Mission**: *"Empowering People. Connecting Businesses. Simplifying Services."* + 3 pillars.
7. **Why TASKOO?**: 6 honest, verifiable value cards (no unverified claims of guaranteed leads or pre-verified workers).
8. **Built for Nashik**: *"Starting Local. Thinking Bigger."* — warm Nashik community focus with expandable city-ready framing.
9. **Join the TASKOO Ecosystem**: 3 equal CTA cards (`Find a Professional`, `Join as a Professional`, `Become a Supplier`) opening tailored interactive registration/enquiry modals (plus dedicated Privacy Policy & Terms modals).
10. **Final CTA**: *"Let's Build a More Connected Local Community."* + `"Be Part of TASKOO"`.
11. **Footer**: TASKOO logo, description, links, stakeholder CTAs, Nashik contact placeholders, social links, Legal modals, and tagline *"Connecting Local Needs With Local Opportunities."*

---

## 4. Technical Architecture (`taskoo-website/`)
- **Stack**: React 19 + TypeScript + Vite + Tailwind CSS v3/v4 + `lucide-react` + `framer-motion`.
- **Structure**:
  - `src/components/brand/TaskooLogo.tsx` (Vector Wordmark + App Icon mark)
  - `src/components/layout/Navbar.tsx` & `Footer.tsx`
  - `src/components/sections/*` (Modular section components for Sections 2–10)
  - `src/components/modals/InterestModal.tsx` & `LegalModal.tsx` (Interactive placeholder registration/enquiry workflows for Customer, Professional, Supplier, and Contact)
  - `src/data/siteContent.ts` (Centralized typed brand copy, categories, Nashik localities, and value propositions)
  - `docs/01-brand-identity-guidelines.md` (Complete 10-part brand identity manual)
