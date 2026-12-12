'use client';

import type { Footer as FooterData } from '@/lib/types';
import { useUi } from '@/lib/client/ui-context';
import { StrapiImage } from '@/components/ui/ResponsiveImage';
import { el } from '@/lib/el';

export function Footer({ data }: { data: FooterData }) {
  const { openPanel } = useUi();
  const statement = data.statement.split('\n').filter(Boolean);
  const ext = (newTab: boolean) => (newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {});
  const links = (offset: number) =>
    data.navLinks.map((l, i) => (
      <a key={l.anchor} href={`#${l.anchor}`} className="link footer__link-wrapper footer-link--white" data-el={el('footer__link-wrapper', offset + i + 1)}>
        {l.label}
      </a>
    ));

  return (
    <footer className="section footer bc--main-black tc--main-white" data-el="footer" data-header-theme="light">
      <div className="container container--primary" data-el="container--primary-10">
        <div className="div footer__content" data-el="footer__content">
          <div className="div footer__content-top" data-el="footer__content-top">
            <div className="div footer__description-wrapper" data-el="footer__description-wrapper">
              {statement.map((p, i) => (
                <p key={i} className="text footer-text footer__description" data-el={el('footer-text', i + 1)}>{p}</p>
              ))}
            </div>
            <div className="div footer__info-wrapper" data-el="footer__info-wrapper">
              <nav className="div footer__menu" data-el="footer__menu" aria-labelledby="footer-nav-title">
                <h2 id="footer-nav-title" className="text footer-title tc--main-white-55" data-el="footer-title-6">{data.navTitle}</h2>
                <div className="div footer__links" data-el="footer__links">{links(0)}</div>
                <div className="div footer__links--static" data-el="footer__links--static">{links(data.navLinks.length)}</div>
              </nav>
              <div className="div footer__year" data-el="footer__year">
                <h3 className="text footer-title tc--main-white-55" data-el="footer-title-7">{data.yearLabel}</h3>
                <p className="text footer__year-text" data-el="footer__year-text">{data.year}</p>
              </div>
            </div>
          </div>
          <div className="div footer__content-bottom" data-el="footer__content-bottom">
            <p className="text footer__copyright footer-title tc--main-white-50" data-el="footer__copyright">{data.copyright}</p>
            <div className="div footer__team-wrapper" data-el="footer__team-wrapper">
              <div className="div footer__team" data-el="footer__team">
                {data.platformCredit && (
                  <div className="div footer__link-wrapper" data-el="footer__link-wrapper-9">
                    <a href={data.platformCredit.href} {...ext(data.platformCredit.openInNewTab)} className="link footer-link--gray" data-el="footer-link--gray">
                      {data.platformCredit.label}
                    </a>
                  </div>
                )}
                {data.divider && (
                  <div className="image footer__team-icon" data-el="footer__team-icon" aria-hidden="true">
                    <StrapiImage media={data.divider} className="image__img" alt="" sizes="12px" elAttr="image__img-32" />
                  </div>
                )}
                <div className="div footer__link-wrapper" data-el="footer__link-wrapper-10">
                  <button type="button" className="footer-link--gray footer-team-button" data-el="footer-link--gray-2" onClick={() => openPanel('team')} aria-haspopup="dialog">
                    {data.teamButtonLabel}
                  </button>
                </div>
              </div>
              <div className="div footer__design-team" data-el="footer__design-team">
                {data.designCredits.map((c, i) => (
                  <a key={c.href} href={c.href} {...ext(c.openInNewTab)} className="link footer-link--gray" data-el={`footer-link--gray-${i + 3}`}>
                    {c.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
