import assistantCover from '@/src/assets/images/work_autonomous_ai_1795256792807.jpg';
import workspaceCover from '@/src/assets/images/about_mission_lab_1795256793043.jpg';

export const selectedProjects = [
  { id: 'residences', category: 'Digital Experience', title: 'A new perspective on real estate.', image: '/assets/zuriel.webp', alt: 'Glass architecture catching the last light of dusk.', summary: 'An image-led property website for exploring residences and arranging a viewing.' },
  { id: 'assistant', image: assistantCover, alt: 'Close-up of a precision-built device with gold connections.', category: 'Intelligence', title: 'Intelligent conversations.', summary: 'A customer assistant that helps visitors find a time and arrange a viewing.' },
  { id: 'workspace', image: workspaceCover, alt: 'A shared studio overlooking the landscape at sunset.', category: 'Platforms', title: 'Business, connected.', summary: 'A shared workspace for tracking orders, revenue and upcoming deliveries.' },
] as const;

export type SelectedProject = (typeof selectedProjects)[number];
