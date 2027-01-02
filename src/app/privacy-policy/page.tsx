import { InteriorPage, interiorMetadata } from '../../components/sections/interior-page';

export const metadata = interiorMetadata('/privacy-policy');

export default function Page() {
  return <InteriorPage path="/privacy-policy" />;
}
