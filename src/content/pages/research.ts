import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "Research | VSD",
    "description": "The longer research direction Vector Space Dynamics is working toward, and how it connects to the engineering work the company does today."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "research-1",
      "title": "Named for where we intend to go.",
      "copy": [
        "Alongside client work, VSD is building toward research in space technology. What follows is the ambition, the disciplines it rests on, and a straight account of how far along it is."
      ],
      "image": "route-research-hero",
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
      "kind": "media",
      "id": "research-2",
      "title": "Building toward research in space technology.",
      "copy": [
        "The company is named for where we intend to go. Alongside client work, VSD is building toward research in space technology, on the same disciplines client systems already demand: hardware that survives real conditions, automation that has to be trusted, and software that cannot afford to guess.",
        "That is a direction, not a service. Nothing on this page is a delivered capability."
      ],
      "image": "home-research",
      "position": "left"
    },
    {
      "kind": "features",
      "id": "research-3",
      "title": "Three disciplines, one standard.",
      "copy": [
        "The same three questions decide whether a client system holds up and whether anything built for space would."
      ],
      "variant": "three",
      "items": [
        {
          "title": "Systems that survive real conditions",
          "description": "In client work that means load, outages and bad data. Further out it means hardware that cannot be repaired once it is up."
        },
        {
          "title": "Automation that has to be trusted",
          "description": "Every model we ship has a defined failure path. At distance, an unexplained wrong answer is not a bug report. It is a loss."
        },
        {
          "title": "Software that cannot afford to guess",
          "description": "Deterministic where it matters, documented for whoever inherits it, and tested against the conditions it will actually meet."
        }
      ]
    },
    {
      "kind": "cta",
      "id": "research-4",
      "title": "Working on something in this direction? We would like to hear about it.",
      "copy": [
        "We are interested in people and organisations doing serious work in this space, and in problems that overlap with what we build. No pitch either way."
      ],
      "action": {
        "label": "Start a conversation",
        "href": "/contact"
      }
    }
  ]
} satisfies PageContent;
