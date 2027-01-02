'use client';

import { useRef, useState } from 'react';
import { trackGenerateLead } from '../../lib/analytics';
import type { EnquiryCopy } from '../../types/types';
import FoldSend from '../ui/fold-send';

export function ContactForms({ copy, careers }: { copy: EnquiryCopy; careers: boolean }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const label = copy.submitLabel ?? 'Discuss my project';
  const placeholder = careers ? 'Role, experience and portfolio link' : 'Tell us about your idea, challenge or goals.';

  const validate = () => {
    const form = formRef.current;
    if (!form || sending) return false;
    for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')) {
      field.setCustomValidity(field.value.trim() ? '' : 'Please fill in this field.');
    }
    return form.reportValidity();
  };

  const handleSend = async () => {
    const form = formRef.current;
    if (!form) throw new Error(copy.error);

    const fields = new FormData(form);
    if (careers) {
      fields.set('project-brief', 'Careers enquiry: ' + fields.get('project-brief'));
    } else if (window.location.pathname === '/contact') {
      const service = new URLSearchParams(window.location.search).get('service');
      if (service) fields.set('service', service);
    }

    setSending(true);
    setStatus('Sending your enquiry…');
    const response = await fetch('/api/project-enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(fields)),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok || (await response.json()).delivered !== true) throw new Error(copy.error);

    const path = window.location.pathname;
    const serviceCategory = careers
      ? 'careers'
      : path.startsWith('/services/')
        ? path.slice('/services/'.length)
        : new URLSearchParams(window.location.search).get('service');
    trackGenerateLead({
      formType: careers ? 'careers_introduction' : 'project_enquiry',
      serviceCategory,
    });
  };

  return (
    <form
      ref={formRef}
      id="enquiry-form"
      className="enquiry-form"
      style={{ scrollMarginTop: 'calc(var(--nav-height, 80px) + 12px)' }}
      onInput={event => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
          field.setCustomValidity('');
        }
        setStatus('');
      }}
      onSubmit={event => {
        event.preventDefault();
        event.currentTarget.querySelector<HTMLButtonElement>('button.fold-send')?.click();
      }}
    >
      <div className="enquiry-fields">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
        <label>Full name<span aria-hidden="true"> *</span>
          <input required readOnly={sending} name="name" autoComplete="name" placeholder="Your name" />
        </label>
        <label>Email address<span aria-hidden="true"> *</span>
          <input required readOnly={sending} type="email" name="email" autoComplete="email" placeholder="you@company.com" />
        </label>
        {!careers && <label>Company name
          <input readOnly={sending} name="company" autoComplete="organization" placeholder="Your company or startup" />
        </label>}
        <label>{copy.briefLabel}<span aria-hidden="true"> *</span>
          <textarea required readOnly={sending} name="project-brief" placeholder={placeholder} />
        </label>
      </div>
      <button type="submit" hidden aria-hidden="true" />
      <FoldSend
        className="fold-send--primary"
        label={label}
        pendingLabel="Sending"
        successLabel="Sent"
        retryLabel="Try again"
        background="var(--button-fill)"
        color="var(--button-label)"
        successColor="#8cd8b6"
        errorColor="#f29b91"
        width={Math.max(184, Math.round(label.length * 7.8 + 60))}
        height={44}
        radius={12}
        foldDuration={480}
        flightDuration={570}
        resetDelay={1700}
        onBeforeSend={validate}
        onSend={handleSend}
        onSuccess={() => {
          setSending(false);
          setStatus('Your enquiry has been sent.');
          formRef.current?.reset();
        }}
        onError={() => {
          setSending(false);
          setStatus(copy.error);
        }}
      />
      {copy.note && <p className="form-note">{copy.note}</p>}
      <p className="form-note">
        By submitting this enquiry, you acknowledge our{' '}
        <a href="/privacy-policy" style={{ textDecoration: 'underline' }}>Privacy Policy</a>.
      </p>
      <p role="status">{status}</p>
    </form>
  );
}
