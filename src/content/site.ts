/**
 * Constantes de contenu du site vitrine.
 * Une valeur = une ligne à changer (brief §0 : nom, prix, domaine, contact).
 */

/** [à décider] Nom de marque : la copy du brief utilise « Medisin ». */
export const BRAND_NAME = 'Medisin';

/** [à confirmer] Domaine de production : sert au canonical, au sitemap et aux balises OG. */
export const SITE_URL = 'https://medisin.fr';

/** Durée de l'essai gratuit, en jours. */
export const TRIAL_DAYS = 30;

/** Abonnement en ligne : tarifs HT (euros). Toujours afficher « HT » à côté d'un prix. */
export const PRICE_MONTHLY_HT = 29;
export const PRICE_YEARLY_HT = 290;
export const EXTRA_PRACTITIONER_MONTHLY_HT = 19;

/* ---- Copy du hero (définitive, fournie par le Product Designer) ---- */
export const HERO_TAGLINE_VARIANT_A = 'Tout votre cabinet pour 29 € HT par mois. Pas de démo, pas de surprise.';
export const HERO_TAGLINE_VARIANT_B = 'Vos dossiers patients, partout, et toujours à vous.';
/** Choisit le H1 (A/B futur). */
export const HERO_VARIANT: 'A' | 'B' = 'A';
export const HERO_TAGLINE = HERO_VARIANT === 'A' ? HERO_TAGLINE_VARIANT_A : HERO_TAGLINE_VARIANT_B;
export const HERO_SUBTITLE = 'Vos dossiers patients, partout, et toujours à vous.';
export const HERO_LEAD =
  'Agenda, dossier patient, séance et facturation réunis dans un seul logiciel en ligne. 29 € HT par mois, prix affiché, sans démo commerciale.';

/** Libellés des CTA : un seul libellé d'essai sur tout le site. */
export const CTA_TRIAL_LABEL = 'Essayer 30 jours gratuitement';
export const CTA_SECONDARY_LABEL = 'Voir le logiciel';
export const CTA_NOTE = "30 jours d'essai complet, sans carte bancaire.";

/**
 * Tant que le produit n'a pas confirmé hébergement, double authentification, app mobile, export et
 * lecture seule en cas d'impayé, ces promesses restent invisibles. Passer à true pour les afficher.
 */
export const SHOW_UNVERIFIED_CLAIMS = false;

/** Preuves vérifiées : affichées. */
export const PROOF_POINTS: string[] = [
  'Essai 30 jours sans carte',
  'Accessible depuis un navigateur, où que vous soyez',
  'Prix affiché, sans démo',
  'Support et modules inclus, sans supplément',
];
/** Preuves non vérifiées : visibles uniquement si SHOW_UNVERIFIED_CLAIMS est vrai. */
export const UNVERIFIED_PROOF_POINTS: string[] = [
  "Accès depuis l'ordinateur, la tablette et le mobile, tout inclus",
  'Données hébergées à Paris',
  'Double authentification',
  'Export toujours possible',
  "En cas d'impayé, votre compte passe en lecture seule au lieu d'être bloqué",
];
export const ALL_PROOF_POINTS: string[] = SHOW_UNVERIFIED_CLAIMS
  ? [...PROOF_POINTS, ...UNVERIFIED_PROOF_POINTS]
  : PROOF_POINTS;

export const SECURITY_TITLE_UNVERIFIED = 'Vos données sécurisées en France, jamais prises en otage.';
export const SECURITY_TITLE = SHOW_UNVERIFIED_CLAIMS ? SECURITY_TITLE_UNVERIFIED : 'Vos données restent à vous.';

/** Irritants des logiciels de cabinet, avec la réponse de Medisin. Aucune comparaison de prix générale. */
export const PAIN_POINTS: { title: string; text: string }[] = [
  {
    title: 'Un agenda seul qui oblige à payer un second logiciel',
    text: 'Medisin réunit agenda, dossier patient, séance et facturation dans un seul logiciel.',
  },
  {
    title: 'Un prix opaque qui impose une démo',
    text: 'Le prix est affiché : 29 € HT par mois, sans démo commerciale.',
  },
  {
    title: 'Des logiciels installés qui vieillissent, avec des migrations à prévoir',
    text: 'Medisin est un logiciel en ligne : rien à installer, et la version que vous ouvrez est la version à jour.',
  },
  {
    title: 'Des dossiers inaccessibles hors du cabinet',
    text: 'Medisin s’ouvre dans un navigateur : vos dossiers vous suivent, sur n’importe quel poste connecté.',
  },
  {
    title: 'Des sauvegardes à gérer soi-même, et des données qu’on craint de perdre',
    text: 'Avec un logiciel en ligne, il n’y a plus de sauvegarde à lancer sur votre poste.',
  },
  {
    title: 'Un support payant et des modules facturés en plus',
    text: 'Le support et les modules sont inclus, sans supplément.',
  },
];

/** Seule comparaison de prix autorisée : à afficher dans la section Tarif et la FAQ uniquement. */
export const DOCTOLIB_COMPARISON =
  'À titre indicatif, l’offre Doctolib est affichée entre 139 et 149 € TTC par mois pour l’agenda seul.';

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


/** Lien d'essai : aucun service d'envoi n'est branché, on passe par un e-mail honnête. */
export const TRIAL_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  `Demande d'essai gratuit de ${TRIAL_DAYS} jours`,
)}&body=${encodeURIComponent(
  `Bonjour,

Je souhaite essayer ${BRAND_NAME} pendant ${TRIAL_DAYS} jours.

Merci.`,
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

export const CTA = { href: '/essai/', label: CTA_TRIAL_LABEL };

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
