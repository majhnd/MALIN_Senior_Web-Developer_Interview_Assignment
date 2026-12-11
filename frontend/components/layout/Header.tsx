'use client';

import { useEffect, useRef } from 'react';
import type { Header as HeaderData } from '@/lib/types';
import { useUi } from '@/lib/client/ui-context';
import { isDesktop } from '@/lib/client/scroll';
import { BurgerIcon, PenMarkIcon } from '@/components/ui/icons';
import { HeaderOrderButton } from './OrderButton';

// desktop: colour flips at fixed scroll progress points (same numbers as the original site)
const DESKTOP_WHITE_RANGES: [number, number][] = [[0, 8.17], [20.51, 37.58], [40.83, 58.6], [76.29, 101]];

export function Header({ data }: { data: HeaderData }) {
  const ref = useRef<HTMLElement>(null);
  const { openPanel } = useUi();

  // theme + hide on scroll down
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let last = window.scrollY;
    let ticking = false;
    let started = false;
    const startTimer = window.setTimeout(() => (started = true), 2600);

    const scrollPercent = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? (window.scrollY / max) * 100 : 0;
    };

    const setTheme = (theme: 'light' | 'dark') => header.setAttribute('data-theme', theme);

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const p = scrollPercent();
      if (isDesktop()) {
        setTheme(DESKTOP_WHITE_RANGES.some(([a, b]) => p >= a && p < b) ? 'light' : 'dark');
      } else {
        // mobile: whatever section is under the header
        const bottom = header.getBoundingClientRect().bottom;
        let theme: 'light' | 'dark' = 'light';
        document.querySelectorAll<HTMLElement>('[data-header-theme]').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.height > 0 && r.top <= bottom) theme = el.dataset.headerTheme as 'light' | 'dark';
        });
        setTheme(theme);
      }
      if (!started || p < 6) header.style.transform = 'translateY(0)';
      else if (y - last > 5) header.style.transform = 'translateY(-101%)';
      else if (y - last < -5) header.style.transform = 'translateY(0)';
      last = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(startTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header ref={ref} className="section header" data-el="header" data-theme="light">
      <div className="container container--primary" data-el="container--primary">
        <div className="div header__wrapper" data-el="header__wrapper">
          <div className="div header__links" data-el="header__links-2">
            <a href="#top" className="link-block header__logo-link" data-el="header__logo-link-2" aria-label={`${data.logoAlt}: back to top`}>
              <span
                className="svg-icon header__icon logo-mask"
                data-el="header__icon"
                role="img"
                aria-label={data.logoAlt}
                style={data.logo ? ({ '--logo': `url("${data.logo.url}")` } as React.CSSProperties) : undefined}
              />
            </a>
            <button
              type="button"
              className="div button__mobile-menu"
              data-el="button__mobile-menu"
              onClick={() => openPanel('menu')}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <span className="svg-icon header__burger" data-el="header__burger"><BurgerIcon /></span>
            </button>
            <nav className="div header__menu" data-el="header__menu" aria-label="Main">
              {data.navLinks.map((link, i) => (
                <a key={link.anchor} href={`#${link.anchor}`} className="link menu-link" data-el={`menu-link-${i + 5}`} data-scramble="">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="div button__logo" data-el="button__logo-2" aria-hidden="true">
              <span className="svg-icon header__logo-icon" data-el="header__logo-icon"><PenMarkIcon /></span>
            </div>
          </div>
          {data.orderButton && <HeaderOrderButton data={data.orderButton} />}
        </div>
      </div>
    </header>
  );
}
