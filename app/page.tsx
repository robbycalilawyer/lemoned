import { MinimalHeader } from "@/components/MinimalHeader";
import { Hero } from "@/components/Hero";
import { ReceiptWizard } from "@/components/ReceiptWizard";
import { NoCostBand } from "@/components/NoCostBand";
import { ProofBand } from "@/components/ProofBand";
import { StepList } from "@/components/StepList";
import { Accordion } from "@/components/Accordion";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { Footer } from "@/components/Footer";
import { wizard } from "@/lib/content";

export default function Home() {
  return (
    <>
      <MinimalHeader />
      <main id="main">
        <Hero />

        {/* Signature: the receipt wizard. Extra bottom padding on mobile so
            the sticky call bar never overlaps its controls. */}
        <section
          id="wizard"
          aria-labelledby="wizard-heading"
          className="scroll-mt-20 bg-paper px-4 pb-28 pt-4 sm:px-6 md:pb-16"
        >
          <div className="mx-auto mb-6 max-w-md text-center">
            <h2
              id="wizard-heading"
              className="sr-only"
            >
              {wizard.intro}
            </h2>
            <p className="text-sm text-charcoal">{wizard.subhead}</p>
          </div>
          <ReceiptWizard />
        </section>

        <NoCostBand />
        <ProofBand />
        <StepList />
        <Accordion />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
