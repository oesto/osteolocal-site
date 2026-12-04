import { BRAND_NAME, PRICE_EUR, SITE_URL } from './site';
import { FAQ } from './faq';

/** JSON-LD SoftwareApplication : prix = constante du site (pas de date de validité arbitraire). */
export const softwareApplication = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/#software`,
  name: BRAND_NAME,
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Windows, macOS',
  description:
    'Logiciel de cabinet pour ostéopathes : agenda, dossier patient, séance, facturation et statistiques, dans une application installée sur votre ordinateur. Paiement unique, données locales.',
  offers: {
    '@type': 'Offer',
    price: String(PRICE_EUR),
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
  },
  publisher: { '@id': `${SITE_URL}/#organization` },
};

/** JSON-LD FAQPage : généré depuis la même source que l'affichage (toutes les questions). */
export const faqPage = {
  '@type': 'FAQPage',
  mainEntity: FAQ.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
};
