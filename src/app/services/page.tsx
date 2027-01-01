import { InteriorPage, interiorMetadata } from '../../components/sections/interior-page';

export const metadata = interiorMetadata('/services');

export default function Page() {
  return <InteriorPage path="/services" />;
}
