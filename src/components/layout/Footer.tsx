import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BRAND } from '../../data/brand';
import { FOOTER_COLUMNS, SOCIAL_PLACEHOLDERS } from '../../data/navigation';
import { navigateToHomeSection } from '../../utils/navigation';
import { Container } from '../ui/Container';
import { Modal } from '../ui/Modal';

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6z" />
    </svg>
  );
}

export function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [socialModal, setSocialModal] = useState<{
    platform: string;
    handle: string;
    note: string;
  } | null>(null);

  const handleLinkClick = (sectionId?: string) => {
    if (!sectionId) return;
    navigateToHomeSection(pathname, navigate, sectionId);
  };

  return (
    <footer className="border-t border-[#2A2A2A] bg-[#0D0D0D]/80 pt-16 pb-10">
      <Container>
        {/* Editorial Opening Statement */}
        <div className="border-b border-[#2A2A2A] pb-10">
          <p className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-7xl">
            {BRAND.statement}
          </p>
        </div>

        {/* Navigation Columns + Social Placeholders */}
        <div className="grid grid-cols-2 gap-10 border-b border-[#2A2A2A] py-12 md:grid-cols-4">
          {/* Column 01 — TRAIN */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4FF3F]">
              {FOOTER_COLUMNS.train.title}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_COLUMNS.train.links.map((item) => (
                <li key={item.label}>
                  {'sectionId' in item && item.sectionId ? (
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.sectionId)}
                      className="text-[#A3A3A3] transition-colors hover:text-[#F5F5F5] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      to={item.href}
                      className="text-[#A3A3A3] transition-colors hover:text-[#F5F5F5]"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 02 — COMPANY */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4FF3F]">
              {FOOTER_COLUMNS.company.title}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_COLUMNS.company.links.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.sectionId)}
                    className="text-[#A3A3A3] transition-colors hover:text-[#F5F5F5] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03 — SUPPORT & LEGAL */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4FF3F]">
              {FOOTER_COLUMNS.supportLegal.title}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {FOOTER_COLUMNS.supportLegal.links.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-[#A3A3A3] transition-colors hover:text-[#F5F5F5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Placeholders */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#A3A3A3]">
              CHANNELS (DEMO)
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SOCIAL_PLACEHOLDERS.map((social) => {
                const Icon =
                  social.platform === 'Instagram'
                    ? InstagramIcon
                    : YoutubeIcon;
                return (
                  <li key={social.platform}>
                    <button
                      type="button"
                      onClick={() => setSocialModal(social)}
                      className="inline-flex items-center gap-2.5 text-[#A3A3A3] transition-colors hover:text-[#D4FF3F] cursor-pointer"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{social.platform}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-[#A3A3A3]">
              Social links open a demo notice instead of unrelated external
              accounts.
            </p>
          </div>
        </div>

        {/* Oversized Signature Brand Wordmark */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-[#2A2A2A] py-6 select-none"
        >
          <p className="font-display text-[21vw] font-extrabold uppercase leading-[0.82] tracking-[-0.03em] text-[#D4FF3F] sm:text-[18vw] lg:text-[190px] xl:text-[230px]">
            {BRAND.footerWordmark}
          </p>
        </div>

        {/* Bottom Legal & Prototype Disclosure Bar */}
        <div className="mt-6 space-y-3 text-xs leading-relaxed text-[#A3A3A3]">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p className="font-medium text-[#F5F5F5]">{BRAND.copyright}</p>
            <p>{BRAND.prototypeDisclosure}</p>
          </div>
          <p className="text-[11px] text-[#A3A3A3]/90">
            <strong className="font-semibold text-[#A3A3A3]">
              Fitness Disclaimer:
            </strong>{' '}
            {BRAND.fitnessDisclaimer}
          </p>
        </div>
      </Container>

      <Modal
        isOpen={Boolean(socialModal)}
        onClose={() => setSocialModal(null)}
        title={socialModal ? `${socialModal.platform} — Demo Placeholder` : ''}
      >
        {socialModal && (
          <div className="space-y-3">
            <p className="text-[#F5F5F5]">
              Handle: <span className="font-mono text-[#D4FF3F]">{socialModal.handle}</span>
            </p>
            <p>{socialModal.note}.</p>
            <p>
              This prototype does not link to external personal social media
              accounts.
            </p>
          </div>
        )}
      </Modal>
    </footer>
  );
}
