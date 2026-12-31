import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "ERP & CRM Development and Integration | Vector Space Dynamics",
    "description": "Connect your CRM to inventory, purchasing and billing. Follow an order from quote to payment and see how we plan data migration and go-live."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities--erp-and-crm-1",
      "title": "Connect sales, stock and billing with ERP and CRM.",
      "copy": [
        "We build and integrate ERP and CRM systems so a confirmed sale can update inventory, trigger an invoice and keep customer records in sync."
      ],
      "image": "route-cap-erp",
      "actions": [
        {
          "label": "Discuss your systems",
          "href": "/contact?service=erp-crm"
        }
      ],
      "variant": "viewport",
      "fade": "linear"
    },
    {
      "kind": "features",
      "id": "capabilities--erp-and-crm-scope",
      "title": "Follow an order from quote to payment",
      "copy": [
        "Choose the handoff that needs attention first. We can connect existing tools or build the missing workflow."
      ],
      "variant": "two",
      "items": [
        {
          "title": "Sales pipeline",
          "description": "Turn an accepted quote into an order with agreed prices and delivery details intact."
        },
        {
          "title": "Inventory and procurement",
          "description": "Reserve available stock and route shortages to purchasing for review."
        },
        {
          "title": "Invoicing and reconciliation",
          "description": "Match invoices to deliveries and give finance a list of outstanding differences."
        },
        {
          "title": "Operations reporting",
          "description": "See open orders, overdue payments and fulfilment delays without merging departmental exports."
        }
      ]
    },
    {
      "kind": "faq",
      "id": "capabilities--erp-and-crm-2",
      "title": "Questions about ERP and CRM integration",
      "copy": [
        "Before changing systems, review the software you want to keep, the records you need to migrate and the timing of the switch."
      ],
      "items": [
        {
          "title": "Which systems do you work with?",
          "description": "Share the names and versions of your tools. We check available integrations, data exports and customisation options before proposing a connection."
        },
        {
          "title": "Will we lose our historical data?",
          "description": "We agree which records to migrate, test a sample and compare totals against the original system before you approve the switch."
        },
        {
          "title": "How disruptive is go-live?",
          "description": "Timing depends on the integrations and volume of data. We plan testing, a cutover window and a fallback with your team."
        },
        {
          "title": "Do we have to change our process to match the software?",
          "description": "We map the steps you need to keep and flag where configuration or a custom integration would reduce manual work."
        }
      ]
    },
    {
      "kind": "cta",
      "id": "capabilities--erp-and-crm-3",
      "title": "Which systems need to share data?",
      "copy": [
        "Name the tools you use and the record that needs to move between them, such as a quote, an invoice or a stock update."
      ],
      "action": {
        "label": "Discuss your systems",
        "href": "/contact?service=erp-crm"
      }
    }
  ]
} satisfies PageContent;
