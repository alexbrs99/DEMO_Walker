import { useDocumentTitle } from '../utils/useDocumentTitle';
import { LegalPageLayout } from './LegalPageLayout';

export function Terms() {
  useDocumentTitle('Terms & Conditions (Demo) — WALKER PERFORMANCE');

  return (
    <LegalPageLayout label="LEGAL · DEMO" title="Terms & Conditions">
      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          1. Illustrative Brand & Products
        </h2>
        <p>
          WALKER PERFORMANCE, James Walker, the training programs (FOUNDATION,
          BUILD, PERFORM), pricing, commercial conditions, testimonials, and
          transformation case studies shown on this site are fictional and
          provided exclusively for frontend product demonstration.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          2. Simulated Transactions
        </h2>
        <p>
          No real contracts, purchases, subscriptions, or digital product
          deliveries occur on this website. Clicking “Complete Demo Purchase”
          triggers a simulated client-side flow only.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          3. Commercial Launch Review
        </h2>
        <p>
          All commercial terms, pricing, intellectual property notices, and
          digital license terms must be formally reviewed and approved prior to
          any live commercial operation.
        </p>
      </section>
    </LegalPageLayout>
  );
}
