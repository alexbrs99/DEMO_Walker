import { useDocumentTitle } from '../utils/useDocumentTitle';
import { LegalPageLayout } from './LegalPageLayout';

export function RefundPolicy() {
  useDocumentTitle('Refund Policy (Demo) — WALKER PERFORMANCE');

  return (
    <LegalPageLayout label="GUARANTEE · DEMO" title="Refund Policy">
      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          1. Proposed 14-Day Walker Guarantee
        </h2>
        <p>
          Under the proposed commercial model demonstrated by this prototype,
          customers who are dissatisfied with the structure, quality, or clarity
          of a purchased training system may request a full refund within 14
          days of purchase.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          2. Fictional & Illustrative Status
        </h2>
        <p>
          This refund policy is fictional and illustrative. No real payments are
          processed by this prototype, and therefore no real refunds apply.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          3. No Outcome Guarantees
        </h2>
        <p>
          The proposed guarantee covers satisfaction with the training system
          materials and clarity. It does not guarantee specific muscle gain, fat
          loss, strength numbers, or physiological outcomes. Formal policy
          approval is required before commercial launch.
        </p>
      </section>
    </LegalPageLayout>
  );
}
