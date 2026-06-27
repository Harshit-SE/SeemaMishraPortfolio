import { SITE_CONFIG } from '@/constants/site';

/**
 * App
 * ------------------------------------------------------------------
 * This component is currently a SCAFFOLD, not the real homepage.
 * Right now its only job is to prove that our foundation actually
 * works end-to-end before we build anything else on top of it:
 *
 *   1. The '@/...' path alias resolves correctly (see the import above).
 *   2. Our Tailwind theme tokens (bg-primary, font-heading, etc.) render
 *      with the right colors and fonts.
 *   3. Centralized placeholder data (SITE_CONFIG) flows into a component.
 *
 * In the next steps we will replace everything inside this <main> with:
 * <DisclaimerModal />, <Navbar />, <Hero />, <About />, ...
 * one section at a time, each reviewed before we move to the next.
 */
function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-white px-6 text-center">
      <h1 className="font-heading text-4xl font-semibold text-primary">
        {SITE_CONFIG.advocateName}
      </h1>
      <p className="font-body text-body-text">{SITE_CONFIG.designation}</p>
      <span className="rounded-sm bg-accent px-3 py-1 text-sm text-white">
        Step 1 foundation ✓ — sections come next
      </span>
    </main>
  );
}

export default App;
