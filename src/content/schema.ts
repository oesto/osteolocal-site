import { BRAND_NAME, PRICE_MONTHLY_HT, PRICE_YEARLY_HT, SITE_URL } from './site';
import { FAQ } from './faq';

const subscription = (name: string, price: number, billingDuration: string) => ({
  '@type': 'Offer',
  name,
  price: String(price),
  priceCurrency: 'EUR',
  priceSpecification: {
    '@type': 'UnitPriceSpecification',
    price: String(price),
    priceCurrency: 'EUR',
    billingDuration,
    valueAddedTaxIncluded: false,
  },
  availability: 'https://schema.org/InStock',
});

/** JSON-LD SoftwareApplication : prix = constantes du site (pas de date de validité arbitraire). */
export const softwareApplication = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/#software`,
  name: BRAND_NAME,
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Web',
  description:
    'Logiciel de cabinet en ligne pour ostéopathes : agenda, dossier patient, séance, facturation et statistiques, accessible depuis le navigateur, sur abonnement.',
  offers: [
    subscription('Abonnement mensuel', PRICE_MONTHLY_HT, 'P1M'),
    subscription('Abonnement annuel', PRICE_YEARLY_HT, 'P1Y'),
  ],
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
