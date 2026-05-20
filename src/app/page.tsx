/**
 * app/page.tsx
 * ------------
 * Home page — composes all sections in order.
 * This file should stay thin: just section imports and ordering.
 * No logic, no state, no inline styles here.
 *
 * User journey:
 * Hero → SocialProof → Services → Process → Case Studies → Testimonials → CTA
 */

import {
  Hero,
  SocialProof,
  Services,
  Process,
  Experience,
  Work,
  Testimonials,
  CTA,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      {/* 1. Hook — value proposition */}
      <Hero />

      {/* 2. Trust signal — metrics + logos */}
      <SocialProof />

      {/* 3. Explore — what we build */}
      <Services />

      {/* 4. Process — how we build */}
      <Process />

      {/* 5. Capability proof */}
      <Experience />

      {/* 6. Proof — case studies */}
      <Work />

      {/* 7. Social proof — testimonials */}
      <Testimonials />

      {/* 8. Convert */}
      <CTA />
    </>
  );
}
