/**
 * Constantes de contenu du site vitrine.
 * Une valeur = une ligne à changer (brief §0 : nom, prix, domaine, contact).
 */

/** [à décider] Nom de marque : la copy du brief utilise « Medisin ». */
export const BRAND_NAME = 'Medisin';

/** [à confirmer] Domaine de production : sert au canonical, au sitemap et aux balises OG. */
export const SITE_URL = 'https://medisin.fr';

/** [à confirmer] Prix de la licence, en euros, paiement unique. */
export const PRICE_EUR = 499;

/** Durée de l'essai complet, en jours (spec de licence du produit). */
export const TRIAL_DAYS = 30;

/** [à fournir] Adresse de contact : reprise de l'ancien site, à confirmer. */
export const CONTACT_EMAIL = 'bonjour@medisin.fr';

/** Espace fine insécable (U+202F) et espace insécable (U+00A0). */
export const NNBSP = ' ';

/**
 * Typographie française (espaces fines avant ; ? ! :, chiffres collés à € / %)
 * et substitution de la marque : « Medisin » dans la copy source devient BRAND_NAME.
 */
export function typo(text: string): string {
  return text
    .replaceAll('Medisin', BRAND_NAME)
    .replace(/\s+([:;?!])/g, `${NNBSP}$1`)
    .replace(/«\s+/g, `«${NNBSP}`)
    .replace(/\s+»/g, `${NNBSP}»`)
    .replace(/(\d)\s+(€|%)/g, `$1${NNBSP}$2`);
}

/** Montant en euros, format français (« 1 234 € »). */
export function euros(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  })
    .format(value)
    // Espace fine avant € : l'insécable ordinaire serait pleine chasse dans une police à chasse fixe.
    .replace(/ /g, NNBSP);
}

export const PRICE_LABEL = euros(PRICE_EUR);

/** Lien d'essai : aucun service d'envoi n'est branché, on passe par un e-mail honnête. */
export const TRIAL_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  `Demande d'essai gratuit de ${TRIAL_DAYS} jours`,
)}&body=${encodeURIComponent(
  `Bonjour,\n\nJe souhaite recevoir le lien de téléchargement de ${BRAND_NAME} pour l'essai gratuit de ${TRIAL_DAYS} jours.\n\nSystème : Windows / macOS (barrez la mention inutile)\n\nMerci.`,
)}`;

export interface NavLink {
  href: string;
  label: string;
}

/** Navigation globale (brief §5.2). */
export const NAV: NavLink[] = [
  { href: '/fonctionnalites/', label: 'Fonctionnalités' },
  { href: '/tarif/', label: 'Tarif' },
  { href: '/vos-donnees/', label: 'Vos données' },
  { href: '/faq/', label: 'FAQ' },
];

export const CTA = { href: '/essai/', label: 'Essai gratuit' };

/** Pied de page (brief §6.13). Aucun lien vers une page qui n'existe pas. */
export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: 'Produit',
    links: [
      { href: '/fonctionnalites/', label: 'Fonctionnalités' },
      { href: '/tarif/', label: 'Tarif' },
      { href: '/essai/', label: 'Essai gratuit' },
    ],
  },
  {
    title: 'Ressources',
    links: [
      { href: '/faq/', label: 'FAQ' },
      { href: '/changer-de-logiciel/', label: 'Changer de logiciel' },
      { href: '/vos-donnees/', label: 'Vos données' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { href: '/a-propos/', label: 'À propos' },
      { href: '/contact/', label: 'Contact' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { href: '/mentions-legales/', label: 'Mentions légales' },
      { href: '/cgv/', label: 'CGV' },
      { href: '/confidentialite/', label: 'Confidentialité' },
    ],
  },
];

/**
 * Routes du site : source unique pour le sitemap.
 * `indexed: false` = page présente mais exclue du sitemap et marquée noindex
 * (contenu juridique à fournir avant mise en ligne).
 */
export const ROUTES: { path: string; indexed: boolean }[] = [
  { path: '/', indexed: true },
  { path: '/fonctionnalites/', indexed: true },
  { path: '/tarif/', indexed: true },
  { path: '/vos-donnees/', indexed: true },
  { path: '/changer-de-logiciel/', indexed: true },
  { path: '/essai/', indexed: true },
  { path: '/faq/', indexed: true },
  { path: '/a-propos/', indexed: true },
  { path: '/contact/', indexed: true },
  { path: '/logiciel-osteopathe-sans-abonnement/', indexed: true },
  { path: '/logiciel-osteopathe-paiement-unique/', indexed: true },
  { path: '/mentions-legales/', indexed: false },
  { path: '/cgv/', indexed: false },
  { path: '/confidentialite/', indexed: false },
];
