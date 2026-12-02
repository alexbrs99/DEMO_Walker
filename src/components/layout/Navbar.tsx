import { useState } from 'react';
import { ArrowRight, Menu } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BRAND } from '../../data/brand';
import { HEADER_NAV_LINKS } from '../../data/navigation';
import { navigateToHomeSection } from '../../utils/navigation';
import { Container } from '../ui/Container';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId?: string) => {
    if (!sectionId) return;
    navigateToHomeSection(pathname, navigate, sectionId);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#2A2A2A] bg-[#0D0D0D]/95 backdrop-blur-sm">
        <Container className="flex h-[72px] items-center justify-between">
          <Link
            to="/"
            onClick={() => {
              if (pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="font-display text-lg font-extrabold tracking-[0.08em] text-[#F5F5F5] sm:text-xl"
            aria-label={`${BRAND.name} Home`}
          >
            WALKER <span className="text-[#D4FF3F]">/</span> PERFORMANCE
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            <ul className="flex items-center gap-8">
              {HEADER_NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleSectionLink(item.sectionId)}
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:text-[#F5F5F5] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleSectionLink('programs')}
              className="group inline-flex h-10 items-center gap-2 rounded-[4px] bg-[#D4FF3F] px-5 text-xs font-bold uppercase tracking-[0.1em] text-[#0D0D0D] transition-colors hover:bg-[#e1ff73] cursor-pointer"
            >
              <span>{BRAND.heroPrimaryCta}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="flex h-10 w-10 items-center justify-center border border-[#2A2A2A] text-[#F5F5F5] transition-colors hover:border-[#D4FF3F] hover:text-[#D4FF3F] md:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </Container>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
