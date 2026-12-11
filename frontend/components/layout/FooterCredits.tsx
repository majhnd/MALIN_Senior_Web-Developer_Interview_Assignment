'use client';

import type { Footer } from '@/lib/types';
import { useUi } from '@/lib/client/ui-context';

// used in the footer and the mobile menu
export function FooterCredits({ footer, variant }: { footer: Footer; variant: 'menu' | 'footer' }) {
  const { openPanel } = useUi();
  const [first, ...rest] = footer.designCredits;
  const ext = (openInNewTab: boolean) => (openInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {});
  return (
    <div className={variant === 'menu' ? 'div popup__footer tc--gray' : 'div footer__credits tc--gray'} data-el={variant === 'menu' ? 'popup__footer' : 'footer__credits'}>
      <span className="text footer-title">{footer.copyright}</span>
      <div className="div footer-designed" data-el="footer-designed">
        {first && (
          <a href={first.href} {...ext(first.openInNewTab)} className="link footer-title text-decoration--none tc--gray">{first.label}</a>
        )}
        {rest.map((c) => (
          <a key={c.href} href={c.href} {...ext(c.openInNewTab)} className="link footer-title text-decoration--none tc--gray">{c.label}</a>
        ))}
      </div>
      <div className="div footer-stroke" data-el="footer-stroke">
        {footer.platformCredit && (
          <a href={footer.platformCredit.href} {...ext(footer.platformCredit.openInNewTab)} className="link footer-title text-decoration--none tc--gray">
            {footer.platformCredit.label}
          </a>
        )}
        <span className="div button__separator" data-el="button__separator-2" aria-hidden="true" />
        <button type="button" className="footer-title text-decoration--none tc--gray footer-team-button" onClick={() => openPanel('team')} aria-haspopup="dialog">
          {footer.teamButtonLabel}
        </button>
      </div>
    </div>
  );
}
