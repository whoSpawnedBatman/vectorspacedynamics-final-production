import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Contact our software team | Vector Space Dynamics",
    "description": "Tell us who will use the software, what they need to do and any deadlines you have in mind. A few sentences are enough to start."
  },
  "blocks": [
    {
      "kind": "enquiry",
      "id": "contact-1",
      "title": "What would you like to build or improve?",
      "copy": [
        "Tell us who will use the software, what they need to do and any deadlines you have in mind. A few sentences are enough to start."
      ],
      "lead": true,
      "form": {
        "briefLabel": "Project details",
        "note": "Include a link to your current product if it helps.",
        "error": "That did not send. Please try again.",
        "submitLabel": "Discuss your project"
      }
    },
    {
      "kind": "process",
      "id": "contact-2",
      "intro": "stacked",
      "title": "What happens after you send your enquiry?",
      "copy": [
        "We use your brief to identify the decisions that matter before you commit to a build."
      ],
      "items": [
        {
          "title": "Review your brief",
          "description": "We identify the users, systems and constraints involved and follow up with any questions."
        },
        {
          "title": "Talk through the options",
          "description": "On a short call, we discuss what to build first and what you can keep using."
        },
        {
          "title": "Get a written recommendation",
          "description": "We outline a practical scope, the likely work involved and whether our team is a fit."
        }
      ]
    }
  ]
} satisfies PageContent;
