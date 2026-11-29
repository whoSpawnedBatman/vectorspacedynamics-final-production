import Image from 'next/image';
import autonomousAi from '@/src/assets/images/work_autonomous_ai_1795256792807.jpg';
import styles from './ServicesSection.module.css';

const services = [
  {
    title: 'AI Solutions',
    description: 'AI assistants, computer vision, and workflow automation.',
    artwork: 'compute',
  },
  {
    title: 'Custom Software',
    description: 'Web apps, internal tools, APIs, and dashboards built around your operations.',
    artwork: 'vector',
  },
  {
    title: 'ERP & CRM Systems',
    description: 'Connect customer records, sales, and operations in one system.',
    artwork: 'signal',
  },
  {
    title: 'Websites & SaaS',
    description: 'Design and develop responsive websites and subscription products.',
    artwork: 'horizon',
  },
  {
    title: 'Strategy & Brand',
    description: 'Consultation, positioning, and branding to clarify what you offer and who it’s for.',
    artwork: 'brand',
  },
] as const;

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className={styles.section}>
      <div className={styles.inner}>
        <h2 id="services-heading" className={styles.heading}>Services</h2>
        <ul className={styles.grid}>
          {services.map(({ title, description, artwork }) => (
            <li key={artwork} className={`${styles.card} ${styles[artwork]}`}>
              <div aria-hidden="true" className={styles.artwork}>
                {artwork === 'compute' && (
                  <Image
                    src={autonomousAi}
                    alt=""
                    fill
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1199px) 45vw, 20vw"
                    className={styles.computeImage}
                  />
                )}
              </div>
              <div className={styles.copy}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
