import { useDocumentTitle } from '../utils/useDocumentTitle';
import { LegalPageLayout } from './LegalPageLayout';

export function FitnessDisclaimer() {
  useDocumentTitle('Fitness Disclaimer (Demo) — WALKER PERFORMANCE');

  return (
    <LegalPageLayout label="HEALTH & SAFETY · DEMO" title="Fitness Disclaimer">
      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          1. General Educational Information Only
        </h2>
        <p>
          All training concepts, sample previews, and nutrition overviews
          presented within WALKER PERFORMANCE represent general fitness
          information and do not constitute individualized medical advice,
          diagnosis, or treatment.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          2. Individual Responsibility & Medical Clearance
        </h2>
        <p>
          Physical exercise carries inherent risk. Individuals with pre-existing
          health concerns, injuries, cardiovascular conditions, or medical
          restrictions should seek appropriate guidance from a qualified
          physician or healthcare professional prior to beginning any training
          routine.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base font-bold uppercase tracking-wider text-[#F5F5F5]">
          3. Individual Results Vary
        </h2>
        <p>
          Transformation stories and metrics displayed on this website are
          fictional demonstration examples. Real-world results vary based on
          starting point, training consistency, nutrition, sleep, recovery, and
          individual factors.
        </p>
      </section>
    </LegalPageLayout>
  );
}
