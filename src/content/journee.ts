import type { ImageMetadata } from 'astro';
import agenda from '../assets/captures/agenda.png';
import dossier from '../assets/captures/dossier-patient.png';
import factures from '../assets/captures/factures.png';
import statistiques from '../assets/captures/statistiques.png';
import { typo } from './site';

export interface DayStep {
  id: string;
  n: string;
  verb: string;
  title: string;
  text: string;
  facts: string[];
  image: ImageMetadata;
  alt: string;
  caption: string;
}

/** Brief §6.5 : quatre étapes dans l'ordre réel d'une journée. */
export const DAY_STEPS: DayStep[] = [
  {
    id: 'planifier',
    n: '1',
    verb: 'Planifier',
    title: 'Une journée planifiée sans chevauchement.',
    text: 'Vues jour, semaine, mois et liste des 60 prochains jours. Déplacez un rendez-vous à la souris, tirez son bord pour changer sa durée ; Medisin vérifie les conflits et vos horaires, et refuse les doubles réservations sauf si vous le décidez. À la prise de rendez-vous, il vous propose les créneaux libres de la journée.',
    facts: ['Glisser-déposer pour déplacer', 'Créneaux libres proposés', 'Rendez-vous récurrents et congés'],
    image: agenda,
    alt: 'Agenda de la semaine dans Medisin : rendez-vous répartis du lundi au dimanche, journée du jeudi surlignée.',
    caption: 'L’agenda de la semaine. Données fictives.',
  },
  {
    id: 'consulter',
    n: '2',
    verb: 'Consulter',
    title: 'La séance s’écrit pendant que le patient est là.',
    text: 'Un seul formulaire structuré, qui ne perd jamais une saisie, avec minuteur de séance et schéma corporel face et dos pour noter les zones douloureuses. L’historique du patient reste à côté : traitements, allergies, antécédents, événements traumatiques et pathologies codées en CIM-10. Les médicaments viennent de la base publique BDPM, et Medisin vous signale les interactions et les allergies. En fin de séance, la facture et le patient suivant sont à un clic.',
    facts: ['Saisie sans perte', 'Médicaments BDPM et codes CIM-10, disponibles hors ligne', 'Alertes d’interactions et d’allergies'],
    image: dossier,
    alt: 'Fiche d’un patient dans Medisin : coordonnées, informations personnelles, liens entre patients et boutons Consultation, Nouveau rendez-vous, Nouvelle facture.',
    caption: 'Le dossier d’un patient. Données fictives.',
  },
  {
    id: 'facturer',
    n: '3',
    verb: 'Facturer',
    title: 'Une facture par séance, juste et en règle.',
    text: 'La facture part de la séance. Paiement en plusieurs fois ou partiel, numérotation continue, PDF, impression ou envoi par e-mail depuis votre propre adresse. Une facture émise ne se modifie plus : on la corrige par un avoir, comme le veut la règle.',
    facts: ['PDF, impression, e-mail', 'Paiements partiels ou fractionnés', 'Avoirs et numérotation sans trou'],
    image: factures,
    alt: 'Liste des factures dans Medisin, filtrable par statut : toutes, impayées, payées, annulées.',
    caption: 'Factures et paiements. Données fictives.',
  },
  {
    id: 'piloter',
    n: '4',
    verb: 'Piloter',
    title: 'Votre activité, lisible d’un coup d’œil.',
    text: 'Chiffre d’affaires du mois et tendances comparées, patients qui risquent de ne pas revenir, qui vous recommande à qui, taux de remplissage, annulations et rendez-vous non honorés. Une prévision sur trois mois tient compte des jours fériés et des vacances scolaires. Le tableau de bord s’organise comme vous le souhaitez, et chaque vue s’exporte en CSV, Excel ou PDF.',
    facts: ['Prévision à trois mois', 'Annulations et rendez-vous non honorés', 'Tableau de bord personnalisable'],
    image: statistiques,
    alt: 'Statistiques du cabinet dans Medisin : patients actifs, rendez-vous, revenus et courbe des revenus mensuels comparés à l’année précédente.',
    caption: 'Statistiques du cabinet. Données fictives.',
  },
].map((s) => ({ ...s, text: typo(s.text), title: typo(s.title), facts: s.facts.map(typo), caption: typo(s.caption) }));

export interface Capability {
  title: string;
  text: string;
}

/** Brief §6.6 : « Et tout ce qui entoure la séance ». */
export const AROUND: Capability[] = [
  {
    title: 'Vos rendez-vous Doctolib',
    text: 'Grâce à une extension Chrome, les rendez-vous de votre compte Doctolib apparaissent dans votre agenda. Les patients reconnus sont rattachés, les autres vous sont proposés pour vérification. Rien n’est jamais écrit dans Doctolib.',
  },
  {
    title: 'Votre téléphone',
    text: 'Après un appairage par QR code, l’agenda, les patients et les séances vous suivent sur téléphone, synchronisés dans les deux sens sur le Wi-Fi du cabinet, chiffrés, sans service cloud.',
  },
  {
    title: 'Documents',
    text: 'Courriers reçus, résultats, radios : rangés dans le dossier du patient, par dossiers, catégories et étiquettes, avec recherche dans le texte. Les photos prises au téléphone arrivent par QR code et vous les validez avant classement.',
  },
  {
    title: 'Courriers',
    text: 'Lettre d’adressage, attestation de présence ou courrier libre, sur votre papier à en-tête, rédigés depuis la séance, puis enregistrés, imprimés ou envoyés.',
  },
  {
    title: 'Recherche et raccourcis',
    text: 'Retrouvez un patient en quelques touches, avec ou sans accents. Palette de commandes (Ctrl+K), onglets, deux fiches côte à côte.',
  },
  {
    title: 'Rappels pour vous',
    text: 'Factures impayées, rendez-vous à venir et tâches du jour : Medisin vous les signale, pour que vous n’ayez pas à vérifier.',
  },
  {
    title: 'Factures par e-mail',
    text: 'Envoyées depuis votre propre adresse (Gmail ou votre messagerie), avec en option un lien pour laisser un avis Google.',
  },
  {
    title: 'Sauvegardes',
    text: 'Sauvegarde et restauration dans le dossier de votre choix (disque externe, clé USB, dossier réseau). Une restauration rend vos patients, rendez-vous, séances, factures et documents.',
  },
  {
    title: 'Mode anonyme',
    text: 'Masque les noms des patients à l’écran, pour une démonstration ou une formation.',
  },
  {
    title: 'Français et anglais',
    text: 'L’interface complète existe dans les deux langues, avec un correcteur orthographique français qui fonctionne hors ligne.',
  },
].map((c) => ({ ...c, text: typo(c.text) }));
