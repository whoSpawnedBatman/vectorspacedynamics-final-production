import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Selected Work | VSD",
    "description": "Projects VSD is building and has delivered. Placeholder entries are marked for replacement with verified project detail."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "selected-work-1",
      "title": "Work we can show, and work we can only talk about.",
      "copy": [
        "Our clients own what we build for them, so publishing a case study is their decision, not ours. What you see below is placeholder until each one is cleared. On a call we can describe the closest comparison in detail."
      ],
      "image": "route-work-hero",
      "actions": [
        {
          "label": "Discuss a project",
          "href": "/contact"
        }
      ],
      "variant": "viewport",
      "fade": "linear"
    },
    {
      "kind": "projects",
      "id": "selected-work-2",
      "title": "Each entry holds the same three things.",
      "copy": [
        "What the business was wrestling with, what got built, and what changed afterwards. No mood boards, no fake metrics."
      ],
      "items": [
        {
          "title": "Project placeholder 01",
          "image": "home-work-01",
          "description": "Reserved for a completed project. Client, scope and outcome will be added once publication is approved."
        },
        {
          "title": "Project placeholder 02",
          "image": "home-work-02",
          "description": "Reserved for a completed project. Client, scope and outcome will be added once publication is approved."
        },
        {
          "title": "Project placeholder 03",
          "image": "home-work-03",
          "description": "Reserved for a completed project. Client, scope and outcome will be added once publication is approved."
        },
        {
          "title": "Project placeholder 04",
          "image": "route-work-04",
          "description": "Reserved for a completed project. Client, scope and outcome will be added once publication is approved."
        },
        {
          "title": "Project placeholder 05",
          "image": "route-work-05",
          "description": "Reserved for a completed project. Client, scope and outcome will be added once publication is approved."
        },
        {
          "title": "Project placeholder 06",
          "image": "route-work-06",
          "description": "Reserved for a completed project. Client, scope and outcome will be added once publication is approved."
        }
      ]
    },
    {
      "kind": "enquiry",
      "id": "selected-work-3",
      "title": "Ask us about the closest thing we have built.",
      "copy": [
        "Tell us what you are trying to do. We will tell you what we have done that is nearest to it, including what went wrong on the way."
      ],
      "form": {
        "briefLabel": "What are you trying to build?",
        "error": "That did not send. Please try again."
      }
    }
  ]
} satisfies PageContent;
