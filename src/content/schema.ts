import {
  BRAND_NAME,
  EXTRA_PRACTITIONER_MONTHLY_HT,
  PRICE_MONTHLY_HT,
  PRICE_YEARLY_HT,
  SITE_URL,
  TRIAL_DAYS,
} from './site';
import { FAQ_ALL, FAQ_HOME, type FaqItem } from './faq';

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
    subscription('Praticien supplémentaire, par mois', EXTRA_PRACTITIONER_MONTHLY_HT, 'P1M'),
    {
      '@type': 'Offer',
      name: `Essai gratuit de ${TRIAL_DAYS} jours`,
      price: '0',
      priceCurrency: 'EUR',
      eligibleDuration: { '@type': 'QuantitativeValue', value: TRIAL_DAYS, unitCode: 'DAY' },
    },
  ],
  publisher: { '@id': `${SITE_URL}/#organization` },
};

const faqSchema = (items: FaqItem[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

/** JSON-LD FAQPage de /faq/ : même source que l'affichage. */
export const faqPage = faqSchema(FAQ_ALL);

/** JSON-LD de la landing, à passer tel quel : <Layout schema={landingJsonLd()}>. */
export function landingJsonLd(): Record<string, unknown>[] {
  return [softwareApplication, faqSchema(FAQ_HOME)];
}
