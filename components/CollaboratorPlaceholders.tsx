import Image from 'next/image';
import zuriel from '@/src/assets/collaborator-placeholders/zuriel-groups.webp';
import jalebi from '@/src/assets/collaborator-placeholders/jalebi-studios.webp';
import comfinity from '@/src/assets/collaborator-placeholders/comfinity.webp';
import timbuckdo from '@/src/assets/collaborator-placeholders/timbuckdo-innovations.webp';
import iceas from '@/src/assets/collaborator-placeholders/iceas.webp';

const logos = [
  { name: 'Zuriel Groups', image: zuriel },
  { name: 'Jalebi Studios', image: jalebi },
  { name: 'Comfinity', image: comfinity },
  { name: 'Timbuckdo Innovations', image: timbuckdo },
  { name: 'ICEAS', image: iceas },
];

export default function CollaboratorPlaceholders() {
  return (
    <ul aria-label="Placeholder collaborator logos">
      {logos.map(({ name, image }) => (
        <li key={name}>
          <Image src={image} alt={name} unoptimized />
        </li>
      ))}
    </ul>
  );
}
