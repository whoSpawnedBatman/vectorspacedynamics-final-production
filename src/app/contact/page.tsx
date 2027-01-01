import { InteriorPage, interiorMetadata } from '../../components/sections/interior-page';

export const metadata = interiorMetadata('/contact');

export default function Page() {
  return <InteriorPage path="/contact" />;
}
