import { InteriorPage, interiorMetadata } from '../../components/sections/interior-page';

export const metadata = interiorMetadata('/selected-work');

export default function Page() {
  return <InteriorPage path="/selected-work" />;
}
