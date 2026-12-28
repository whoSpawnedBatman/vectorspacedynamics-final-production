import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Custom Software Development | VSD",
    "description": "Custom internal tools and business software built around your operations, replacing spreadsheets and off-the-shelf workarounds."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities--custom-software-1",
      "title": "Software built around the process you actually run.",
      "copy": [
        "When a spreadsheet has become the business, we replace it with an internal tool that keeps jobs, approvals and history in one place.",
        "Every build is shaped around how your team actually handles daily work and exceptions, so nobody has to invent new workarounds on day one."
      ],
      "image": "route-cap-software",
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
      "kind": "features",
      "id": "capabilities--custom-software-2",
      "title": "Understand, define, build, improve.",
      "copy": [
        "A practical sequence that replaces guesswork with working software your team can test against real jobs early."
      ],
      "variant": "two",
      "items": [
        {
          "title": "Understand the real process",
          "description": "We sit down with the people running the work today and map every handoff, approval and undocumented workaround before writing a line of code."
        },
        {
          "title": "Define the smallest useful scope",
          "description": "We agree on the focused first release that removes the heaviest manual bottleneck, keeping nice-to-haves out of the way until core operations are solid."
        },
        {
          "title": "Build in short releases",
          "description": "We ship working slices on real operational data so your team can react to actual screens and edge cases while the system is still taking shape."
        },
        {
          "title": "Improve from daily use",
          "description": "Launch is the start of feedback, not the end of responsibility. We tighten the rough edges daily use exposes and add what the business genuinely earns next."
        }
      ]
    },
    {
      "kind": "features",
      "id": "capabilities--custom-software-ownership",
      "title": "What stays maintainable after launch.",
      "copy": [
        "Internal software outlives the first project team. We structure the codebase, data and permissions so your business owns it cleanly."
      ],
      "variant": "ruled",
      "items": [
        {
          "title": "Roles, approvals and history",
          "description": "Every change records who made it and when, with permissions matched to how managers, operators and finance actually split responsibility."
        },
        {
          "title": "Structured data migration",
          "description": "Legacy spreadsheets and exports are cleaned, reconciled and moved in with clear fallback checks before the old process is retired."
        },
        {
          "title": "Clear integrations",
          "description": "Accounting, email, ERPs and customer portals connect through documented interfaces rather than fragile one-off scripts."
        },
        {
          "title": "Documentation and handover",
          "description": "Clean repositories, setup notes and runbooks so your own engineers — or ours — can pick up changes safely a year from now."
        }
      ]
    },
    {
      "kind": "contact-prompt",
      "id": "capabilities--custom-software-3"
    }
  ]
} satisfies PageContent;
