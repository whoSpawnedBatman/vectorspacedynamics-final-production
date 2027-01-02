import page0 from './home';
import page1 from './capabilities';
import page2 from './capabilities--ai-and-automation';
import page3 from './capabilities--custom-software';
import page4 from './capabilities--saas-products';
import page5 from './capabilities--erp-and-crm';
import page6 from './capabilities--websites-and-digital-platforms';
import page7 from './selected-work';
import page8 from './about';
import page9 from './contact';
import page10 from './partners';
import page11 from './research';
import page12 from './careers';
import page13 from './privacy-policy';
import page14 from './terms-and-conditions';
import type { PageContent } from '../../types/types';

export const pages: Record<string, PageContent> = {
  '/': page0,
  '/services': page1,
  '/services/ai-automation': page2,
  '/services/custom-software-development': page3,
  '/services/saas-development': page4,
  '/services/erp-crm': page5,
  '/services/web-development': page6,
  '/selected-work': page7,
  '/about': page8,
  '/contact': page9,
  '/partners': page10,
  '/research': page11,
  '/careers': page12,
  '/privacy-policy': page13,
  '/terms-and-conditions': page14,
};
