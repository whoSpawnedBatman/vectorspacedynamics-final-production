import { InteriorPage, interiorMetadata } from '../../components/sections/interior-page';

export const metadata = interiorMetadata('/partners');

export default function Page() {
  return <InteriorPage path="/partners" />;
}
