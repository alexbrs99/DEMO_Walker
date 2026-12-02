import { useDocumentTitle } from '../utils/useDocumentTitle';
import { LegalPageLayout } from './LegalPageLayout';

export function PrivacyPolicy() {
  useDocumentTitle('Privacy Policy (Demo) — WALKER PERFORMANCE');

  return (
    <LegalPageLayout label="LEGAL · DEMO" title="Privacy Policy">
      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          1. Frontend-Only Prototype Scope
        </h2>
        <p>
          This WALKER PERFORMANCE website is a static frontend demonstration
          prototype. It does not operate a backend server, database, analytics
          pipeline, or external user tracking service.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          2. No Personal Information Collected
        </h2>
        <p>
          The prototype does not intentionally collect, store, or transmit
          names, email addresses, phone numbers, billing details, or payment
          card information. The simulated checkout uses local browser session
          storage solely to display a temporary demo reference code on the
          confirmation page.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          3. Pre-Launch Review Required
        </h2>
        <p>
          Prior to any real commercial launch, a finalized privacy notice
          reflecting actual payment processors, hosting providers, and
          applicable data protection regulations must replace this placeholder.
        </p>
      </section>
    </LegalPageLayout>
  );
}
