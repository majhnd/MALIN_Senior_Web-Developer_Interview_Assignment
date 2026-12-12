'use client';

import type { Footer } from '@/lib/types';
import { useUi } from '@/lib/client/ui-context';
import { Modal } from '@/components/ui/Modal';
import { CloseIcon } from '@/components/ui/icons';

export function TeamPopup({ footer }: { footer: Footer }) {
  const { open, close } = useUi();
  const members = footer.teamMembers;
  const split = Math.ceil(members.length / 2);
  const item = (m: Footer['teamMembers'][number], i: number) =>
    m.url ? (
      <a key={i} href={m.url} target="_blank" rel="noopener noreferrer" className="link popup-link">{m.name}</a>
    ) : (
      <span key={i} className="text popup-link">{m.name}</span>
    );

  return (
    <Modal open={open === 'team'} onClose={close} label={footer.teamButtonLabel} className="footer-popup" elAttr="pop-up" overlayClass="footer-popup__overlay" overlayEl="pop-up__overlay">
      <div className="pop-up__content bc--main-radial footer-popup__list" data-el="pop-up__content">
        <div className="div footer-popup__list-top" data-el="footer-popup__list-top">{members.slice(0, split).map(item)}</div>
        <div className="div footer-popup__list-bottom" data-el="footer-popup__list-bottom">{members.slice(split).map((m, i) => item(m, i + split))}</div>
        <button type="button" className="pop-up__inside-close-button footer-popup__close" data-el="pop-up__inside-close-button" onClick={close} aria-label="Close">
          <CloseIcon />
        </button>
      </div>
    </Modal>
  );
}
