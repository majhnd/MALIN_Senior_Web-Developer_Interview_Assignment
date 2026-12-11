'use client';

import { useEffect, useRef } from 'react';
import type { Footer, Header } from '@/lib/types';
import { useUi } from '@/lib/client/ui-context';
import { scrollToAnchor } from '@/lib/client/scroll';
import { CloseIcon, CloseSmallIcon, PenMarkIcon } from '@/components/ui/icons';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { OrderContent } from './OrderButton';
import { FooterCredits } from './FooterCredits';

// closes first, then jumps to the section
export function MobileMenu({ header, footer }: { header: Header; footer: Footer }) {
  const { open, openPanel, close } = useUi();
  const isOpen = open === 'menu';
  const ref = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // focus + esc + scroll lock
  useEffect(() => {
    if (!isOpen) return;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('is-menu-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('is-menu-open');
    };
  }, [isOpen, close]);

  const go = (anchor: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    close();
    window.setTimeout(() => scrollToAnchor(anchor), 300);
  };

  return (
    <div
      ref={ref}
      className={`popup-menu${isOpen ? ' is-open' : ''}`}
      data-el="popup-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!isOpen}
    >
      <div className="div popup-menu__content" data-el="popup-menu__content">
        <div className="div popup-menu__top" data-el="popup-menu__top">
          <div className="div popup__header" data-el="popup__header">
            <div className="div header__links" data-el="header__links">
              <a href="#top" onClick={go('top')} className="link-block header__logo-link" data-el="header__logo-link" aria-label={`${header.logoAlt}: back to top`}>
                <span
                  className="svg-icon tc--main-black header__icon--static logo-mask"
                  data-el="header__icon--static"
                  style={header.logo ? ({ '--logo': `url("${header.logo.url}")` } as React.CSSProperties) : undefined}
                />
              </a>
              <button ref={closeBtn} type="button" className="div header__button-close" data-el="header__button-close" onClick={close} aria-label="Close menu">
                <span className="svg-icon header__close-icon" data-el="header__close-icon"><CloseIcon /></span>
                <span className="svg-icon header__close-icon" data-el="header__close-icon-2"><CloseSmallIcon /></span>
              </button>
              <div className="div button__logo" data-el="button__logo" aria-hidden="true">
                <span className="svg-icon" data-el="button__logo__span"><PenMarkIcon /></span>
              </div>
            </div>
          </div>
          <nav className="div popup__links-wrapper" data-el="popup__links-wrapper" aria-label="Menu">
            {header.navLinks.map((link, i) => (
              <a key={link.anchor} href={`#${link.anchor}`} onClick={go(link.anchor)} className="link-block popup__link-block" data-el={i ? `popup__link-block-${i + 1}` : 'popup__link-block'}>
                <span className="text menu-link tc--main-black">{link.label}</span>
              </a>
            ))}
          </nav>
        </div>
        {header.orderButton && (
          <button type="button" className="div popup__order" data-el="popup__order" onClick={() => openPanel('signup')} aria-haspopup="dialog">
            {header.menuImage && (
              <span className="div popup__img-wrapper" data-el="popup__img-wrapper">
                <ResponsiveImage image={header.menuImage} className="image__img" sizes="100vw" />
              </span>
            )}
            <OrderContent data={header.orderButton} />
          </button>
        )}
        <FooterCredits footer={footer} variant="menu" />
      </div>
    </div>
  );
}
