import { InteriorPage, interiorMetadata } from '../../components/sections/interior-page';

export const metadata = interiorMetadata('/terms-and-conditions');

export default function Page() {
  return <InteriorPage path="/terms-and-conditions" />;
}
