import type { Action } from '../types/types';

export const contactPrompt = {
  "title": "Tell us what breaks today.",
  "copy": [
    "A short description of the process that is not working is enough to start. We reply with questions, not a pitch."
  ],
  "action": {
    "label": "Discuss a project",
    "href": "/contact"
  }
} satisfies { title: string; copy: string[]; action: Action };

export const formCopy = { nameLabel: 'Name', namePlaceholder: 'Your name', emailLabel: 'Email', emailPlaceholder: 'you@company.com', briefPlaceholder: 'What the business does, what is not working, and roughly when you need it.', enquirySend: 'Discuss a project', signupLabel: 'Your email address', signupSend: 'Send', signupError: 'That did not send. Please try again.' } as const;
