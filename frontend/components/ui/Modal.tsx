'use client';

import { useEffect, useRef, useState } from 'react';

const FADE_MS = 200;

// shared by the signup + team popups. focus trap, esc, scroll lock
export function Modal({
  open,
  onClose,
  label,
  className,
  elAttr,
  overlayClass,
  overlayEl,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  className: string;
  elAttr?: string;
  overlayClass: string;
  overlayEl?: string;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      opener.current = document.activeElement as HTMLElement | null;
      setMounted(true);
      const raf = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      return () => cancelAnimationFrame(raf);
    }
    setVisible(false);
    const t = window.setTimeout(() => {
      setMounted(false);
      opener.current?.focus?.({ preventScroll: true });
    }, FADE_MS);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add('is-modal-open');
    window.__lenis?.stop();

    const focusables = () =>
      Array.from(ref.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []);
    const first = window.setTimeout(() => (ref.current?.querySelector<HTMLElement>('[data-autofocus]') ?? focusables()[0])?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab') {
        const items = focusables();
        if (!items.length) return;
        const [a, z] = [items[0], items[items.length - 1]];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(first);
      document.removeEventListener('keydown', onKey);
      root.classList.remove('is-modal-open');
      window.__lenis?.start();
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return (
    <div
      ref={ref}
      className={`pop-up is-open ${className}`}
      data-el={elAttr}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      style={{ opacity: visible ? 1 : 0, transition: `opacity ${FADE_MS}ms ease` }}
    >
      <div className={`pop-up__overlay ${overlayClass}`} data-el={overlayEl} onClick={onClose} aria-hidden="true" />
      {children}
    </div>
  );
}
