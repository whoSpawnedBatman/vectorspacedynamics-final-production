'use client';

import { useRef, useState } from 'react';
import { formCopy } from '../../content/forms';
import type { EnquiryCopy } from '../../types/types';
import FoldSend from '../ui/fold-send';

type Props = { kind: 'enquiry'; home?: boolean; copy: EnquiryCopy } | { kind: 'footer' };

export function ContactForms(props: Props) {
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const isEnquiry = props.kind === 'enquiry';

  const home = isEnquiry && props.home;
  const [status, setStatus] = useState('');
  const label = home ? (props.copy.submitLabel ?? 'Discuss my project') : formCopy.enquirySend;

  const validate = () => {
    const form = formRef.current;
    if (!form) return true;
    return form.reportValidity();
  };

  const handleSend = async () => {
    setAttempted(false);
    if (home && formRef.current) {
      setStatus('Sending your enquiry…');
      const response = await fetch('/api/project-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(formRef.current))),
      });
      if (response.ok && (await response.json()).delivered === true) return;
    }
    throw new Error(isEnquiry ? props.copy.error : formCopy.signupError);
  };

  return <form ref={formRef} className={isEnquiry ? 'enquiry-form' : 'footer-form'} onSubmit={event => {
    event.preventDefault();
    if (home) formRef.current?.querySelector<HTMLButtonElement>("button.fold-send")?.click();
    else setAttempted(true);
  }}>
    {isEnquiry ? <>
      <div className="enquiry-fields">
        <label>{home ? 'Full name' : formCopy.nameLabel}<span aria-hidden="true"> *</span>
          <input required name="name" autoComplete="name" placeholder={formCopy.namePlaceholder} />
        </label>
        <label>{home ? 'Email address' : formCopy.emailLabel}<span aria-hidden="true"> *</span>
          <input required type="email" name="email" autoComplete="email" placeholder={formCopy.emailPlaceholder} />
        </label>
        {home && <label>Company name
          <input name="company" autoComplete="organization" placeholder="Your company or startup" />
        </label>}
        <label>{props.copy.briefLabel}<span aria-hidden="true"> *</span>
          <textarea required name="project-brief" placeholder={home ? 'Tell us about your idea, challenge or goals.' : formCopy.briefPlaceholder} />
        </label>
      </div>
      {home && <button type="submit" hidden aria-hidden="true" />}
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
        onSuccess={() => { setStatus('Your enquiry has been sent.'); formRef.current?.reset(); }}
        onError={() => { setStatus(''); setAttempted(true); }}
      />
      {props.copy.note && <p className="form-note">{props.copy.note}</p>}
    </> : <>
      <input required type="email" name="email" autoComplete="email" aria-label={formCopy.signupLabel}
        placeholder={formCopy.signupLabel} />
      <FoldSend
        className="fold-send--primary"
        label={formCopy.signupSend}
        pendingLabel="Sending"
        successLabel="Subscribed"
        retryLabel="Try again"
        background="var(--button-fill)"
        color="var(--button-label)"
        successColor="#8cd8b6"
        errorColor="#f29b91"
        width={136}
        height={42}
        radius={12}
        foldDuration={480}
        flightDuration={570}
        resetDelay={1700}
        onBeforeSend={validate}
        onSend={handleSend}
        onError={() => setAttempted(true)}
      />
    </>}
    {home && <p role="status">{attempted ? props.copy.error : status}</p>}
    {!home && attempted && <p className="form-status" role="status">
      {isEnquiry ? props.copy.error : formCopy.signupError}
    </p>}
  </form>;
}
