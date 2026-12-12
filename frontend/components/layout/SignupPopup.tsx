'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { SignupPopup as SignupPopupData } from '@/lib/types';
import { useUi } from '@/lib/client/ui-context';
import { Modal } from '@/components/ui/Modal';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
type Status = 'idle' | 'sending' | 'success';

function validate(value: string, copy: SignupPopupData): string | null {
  const v = value.trim();
  if (!v) return copy.requiredMessage;
  if (v.length > 254 || !EMAIL.test(v)) return copy.invalidMessage;
  return null;
}

// validate on submit, then live once there's an error
export function SignupPopup({ data }: { data: SignupPopupData }) {
  const { open, close } = useUi();
  const isOpen = open === 'signup';
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const inputRef = useRef<HTMLInputElement>(null);
  const ids = { title: useId(), text: useId(), error: useId(), input: useId() };

  // reset when reopened (unless already done)
  useEffect(() => {
    if (isOpen && status !== 'success') {
      setError(null);
      setStatus('idle');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const problem = validate(email, data);
    if (problem) {
      setError(problem);
      inputRef.current?.focus();
      return;
    }
    setStatus('sending');
    setError(null);
    try {
      const form = new FormData(e.currentTarget);
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), website: form.get('website') || undefined }),
      });
      const body = (await res.json().catch(() => null)) as { ok: boolean; code?: string } | null;
      if (res.ok && body?.ok) {
        setStatus('success');
        setEmail('');
        return;
      }
      setStatus('idle');
      setError(body?.code === 'invalid' ? data.invalidMessage : data.errorMessage);
    } catch {
      setStatus('idle');
      setError(data.errorMessage);
    }
    inputRef.current?.focus();
  }

  const success = status === 'success';
  return (
    <Modal open={isOpen} onClose={close} label={data.title} className="popup" elAttr="pop-up-2" overlayClass="popup__overlay" overlayEl="pop-up__overlay-2">
      <div className="pop-up__content popup__content bc--main-white text-align--center" data-el="pop-up__content-2">
        <div className={`form popup__form${success ? ' is-success' : ''}`} data-el="popup__form">
          {!success ? (
            <form className="form__state-default popup__default-state" data-el="form__state-default" onSubmit={onSubmit} noValidate aria-labelledby={ids.title} aria-describedby={ids.text}>
              <div className="div popup__text-wrapper" data-el="popup__text-wrapper">
                <h2 id={ids.title} className="text headline--1 tc--main-black" data-el="popup__text-wrapper__div">{data.title}</h2>
                <p id={ids.text} className="text popup__main-text tc--gray main-text" data-el="popup__main-text">
                  <span>
                    {data.subtitleLineOne}
                    {data.subtitleLineTwo && (
                      <>
                        {' '}
                        <span style={{ whiteSpace: 'pre' }}>{data.subtitleLineTwo}</span>
                      </>
                    )}
                  </span>
                </p>
              </div>
              <div className={`form__field popup__input-group button-title${error ? ' is-error' : ''}`} data-el="form__field">
                <label htmlFor={ids.input} className="visually-hidden">{data.emailPlaceholder}</label>
                <input
                  ref={inputRef}
                  id={ids.input}
                  data-autofocus
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={254}
                  placeholder={data.emailPlaceholder}
                  className="form__input popup__input tc--main-black-40"
                  data-el="form__input"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(validate(e.target.value, data));
                  }}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? ids.error : undefined}
                  disabled={status === 'sending'}
                />
                <p id={ids.error} className="text error-text" data-el="error-text" role="alert">{error}</p>
              </div>
              {/* honeypot */}
              <div className="visually-hidden" aria-hidden="true">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <button type="submit" className="submit_button popup__button" data-el="submit_button" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                <span className="text-button button-title">{data.buttonLabel}</span>
                <span className="div button__separator bc--main-white" data-el="button__separator-3" aria-hidden="true" />
              </button>
            </form>
          ) : (
            <div className="form__state-success" data-el="form__state-success" role="status">
              <p className="text headline--1" data-el="form__state-success__div">{data.successMessage}</p>
            </div>
          )}
        </div>
        <button type="button" className="link button-title popup__close tc--gray" data-el="button-title-4" onClick={close}>
          {data.closeLabel}
        </button>
      </div>
    </Modal>
  );
}
