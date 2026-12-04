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

const DOCTOLIB_PRICE_QUESTION = `Comment le prix de ${BRAND_NAME} se situe-t-il par rapport à Doctolib ?`;

const items: FaqItem[] = [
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
    q: DOCTOLIB_PRICE_QUESTION,
    a: DOCTOLIB_COMPARISON,
  },
  {
    group: 'Migration',
    q: 'Comment reprendre les données de mon ancien logiciel ?',
    a: `Importez dans ${BRAND_NAME} un fichier CSV de vos patients et de vos rendez-vous, issu de votre logiciel actuel. Le format de Perfactive est reconnu directement.`,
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
];

/** Toutes les questions : page /faq/. */
export const FAQ_ALL: FaqItem[] = items.map((i) => ({ ...i, q: typo(i.q), a: typo(i.a) }));

/**
 * Questions de l'accueil : sans comparaison de prix. Les questions non vérifiées (export…) sont
 * déjà absentes de la source tant que SHOW_UNVERIFIED_CLAIMS est faux.
 */
export const FAQ_HOME: FaqItem[] = FAQ_ALL.filter((f) => f.q !== typo(DOCTOLIB_PRICE_QUESTION));

/** @deprecated Utiliser FAQ_HOME ou FAQ_ALL. */
export const FAQ = FAQ_ALL;

export const FAQ_GROUPS = ['Tarif et abonnement', 'Accès', 'Données', 'Fonctionnalités', 'Migration'] as const;
