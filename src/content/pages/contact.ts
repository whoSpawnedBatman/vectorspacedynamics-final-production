import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Contact — Discuss a Project | VSD",
    "description": "Tell VSD what you are trying to build. A short project brief is enough to start the conversation."
  },
  "blocks": [
    {
      "kind": "enquiry",
      "id": "contact-1",
      "title": "Tell us what you are trying to build.",
      "copy": [
        "A short description is enough. No requirements document, no budget discussion up front — just enough to know whether we can help."
      ],
      "lead": true,
      "form": {
        "briefLabel": "What are you trying to build?",
        "note": "We reply within two working days.",
        "error": "That did not send. Please try again."
      }
    },
    {
      "kind": "process",
      "id": "contact-2",
      "intro": "stacked",
      "title": "Three steps, then a straight answer.",
      "copy": [
        "Nothing is sorted by a bot and nobody is put on a call list. The reply comes from the person who would do the work."
      ],
      "items": [
        {
          "title": "We read it properly",
          "description": "Within two working days you get a reply that shows we understood the problem, with the questions we still need answered."
        },
        {
          "title": "A short call",
          "description": "Thirty minutes on what you are trying to do and what is in the way. No deck, no pitch, and you can bring whoever needs to hear it."
        },
        {
          "title": "A written view",
          "description": "We send back how we would approach it, roughly what it involves, and whether we are the right people for it. Sometimes the answer is no."
        }
      ]
    }
  ]
} satisfies PageContent;
