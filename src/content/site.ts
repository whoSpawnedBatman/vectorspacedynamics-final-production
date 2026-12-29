export const topNavigation = [
  {
    "label": "Research",
    "href": "/research"
  },
  {
    "label": "Partners",
    "href": "/partners"
  },
  {
    "label": "About",
    "href": "/about"
  },
  {
    "label": "Contact",
    "href": "/contact"
  }
] as const;

export const capabilityLinks = [
  ['AI and Automation', '/capabilities/ai-and-automation', 'Intelligent workflows and automation'],
  ['Custom Software', '/capabilities/custom-software', 'Internal tools built around your operations'],
  ['SaaS Products', '/capabilities/saas-products', 'From product idea to launched product'],
  ['ERP and CRM', '/capabilities/erp-and-crm', 'Systems that fit how you work'],
  ['Websites and Digital Platforms', '/capabilities/websites-and-digital-platforms', 'Sites, portals and platforms'],
] as const;

export const footerGroups = [
  { title: 'Capabilities', links: [
    ['AI and automation', capabilityLinks[0][1]], ['Custom software', capabilityLinks[1][1]],
    ['SaaS products', capabilityLinks[2][1]], ['ERP and CRM', capabilityLinks[3][1]],
    ['Websites and platforms', capabilityLinks[4][1]],
  ] },
  { title: 'Company', links: [['Selected work', '/selected-work'], ['Partners', '/partners'], ['Careers', '/careers'], ['About', '/about'], ['Contact', '/contact']] },
  { title: 'Legal', links: [['Privacy policy', '#'], ['Terms of service', '#']] },
] as const;

export const brand = { homeLabel: 'Home', navbarLabel: 'Main navigation', footerLabel: 'Footer navigation', capabilitiesLabel: 'Capabilities', openMenuLabel: 'Open navigation menu', closeMenuLabel: 'Close navigation menu', logoFile: '6a867bf8f2c6aa13446fad58_company-logo.svg', copyright: 'Vector Space Dynamics. All rights reserved.', signupCopy: 'A short conversation, then a written view on your project.' } as const;

export const socialMarks = [{ label: 'LinkedIn', src: '/icons/social-linkedin.svg' }, { label: 'X', src: '/icons/social-x.svg' }, { label: 'GitHub', src: '/icons/social-github.svg' }] as const;

export const partnerMarks = [
  { "name": "Apna Meetup", "filename": "apna-meetup.webp", "width": 130, "height": 120 },
  { "name": "Appna Sa", "filename": "appna-sa.webp", "width": 270, "height": 120 },
  { "name": "Asymmetri", "filename": "asymmetri.webp", "width": 120, "height": 120 },
  { "name": "BlueLearn", "filename": "blue-learn.webp", "width": 360, "height": 57 },
  { "name": "BMS College", "filename": "bms-college.webp", "width": 119, "height": 120 },
  { "name": "Code Parrot AI", "filename": "code-parrot-ai.webp", "width": 120, "height": 120 },
  { "name": "CodeChef", "filename": "codechef.webp", "width": 360, "height": 118 },
  { "name": "Coding Ninjas", "filename": "coding-ninjas.webp", "width": 360, "height": 63 },
  { "name": "Give My Certificate", "filename": "give-my-certificate.webp", "width": 360, "height": 41 },
  { "name": "Google WTM", "filename": "google-wtm.webp", "width": 143, "height": 120 },
  { "name": "Hack2skill", "filename": "hack2skill.webp", "width": 318, "height": 120 },
  { "name": "HerAura Hackathon", "filename": "heraura-hackathon.webp", "width": 182, "height": 120 },
  { "name": "Jalebi Media House", "filename": "jalebi-media-house.webp", "width": 268, "height": 120 },
  { "name": "Jalebi Studios", "filename": "jalebi-studios.webp", "width": 114, "height": 120 },
  { "name": "JalMahal Resort & Spa", "filename": "jalmahal-resort.webp", "width": 212, "height": 120 },
  { "name": "JoshBella", "filename": "joshbella.webp", "width": 182, "height": 120 },
  { "name": "Krayons", "filename": "krayons.webp", "width": 112, "height": 120 },
  { "name": "Mindzurge", "filename": "mindzurge.webp", "width": 360, "height": 115 },
  { "name": "Where You Elevate", "filename": "where-you-elevate.webp", "width": 120, "height": 120 }
] as const;

export const assetCdn = 'https://cdn.prod.website-files.com/624380709031623bfe4aee60/';
