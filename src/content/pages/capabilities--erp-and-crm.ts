import type { PageContent } from '../../types/types';

export default {
  "meta": {
    "title": "ERP and CRM Systems | VSD",
    "description": "ERP and CRM implementation and customisation that fits your processes, joins up operations and sales data, and stays maintainable."
  },
  "blocks": [
    {
      "kind": "hero",
      "id": "capabilities--erp-and-crm-1",
      "title": "One version of the customer. One version of the order.",
      "copy": [
        "We implement and customise the system that makes pipeline, orders and stock agree, without rebuilding your company around the software.",
        "When sales, operations and finance all trust the same record, month-end stops being a manual reconciliation exercise."
      ],
      "image": "route-cap-erp",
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
      "kind": "features",
      "id": "capabilities--erp-and-crm-scope",
      "title": "What we connect and clean up.",
      "copy": [
        "Most ERP and CRM problems are not missing features — they are mismatched records sitting between departments that need to act on the same truth."
      ],
      "variant": "two",
      "items": [
        {
          "title": "Pipeline to order handoff",
          "description": "Quotes, approvals and won deals flow straight into operational orders with customer terms intact, removing manual re-entry between sales and delivery."
        },
        {
          "title": "Inventory and fulfillment sync",
          "description": "Stock levels, purchase orders and dispatch updates reflect what is actually moving so teams stop promising inventory that is already committed."
        },
        {
          "title": "Billing and reconciliation",
          "description": "Invoices, credit notes and payments stay aligned with delivered work, making exceptions visible immediately instead of weeks later."
        },
        {
          "title": "Operational reporting",
          "description": "Clean views across pipeline, order status and margin pulled directly from live records, instead of exported spreadsheets patched together every Friday."
        }
      ]
    },
    {
      "kind": "faq",
      "id": "capabilities--erp-and-crm-2",
      "title": "What comes up before an ERP switch.",
      "copy": [
        "If yours is not here, ask it in the form and we will answer it plainly."
      ],
      "items": [
        {
          "title": "Which systems do you work with?",
          "description": "Whatever your business already runs on, where it can be customised. Where it cannot, we say so and build the piece that is missing."
        },
        {
          "title": "Will we lose our historical data?",
          "description": "No. We migrate it, keep it readable and reconcile it against the old system before switching."
        },
        {
          "title": "How disruptive is go-live?",
          "description": "The system runs in parallel for an agreed period with the old one still editable. Switching is a decision, not an interruption."
        },
        {
          "title": "Do we have to change our process to match the software?",
          "description": "Only where the software is right and the process is not. We say which is which before configuration starts."
        }
      ]
    },
    {
      "kind": "contact-prompt",
      "id": "capabilities--erp-and-crm-3"
    }
  ]
} satisfies PageContent;
