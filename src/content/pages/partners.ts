import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Partners and Testimonials | VSD",
    "description": "The businesses and technology partners Vector Space Dynamics works with, along with verified client testimonials as each engagement is cleared for publication."
  },
  "blocks": [
    {
      "kind": "heading",
      "id": "partners-1",
      "title": "The businesses we build with.",
      "copy": [
        "Client and partner marks appear here once each engagement is cleared for publication. If you want to speak to a reference for a project like yours, ask on the first call."
      ]
    },
    {
      "kind": "partners",
      "id": "partners-2",
      "title": "Clients and technology partners.",
      "copy": [
        "Two kinds of mark sit here: the businesses we build for, and the platforms we build on."
      ],
      "variant": "grid",
      "marks": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
    },
    {
      "kind": "testimonials",
      "id": "partners-testimonials",
      "title": "Client testimonials, once cleared to publish.",
      "copy": [
        "We do not publish anonymous praise or fabricated quotes. Verified client testimonials will appear here as each engagement is approved for public reference."
      ],
      "items": [
        {
          "quote": "Placeholder. A verified client quote will go here: what the problem looked like before we started, what our team delivered, and what changed in day-to-day operations.",
          "author": "Client name pending",
          "role": "Role / title pending",
          "organization": "Company name pending",
          "placeholder": true
        },
        {
          "quote": "Placeholder. Reserved for a custom software, SaaS, or platform engagement testimonial reviewed and approved by the client.",
          "author": "Client name pending",
          "role": "Role / title pending",
          "organization": "Company name pending",
          "placeholder": true
        },
        {
          "quote": "Placeholder. Reserved for an AI automation or ERP/CRM engagement testimonial with concrete outcomes the client has agreed to share.",
          "author": "Client name pending",
          "role": "Role / title pending",
          "organization": "Company name pending",
          "placeholder": true
        }
      ],
      "note": "All quotes and attributions above are placeholders and do not represent real endorsements."
    },
    {
      "kind": "contact-prompt",
      "id": "partners-3"
    }
  ]
} satisfies PageContent;
