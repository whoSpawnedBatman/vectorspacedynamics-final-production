import { PageView } from '../components/sections/page-view';
import home from '../content/pages/home';
import { pageMetadata } from '../content/metadata';

export const metadata = pageMetadata(home.meta);

export default function HomePage() {
  return <PageView page={home} />;
}
