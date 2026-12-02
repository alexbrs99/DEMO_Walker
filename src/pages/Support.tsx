import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import { LegalPageLayout } from './LegalPageLayout';

export function Support() {
  useDocumentTitle('Customer Support (Demo) — WALKER PERFORMANCE');

  return (
    <LegalPageLayout label="SUPPORT · DEMO" title="Customer Support">
      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          Illustrative Support Panel
        </h2>
        <p>
          This page demonstrates how customer support information would be
          structured in the production experience. Because this is a
          frontend-only prototype, no contact form is active and no live email
          inbox or ticket system is connected.
        </p>
      </section>

      <section className="border border-[#2A2A2A] bg-[#181818] p-6 space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#D4FF3F]">
          Common Help Topics
        </h2>
        <ul className="space-y-2 text-sm text-[#F5F5F5]">
          <li>
            • Choosing between FOUNDATION, BUILD, and PERFORM:{' '}
            <Link to="/#comparison" className="text-[#D4FF3F] hover:underline">
              View Program Comparison
            </Link>
          </li>
          <li>
            • Questions about equipment, missed workouts, or access:{' '}
            <Link to="/#faq" className="text-[#D4FF3F] hover:underline">
              Read FAQ
            </Link>
          </li>
          <li>
            • Proposed 14-day refund policy terms:{' '}
            <Link to="/refund-policy" className="text-[#D4FF3F] hover:underline">
              View Refund Policy
            </Link>
          </li>
        </ul>
      </section>

      <p className="text-xs text-[#A3A3A3]">
        Note: Real customer support channels and response SLAs would be added
        prior to commercial deployment.
      </p>
    </LegalPageLayout>
  );
}
