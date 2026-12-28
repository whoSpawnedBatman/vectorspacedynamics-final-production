import type { PageContent } from '../../types/types';

export default {
  meta: {
    title: 'Careers | Vector Space Dynamics',
    description:
      'Join Vector Space Dynamics in India. Small engineering and design teams building AI automation, custom software, SaaS products and ERP systems.',
  },
  blocks: [
    {
      kind: 'hero',
      id: 'careers-hero',
      title: 'Small teams, real systems, no theatre.',
      copy: [
        'We hire engineers, designers and operators who would rather build software that survives year two than sit in meetings about roadmaps. Based in India, working across AI automation, custom software, SaaS and ERP.',
      ],
      image: 'home-cap-saas',
      actions: [
        { label: 'See open roles', href: '#careers-roles' },
        { label: 'Apply now', href: '#careers-apply' },
      ],
      variant: 'viewport',
      fade: 'soft',
    },
    {
      kind: 'split-intro',
      id: 'careers-principles',
      title: 'How the team actually works.',
      copy: [
        'There are no layers between the people scoping a system and the people shipping it. Everyone writes, reviews and supports what they build.',
      ],
      bullets: [
        {
          icon: 'groups',
          label: 'Small, senior-led pods where engineers talk directly to clients and own outcomes end to end.',
        },
        {
          icon: 'repeat',
          label: 'Weekly working software and clear written specs instead of performative standups.',
        },
        {
          icon: 'key',
          label: 'High trust, async-friendly hours and room to work toward long-term R&D in space systems.',
        },
      ],
    },
    {
      kind: 'features',
      id: 'careers-roles',
      title: 'Open roles.',
      copy: [
        'If you do not see an exact match, write anyway. Half of our best conversations started with a short note and a link to something someone built.',
      ],
      variant: 'cards',
      items: [
        {
          title: 'Full-Stack Systems Engineer',
          description:
            'TypeScript, Next.js, Postgres and APIs. Scope, build and ship production web platforms, internal tools and SaaS backends directly with clients.',
        },
        {
          title: 'AI & Automation Engineer',
          description:
            'Python, LLM workflows, document extraction and reliable human-in-the-loop pipelines. You care about accuracy, latency and failure modes, not prompt demos.',
        },
        {
          title: 'Product & Systems Designer',
          description:
            'Interface architecture, interaction design and front-end craft. You think in states, typography and workflows rather than static mockups.',
        },
        {
          title: 'ERP & Operations Engineer',
          description:
            'Connecting inventory, accounting, CRM and custom software so businesses stop reconciling spreadsheets by hand at the end of every month.',
        },
      ],
    },
    {
      kind: 'process',
      id: 'careers-hiring',
      intro: 'stacked',
      title: 'A short hiring process, with real work instead of trivia.',
      copy: [
        'No whiteboard brainteasers and no five-round loops. You talk directly with the people you would work with.',
      ],
      items: [
        {
          title: 'Send your work',
          description:
            'A note on what you have built, links to shipped work or code, and the kind of problems you want next.',
        },
        {
          title: '30-minute call',
          description:
            'A direct conversation with an engineer or founder about what we are building, how we work, and whether it fits.',
        },
        {
          title: 'Paid work sample',
          description:
            'A scoped, paid technical or design exercise grounded in a real VSD problem — never unpaid spec work.',
        },
        {
          title: 'Offer and start',
          description:
            'Clear terms, direct expectations and onboarding onto a live system in week one.',
        },
      ],
    },
    {
      kind: 'enquiry',
      id: 'careers-apply',
      title: 'Apply or introduce yourself.',
      copy: [
        'Share what you have built, links to your GitHub, portfolio or shipped products, and the role or problem space you care about.',
      ],
      form: {
        briefLabel: 'Links to your work and what you want to build',
        error: 'That did not send. Please try again, or email us directly.',
      },
    },
  ],
} satisfies PageContent;
