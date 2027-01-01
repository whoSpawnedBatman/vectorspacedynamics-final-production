import { InteriorPage, interiorMetadata } from '../../components/sections/interior-page';

export const metadata = interiorMetadata('/about');

export default function Page() {
  return <InteriorPage path="/about" />;
}
