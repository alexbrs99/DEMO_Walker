import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HEADER_NAV_LINKS } from '../../data/navigation';
import { BRAND } from '../../data/brand';
import { navigateToHomeSection } from '../../utils/navigation';
import { Button } from '../ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleNavClick = (sectionId?: string) => {
    onClose();
    if (sectionId) {
      window.setTimeout(() => {
        navigateToHomeSection(pathname, navigate, sectionId);
      }, 60);
    }
  };

  return (
    <div
      id="mobile-navigation-drawer"
      className="fixed inset-0 z-50 flex flex-col bg-[#0D0D0D] md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <div className="flex h-[72px] items-center justify-between border-b border-[#2A2A2A] px-5">
        <span className="font-display text-xl font-extrabold tracking-[0.06em] text-[#F5F5F5]">
          WALKER <span className="text-[#D4FF3F]">/</span> PERFORMANCE
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex h-10 w-10 items-center justify-center border border-[#333333] text-[#F5F5F5] transition-colors hover:border-[#D4FF3F] hover:text-[#D4FF3F] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav
        aria-label="Mobile primary navigation"
        className="flex flex-1 flex-col justify-between px-5 py-8"
      >
        <ul className="divide-y divide-[#2A2A2A] border-y border-[#2A2A2A]">
          {HEADER_NAV_LINKS.map((item, idx) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => handleNavClick(item.sectionId)}
                className="flex w-full items-center justify-between py-5 text-left font-display text-3xl font-bold uppercase tracking-wide text-[#F5F5F5] transition-colors hover:text-[#D4FF3F] cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#A3A3A3]">
                  0{idx + 1}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="space-y-4 pt-8">
          <Button
            variant="primary"
            fullWidth
            onClick={() => handleNavClick('programs')}
          >
            <span>{BRAND.heroPrimaryCta}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <p className="text-center text-xs tracking-wide text-[#A3A3A3]">
            {BRAND.coreProposition}
          </p>
        </div>
      </nav>
    </div>
  );
}
