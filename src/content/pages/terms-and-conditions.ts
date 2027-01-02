import type { PageContent } from '../../types/types';

export default {
  meta: {
    title: 'Terms and Conditions (Draft) | Vector Space Dynamics',
    description: 'Draft Terms and Conditions for vectorspacedynamics.com, operated by Vector Space Dynamics in Bengaluru, Karnataka, India.',
  },
  blocks: [
    {
      kind: 'heading',
      id: 'terms-heading',
      title: 'Terms and Conditions',
      copy: [
        'DRAFT — Subject to legal review prior to publication. Effective date to be confirmed upon publication.',
        'These Terms and Conditions govern your use of vectorspacedynamics.com, operated under the name Vector Space Dynamics (“VSD”, “we”, “us”, or “our”), based in Bengaluru, Karnataka, India.',
      ],
    },
    {
      kind: 'features',
      id: 'terms-sections',
      title: 'Website terms of use',
      copy: [
        'Please review these terms before using this website or submitting an enquiry. Client project engagements are governed exclusively by separately signed written agreements.',
      ],
      variant: 'ruled',
      items: [
        {
          title: '1. Acceptance of these terms',
          description: 'By accessing or browsing vectorspacedynamics.com, you agree to use the website lawfully and in accordance with these Terms and Conditions. If you do not agree with these terms, please discontinue use of the website.',
        },
        {
          title: '2. Purpose of this website',
          description: 'All service descriptions, examples, research notes, and role descriptions on this website are provided for general information and preliminary business discussions only.',
        },
        {
          title: '3. Enquiries and introductions',
          description: 'Submitting a project enquiry or careers introduction form does not create a client, advisory, employment, or partnership relationship, does not guarantee project acceptance or a fixed response time, and does not obligate VSD to provide services.',
        },
        {
          title: '4. Client engagements',
          description: 'Software development, AI and automation, SaaS, ERP/CRM, web platform, and consulting engagements — including scope, deliverables, pricing, timelines, payment terms, intellectual property ownership, warranties, support, and termination — are governed solely by separately signed written agreements such as a Master Services Agreement or Statement of Work. If a signed client agreement conflicts with these website terms, the signed agreement governs.',
        },
        {
          title: '5. Acceptable use',
          description: 'You must not use this website for unlawful purposes, attempt unauthorised access to our systems or endpoints, interfere with security controls or site availability, submit spam or malicious content, or copy and redistribute site materials in breach of applicable law.',
        },
        {
          title: '6. Intellectual property',
          description: 'Original text, layouts, design elements, graphics, and code published on this website belong to Vector Space Dynamics (VSD) or its licensors. You may view, link to, and make permitted non-commercial copies for legitimate evaluation of our services. Third-party partner logos, product names, and trademarks remain the property of their respective owners and do not imply endorsement unless expressly stated.',
        },
        {
          title: '7. Confidentiality',
          description: 'Please do not submit passwords, API keys, regulated personal data, trade secrets, or highly confidential materials through public website enquiry forms. Sending information through a form does not establish a confidential relationship unless separately agreed in writing under a Non-Disclosure Agreement (NDA). Applicable legal duties regarding personal data remain unaffected.',
        },
        {
          title: '8. Third-party links',
          description: 'This website may reference or link to third-party websites, tools, or platforms. We do not control those external sites and are not responsible for their availability, security, policies, or content.',
        },
        {
          title: '9. Accuracy and availability',
          description: 'We aim to keep website information accurate and the site accessible, but we may update, modify, pause, or place the website under maintenance at any time without prior notice. Content is provided on an “as is” basis for general informational use without guarantees of completeness, uninterrupted availability, or fitness for a particular commercial purpose.',
        },
        {
          title: '10. Limitation of liability',
          description: 'To the fullest extent permitted by applicable law, VSD will not be liable for indirect or consequential loss arising solely from your informational use of this website, reliance on general descriptions, or temporary unavailability. Nothing in these terms excludes or limits any liability that cannot lawfully be excluded or limited, including mandatory statutory rights or consumer protections.',
        },
        {
          title: '11. Privacy',
          description: 'Your use of this website and submission of enquiries are also covered by our Privacy Policy at /privacy-policy.',
        },
        {
          title: '12. Governing law and jurisdiction',
          description: 'These Terms and Conditions are governed by the laws of India, including the Indian Contract Act, 1872 where applicable. Subject to applicable law, disputes arising solely out of these website terms are subject to the courts of competent jurisdiction in Bengaluru, Karnataka, India, without affecting any mandatory legal rights or remedies available under law.',
        },
        {
          title: '13. Changes to these terms',
          description: 'We may update these Terms and Conditions from time to time by publishing the revised version on this page with an updated effective date. Continued use of the website after updates are published indicates acceptance of the revised terms.',
        },
        {
          title: '14. Contact',
          description: 'Vector Space Dynamics (VSD) · Bengaluru, Karnataka, India · Email: hello@vectorspacedynamics.com · Website: https://vectorspacedynamics.com.',
        },
      ],
    },
  ],
} satisfies PageContent;
