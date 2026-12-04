import {
  TRIAL_DAYS,
  BRAND_NAME,
  PRICE_MONTHLY_HT,
  PRICE_YEARLY_HT,
  EXTRA_PRACTITIONER_MONTHLY_HT,
  DOCTOLIB_COMPARISON,
  SHOW_UNVERIFIED_CLAIMS,
  euros,
  typo,
} from './site';

export interface FaqItem {
  q: string;
  /** Réponse en texte brut : sert à l'affichage ET au JSON-LD FAQPage. */
  a: string;
  group: 'Tarif et abonnement' | 'Données' | 'Accès' | 'Fonctionnalités' | 'Migration';
}

const items: FaqItem[] = [
  {
    group: 'Données',
    q: 'Où sont stockées mes données ?',
    a: `${BRAND_NAME} est un logiciel en ligne : vos données sont hébergées de façon sécurisée, et elles restent les vôtres.`,
  },
  {
    group: 'Accès',
    q: `Comment accéder à ${BRAND_NAME} ?`,
    a: 'Depuis votre navigateur web, au cabinet comme ailleurs.',
  },
  {
    group: 'Tarif et abonnement',
    q: `Combien coûte ${BRAND_NAME} ?`,
    a: `${euros(PRICE_MONTHLY_HT)} HT par mois ou ${euros(PRICE_YEARLY_HT)} HT par an, puis ${euros(EXTRA_PRACTITIONER_MONTHLY_HT)} HT par mois pour chaque praticien supplémentaire. Le prix est affiché sans démonstration à demander, le support et les modules sont inclus, sans module caché.`,
  },
  {
    group: 'Tarif et abonnement',
    q: 'Comment fonctionne l’essai gratuit ?',
    a: `Vous essayez ${BRAND_NAME} pendant ${TRIAL_DAYS} jours avec un accès complet, sans carte bancaire. Pour continuer ensuite, vous choisissez l’abonnement mensuel ou annuel.`,
  },
  {
    group: 'Tarif et abonnement',
    q: 'Plusieurs praticiens peuvent-ils l’utiliser ?',
    a: `Oui. Chaque praticien supplémentaire coûte ${euros(EXTRA_PRACTITIONER_MONTHLY_HT)} HT par mois.`,
  },
  {
    group: 'Tarif et abonnement',
    q: `Comment le prix de ${BRAND_NAME} se situe-t-il par rapport à Doctolib ?`,
    a: DOCTOLIB_COMPARISON,
  },
  {
    group: 'Migration',
    q: 'Comment récupérer les données de mon ancien logiciel ?',
    a: `Exportez vos patients et vos rendez-vous en CSV depuis votre logiciel actuel, puis importez-les dans ${BRAND_NAME}. L’export de Perfactive est reconnu directement.`,
  },
  {
    group: 'Fonctionnalités',
    q: `${BRAND_NAME} fonctionne-t-il avec Doctolib ?`,
    a: `Oui, en lecture : avec une extension Chrome, vos rendez-vous Doctolib apparaissent dans l’agenda de ${BRAND_NAME}. ${BRAND_NAME} n’écrit rien dans Doctolib et n’est pas un partenaire de Doctolib.`,
  },
  ...(SHOW_UNVERIFIED_CLAIMS
    ? [
        {
          group: 'Données' as const,
          q: 'Puis-je exporter mes données ?',
          a: 'Oui, vous pouvez exporter vos données.',
        },
      ]
    : []),
  {
    group: 'Données',
    q: 'Et le RGPD ?',
    a: 'Vos données restent les vôtres et sont hébergées de façon sécurisée. Les suppressions et les modifications de factures sont tracées. Information générale, pas un conseil juridique.',
  },
];

export const FAQ: FaqItem[] = items.map((i) => ({ ...i, q: typo(i.q), a: typo(i.a) }));

export const FAQ_GROUPS = ['Tarif et abonnement', 'Accès', 'Données', 'Fonctionnalités', 'Migration'] as const;
