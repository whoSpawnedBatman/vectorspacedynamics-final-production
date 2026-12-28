'use client';

import { useRef, useState } from 'react';
import { formCopy } from '../../content/forms';
import type { EnquiryCopy } from '../../types/types';
import FoldSend from '../ui/fold-send';

type Props = { kind: 'enquiry'; copy: EnquiryCopy } | { kind: 'footer' };

export function ContactForms(props: Props) {
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const isEnquiry = props.kind === 'enquiry';

  const validate = () => {
    const form = formRef.current;
    if (!form) return true;
    return form.reportValidity();
  };

  const handleSend = async () => {
    setAttempted(false);
    // No backend endpoint wired yet: reject so FoldSend shows the retry state honestly.
    throw new Error(isEnquiry ? props.copy.error : formCopy.signupError);
  };

  return <form ref={formRef} className={isEnquiry ? 'enquiry-form' : 'footer-form'} onSubmit={event => {
    event.preventDefault();
    setAttempted(true);
  }}>
    {isEnquiry ? <>
      <div className="enquiry-fields">
        <label>{formCopy.nameLabel}<span aria-hidden="true"> *</span>
          <input required name="name" autoComplete="name" placeholder={formCopy.namePlaceholder} />
        </label>
        <label>{formCopy.emailLabel}<span aria-hidden="true"> *</span>
          <input required type="email" name="email" autoComplete="email" placeholder={formCopy.emailPlaceholder} />
        </label>
        <label>{props.copy.briefLabel}<span aria-hidden="true"> *</span>
          <textarea required name="project-brief" placeholder={formCopy.briefPlaceholder} />
        </label>
      </div>
      <FoldSend
        className="fold-send--primary"
        label={formCopy.enquirySend}
        pendingLabel="Sending"
        successLabel="Sent"
        retryLabel="Try again"
        background="var(--button-fill)"
        color="var(--button-label)"
        successColor="#8cd8b6"
        errorColor="#f29b91"
        width={Math.max(184, Math.round(formCopy.enquirySend.length * 7.8 + 60))}
        height={44}
        radius={12}
        foldDuration={480}
        flightDuration={570}
        resetDelay={1700}
        onBeforeSend={validate}
        onSend={handleSend}
        onError={() => setAttempted(true)}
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
    {attempted && <p className="form-status" role="status">
      {isEnquiry ? props.copy.error : formCopy.signupError}
    </p>}
  </form>;
}
