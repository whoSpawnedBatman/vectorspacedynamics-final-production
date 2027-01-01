import { InteriorPage, interiorMetadata } from '../../components/sections/interior-page';

export const metadata = interiorMetadata('/careers');

export default function Page() {
  return <InteriorPage path="/careers" />;
}
