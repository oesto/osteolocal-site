import { PRICE_LABEL, TRIAL_DAYS, BRAND_NAME, typo } from './site';

export interface FaqItem {
  q: string;
  /** Réponse en texte brut : sert à l'affichage ET au JSON-LD FAQPage. */
  a: string;
  group: 'Tarif et licence' | 'Données' | 'Installation' | 'Fonctionnalités' | 'Migration';
}

const items: FaqItem[] = [
  {
    group: 'Données',
    q: 'Où sont stockées mes données ?',
    a: "Sur votre ordinateur. L'application de bureau n'envoie pas vos dossiers sur un serveur : ils ne sortent que si vous le décidez (envoi d'une facture par e-mail, par exemple).",
  },
  {
    group: 'Données',
    q: 'Que se passe-t-il si mon ordinateur tombe en panne ?',
    a: `Vous réinstallez ${BRAND_NAME} et restaurez votre dernière sauvegarde. La restauration rend vos patients, rendez-vous, séances, factures et documents. Pensez à sauvegarder sur un support externe.`,
  },
  {
    group: 'Données',
    q: 'Faut-il une connexion Internet ?',
    a: 'Non pour travailler : agenda, séance, facturation et sauvegarde fonctionnent hors ligne. Une connexion sert aux options : mises à jour, envoi d’e-mails, rendez-vous Doctolib, actualisation des bases de médicaments, recherche d’adresses et vérification de licence.',
  },
  {
    group: 'Tarif et licence',
    q: 'Y a-t-il un abonnement ?',
    a: `Non. Vous payez ${PRICE_LABEL} une fois.`,
  },
  {
    group: 'Tarif et licence',
    q: 'Que se passe-t-il à la fin de l’essai ?',
    a: `Vous avez ${TRIAL_DAYS} jours d’accès complet, puis 7 jours pour activer votre clé. Sans clé, ${BRAND_NAME} passe en lecture seule : vous consultez et exportez toujours vos données, rien n’est effacé.`,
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
  {
    group: 'Tarif et licence',
    q: 'Puis-je l’utiliser sur plusieurs ordinateurs ?',
    a: 'Chaque installation a sa propre base de données : deux ordinateurs ne partagent pas leurs données.',
  },
  {
    group: 'Installation',
    q: 'Mac ou Windows ?',
    a: 'Les deux. À la première installation, Windows ou macOS peut afficher un avertissement de sécurité, car l’installeur n’est pas signé par un éditeur certifié : la page « Essai gratuit » explique pas à pas comment poursuivre.',
  },
  {
    group: 'Données',
    q: 'Est-ce conforme au RGPD ?',
    a: `Vos données restent sur votre machine et sous votre contrôle, ce qui simplifie votre conformité. ${BRAND_NAME} garde ses mots de passe dans le trousseau de votre système, trace les suppressions et les modifications de factures, et propose le chiffrement des sauvegardes. Information générale, pas un conseil juridique.`,
  },
];

export const FAQ: FaqItem[] = items.map((i) => ({ ...i, q: typo(i.q), a: typo(i.a) }));

export const FAQ_GROUPS = [
  'Tarif et licence',
  'Données',
  'Installation',
  'Fonctionnalités',
  'Migration',
] as const;
