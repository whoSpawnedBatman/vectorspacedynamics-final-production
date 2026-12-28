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
import type { PageContent } from '../../types/types';

export const pages: Record<string, PageContent> = {
  '/': page0,
  '/capabilities': page1,
  '/capabilities/ai-and-automation': page2,
  '/capabilities/custom-software': page3,
  '/capabilities/saas-products': page4,
  '/capabilities/erp-and-crm': page5,
  '/capabilities/websites-and-digital-platforms': page6,
  '/selected-work': page7,
  '/about': page8,
  '/contact': page9,
  '/partners': page10,
  '/research': page11,
  '/careers': page12,
};
