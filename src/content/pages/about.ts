import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "About Vector Space Dynamics",
    "description": "Vector Space Dynamics is a technology company in India building practical software and intelligent systems, with a long-term ambition in space technology research."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "about-1",
      "title": "Systems you can run without us.",
      "copy": [
        "Vector Space Dynamics is a technology company in India, working with founders and established businesses across five areas: AI and automation, custom software, SaaS products, ERP and CRM, and digital platforms."
      ],
      "image": "route-about-hero",
      "actions": [
        {
          "label": "Discuss a project",
          "href": "/contact"
        }
      ],
      "variant": "viewport",
      "fade": "soft"
    },
    {
      "kind": "split-intro",
      "id": "about-2",
      "title": "The people who scope the work are the people who build it.",
      "copy": [
        "There is no separate sales team, and no handover to a team you have never met. We write the proposal, we write the code, and we are the ones on the call when something breaks."
      ],
      "bullets": [
        {
          "icon": "groups",
          "label": "One team from scoping through to launch, so nothing is lost in translation between the pitch and the build."
        },
        {
          "icon": "repeat",
          "label": "Working software at intervals you can review, rather than one large reveal at the end."
        },
        {
          "icon": "key",
          "label": "Code, documentation and access handed to you as standard, so you are never held hostage by your supplier."
        }
      ]
    },
    {
      "kind": "process",
      "id": "about-3",
      "intro": "stacked",
      "title": "Four stages, and you see something at the end of each.",
      "copy": [
        "We would rather argue about scope on paper than in month four. Each stage has an output you can read and push back on."
      ],
      "items": [
        {
          "title": "Understand",
          "description": "We map how the work happens now, who touches it, and where it breaks. Output: a written understanding of the problem you can correct."
        },
        {
          "title": "Define",
          "description": "Scope, sequence and what we are deliberately leaving out. Output: a plan you can budget against, with the first release named."
        },
        {
          "title": "Build",
          "description": "Short cycles, working software and your team testing as it lands. Output: a system in use, not a demo."
        },
        {
          "title": "Improve",
          "description": "We watch it in real use, fix what the launch exposed, and hand over cleanly when you are ready to run it."
        }
      ]
    },
    {
      "kind": "enquiry",
      "id": "about-4",
      "title": "Tell us what you are trying to build.",
      "copy": [
        "One paragraph is enough. You will get a reply from the person who would actually do the work."
      ],
      "form": {
        "briefLabel": "What are you trying to build?",
        "error": "That did not send. Please try again."
      }
    }
  ]
} satisfies PageContent;
