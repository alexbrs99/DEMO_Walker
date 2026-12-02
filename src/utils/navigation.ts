import type { NavigateFunction } from 'react-router-dom';

export function scrollToSectionId(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const headerOffset = 76;
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

export function navigateToHomeSection(
  pathname: string,
  navigate: NavigateFunction,
  sectionId: string
) {
  if (pathname === '/') {
    scrollToSectionId(sectionId);
    return;
  }
  navigate(`/#${sectionId}`);
}
