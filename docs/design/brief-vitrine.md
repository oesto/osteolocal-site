# Brief design — refonte du site vitrine et de la landing page

Projet : `osteolocal-site` (Astro) · Destinataire : Commando Vitrine · Dev · Date : 4 décembre 2026
Statut : livrable de conception. Aucun code applicatif n'a été modifié pour le produire.

### Historique des révisions

| Version | Date | Positionnement | Changements |
|---|---|---|---|
| v1 | 4 décembre 2026 | Application de bureau installée, payée une fois | Brief initial : DA, structure, copy (commits `42def06` → `4867909`). |
| v2 | 4 décembre 2026 | **Logiciel en ligne (SaaS) sur abonnement : 29 € HT par mois, essai de 30 jours sans carte bancaire** | Correction de positionnement du fondateur. Suppression de tout le discours « payé une fois », licence, installeurs, hors ligne et « données chez vous ». Suppression du « Calcul » remplacé par la **visite guidée** (§5.1, §6.4). Ajout des points de douleur concurrents (§0.4) et des règles de copy (§0.5). Section « Vos données » réorientée sécurité et hébergement, sans promesse non prouvée. Hero définitif, FAQ, pages, métadonnées, pied de page et checklist réécrits. |

Conventions de ce document :
- **[à fournir]** : contenu ou preuve qui n'existe pas encore (photo, chiffre, témoignage). Ne rien inventer à la place.
- **[à confirmer]** : affirmation plausible mais non prouvée par le dépôt produit ; le fondateur valide avant mise en ligne.
- **[à décider]** : choix qui revient au fondateur ; le brief donne une recommandation.
- **[à vérifier dans le produit]** : affirmation prévue dans le copy (hébergement à Paris, double authentification, usage mobile, export) qui doit être constatée dans la version en ligne avant publication, **même quand une preuve a été trouvée dans le code** ; la source trouvée est indiquée à côté.
- Les sources « produit » citées sont dans le monorepo `oesto/osteo-electron` (lecture seule) : `intent/intent.md` et `intent/specs/*.md` (source de vérité du comportement), `src/api/capabilities.tsx` (fonctions activées sur la version en ligne), `infra/app/*.tf` et `deploy/README.md` (hébergement), `src/renderer/index.css` (tokens de l'app). Les identifiants du type `WEB-073`, `ACC-043`, `API-148` renvoient aux exigences numérotées des specs.

---

## Table des matières

0. [Décisions préalables, points de douleur et règles de copy](#0-décisions-préalables-points-de-douleur-et-règles-de-copy)
1. [État actuel du site](#1-état-actuel-du-site)
2. [Skills et outils de design retenus](#2-skills-et-outils-de-design-retenus)
3. [Veille design existante](#3-veille-design-existante)
4. [Direction artistique](#4-direction-artistique)
5. [Structure : landing et pages du site](#5-structure--landing-et-pages-du-site)
6. [Copy principal en français](#6-copy-principal-en-français)
7. [Annexes : checklist développeur, budgets, sources](#7-annexes)

---

## 0. Décisions préalables, points de douleur et règles de copy

L'offre et le prix sont tranchés. Le nom reste ouvert. Le développeur isole ces valeurs dans des constantes de contenu (`BRAND_NAME`, `PRICE_MONTHLY_HT`, `TRIAL_DAYS`) pour pouvoir les changer en une ligne.

### 0.1 Nom de la marque [à décider / à confirmer]

| Où | Nom affiché |
|---|---|
| Site actuel (`index.astro`, titre, logo, e-mail `bonjour@medisin.fr`) | **Medisin** |
| Version en ligne : écran de connexion web, logo de l'app (`BrandMark`), expéditeur des e-mails `no-reply@medisin.fr` (`infra/app/variables.tf`, `ses_from`) | **Medisin** |
| Specs et documents internes (`intent.md`, specs web), cookie de session `osteo_sid`, adresse de l'environnement de démonstration `osteo-demo` | **Osteo Local** / « osteo » |
| Ancienne version du site (commit `17422c9`) | OsteoLocal |

**Recommandation :** Medisin partout où le praticien le voit (site, écran de connexion, e-mails, PDF de factures et de courriers), la direction étant déjà prise côté logo et e-mails. Toute la copy de ce brief utilise **Medisin** ; la valeur est centralisée dans `BRAND_NAME`.

### 0.2 Offre vendue par le site : tranchée

**Le site vend un seul produit : le logiciel Medisin en ligne**, utilisé dans le navigateur, sur abonnement. Il ne parle ni d'application à installer, ni de licence, ni de fonctionnement hors ligne.

Ce que dit le dépôt produit sur la version en ligne :
- Elle sert tout un cabinet depuis le navigateur, en HTTPS, sans installation ni base locale (`intent.md` G-15, `web-platform.md` WEB-001).
- Plusieurs comptes par cabinet, avec les rôles praticien, remplaçant, secrétaire, comptable et administrateur ; double authentification obligatoire pour chaque compte (`intent.md` G-16, `accounts-permissions.md` ACC-043).
- **Fonctions de l'application de bureau désactivées en ligne** (`src/api/capabilities.tsx`, `WEB_CAPABILITIES`) : synchronisation de l'agenda Doctolib, application téléphone et synchronisation, envoi de photos du téléphone par QR code, sauvegardes locales, configuration Gmail/SMTP, licence et mises à jour, mise à jour des bases de référence depuis le poste. Le site ne les vend donc pas (voir §6.16).
- Autres écarts en ligne : aucun rappel automatique des factures impayées et aucun rappel qui « sonne » pour les tâches (`comms-notifications.md` COM-001, COM-126) ; pas de bouton d'export sur l'écran Statistiques en v1 (`statistics-dashboard.md` STA-170) ; carte des distances patients masquée (WEB-138) ; e-mails envoyés par la plateforme avec l'adresse du cabinet en « répondre à » (WEB-093).

**Prérequis de mise en ligne à lever par le fondateur** (le site ne doit pas promettre ce qui n'existe pas encore) :
- **Environnement de production public** [à fournir]. L'environnement déployé aujourd'hui est une **démonstration privée** : « Démo uniquement : pas de données de santé réelles, pas de HDS (phase 2 séparée) », accès privé par Tailscale, aucune URL publique (`deploy/README.md`, l. 3).
- **HDS : non revendiqué.** `intent.md` (G-15) vise une infrastructure certifiée HDS, mais `deploy/README.md` dit explicitement « pas de HDS ». Aucune mention HDS, « certifié », « agréé » ou « conforme » sur le site tant qu'un certificat ou une attestation n'est pas fourni [à confirmer].
- **Inscription à l'essai** : l'inscription en libre-service et la facturation de l'abonnement sont **hors du périmètre** du code actuel (`web-platform.md` §2 « Self-service signup, subscriptions and billing of the service itself » ; `accounts-permissions.md` §2). Un cabinet est créé par l'éditeur en ligne de commande (WEB-164, WEB-166), qui envoie un lien d'activation. Voir §5.2 (`/essai`) [à décider : ouverture manuelle au lancement ou inscription en ligne à développer].
- **Envoi d'e-mails** : le service d'e-mail est encore en mode « sandbox » (`deploy/README.md`, « Limites connues ») ; à passer en production avant tout essai réel.

### 0.3 Prix et conditions : tranchés, détails à confirmer

- **Prix : 29 € HT par mois.** Essai gratuit de **30 jours**, **sans carte bancaire**.
- **[à confirmer]** avant publication :
  - unité de facturation : par cabinet, par praticien ou par compte utilisateur, et nombre de comptes inclus ;
  - équivalent TTC (taux de TVA applicable) ;
  - engagement, durée minimale, préavis et modalités de résiliation ;
  - rythme de facturation (mensuel, annuel) et moyen de paiement ;
  - ce qui se passe à la fin de l'essai sans abonnement, et après une résiliation. Le code prévoit un état « cabinet suspendu » qui refuse toute modification mais garde la lecture (`comms-notifications.md` COM-133, `statistics-dashboard.md` STA-154) ; rien ne prouve que la fin d'essai ou la résiliation déclenche cet état, ni pendant combien de temps les données restent consultables ;
  - support inclus et délai de réponse ;
  - absence de module payant (en ligne, aucun système de modules n'est actif : `license: false` dans `WEB_CAPABILITIES`).

Voir §6.8 pour la carte tarif et §6.16 pour les affirmations à retirer.

### 0.4 Points de douleur concurrents (base du copy)

Points **fournis par le Product Designer**. Ils fondent le copy du hero, de la visite guidée, du tarif, de la section sécurité et de la FAQ. **Les chiffres Doctolib sont à dater et à sourcer** (page tarif publique, date de relevé) avant publication [à fournir].

| # | Point de douleur | Réponse de Medisin (preuve ou statut) | Utilisé dans |
|---|---|---|---|
| PD-1 | Doctolib coûte 139 à 149 € TTC par mois avec engagement. [à dater/sourcer] | 29 € HT par mois. Engagement [à confirmer, §0.3]. Comparaison toujours sur la même base (HT avec HT, ou TTC avec TTC). | §6.8, §6.11 (Q2, Q3), §6.15 |
| PD-2 | Doctolib n'est qu'un agenda : il faut payer un second logiciel. | Agenda, dossier patient, séance, facturation, statistiques, documents et courriers dans un seul logiciel (`web-api.md` §4). **Limite à dire franchement** : Medisin ne propose pas de prise de rendez-vous en ligne pour les patients (`intent.md`, non-goals : pas de portail patient) et ne se synchronise pas avec Doctolib en ligne. Ne jamais écrire que Medisin « remplace Doctolib ». | §6.3, §6.4, §6.5, §6.11 (Q10) |
| PD-3 | Le prix est opaque : il passe par une démo et s'affiche en HT. | Prix public sur le site, toujours suivi de « HT » et de son équivalent TTC dès qu'il est confirmé ; essai ouvert sans rendez-vous commercial. L'ouverture du cabinet d'essai ne doit pas exiger d'appel [à confirmer, §0.2]. | §4.1, §6.1, §6.3, §6.8, §6.12 |
| PD-4 | Les logiciels desktop deviennent obsolètes et la migration est payante. | Rien à installer ni à mettre à jour sur le poste ; import CSV des patients et des rendez-vous, export Perfactive, fichier JSON (`import-export.md`). Migration assistée gratuite [à confirmer] : ne pas la promettre avant. | §6.8, §6.9, §6.11 (Q8), page `/nouveautes` |
| PD-5 | Les dossiers ne sont pas accessibles hors du cabinet. | Accès par navigateur en HTTPS (WEB-001). Usage sur téléphone et tablette [à vérifier dans le produit ; source trouvée : `apps/web/index.html` déclare un viewport mobile, aucun test mobile trouvé]. | §6.3 (H1), §6.4, §6.11 (Q11) |
| PD-6 | Des sauvegardes ratées font perdre des données. | Plus de sauvegarde à faire soi-même. Instantané quotidien du volume de données, 7 conservés (`infra/app/storage.tf`, `variables.tf`) [à confirmer pour la production, l'infra actuelle étant la démo] ; export du cabinet [à vérifier dans le produit]. **Ne jamais promettre « zéro perte ».** | §6.7, §6.11 (Q6, Q7), §6.15 |
| PD-7 | Le support est payant et les modules s'ajoutent à la facture. | Un seul prix, sans module (aucun système de modules actif en ligne) ; support inclus [à confirmer]. | §6.8, §6.11 (Q13) |

### 0.5 Règles de copy (s'appliquent à tout le site)

1. **Toujours « HT » avec le prix** : « 29 € HT par mois », jamais « 29 € » seul, ni dans un titre, ni dans un bouton, ni dans le JSON-LD (`valueAddedTaxIncluded: false`). Espace fine insécable entre le nombre et « € ».
2. **Ne jamais dire « moins cher » en général.** Les concurrents directs sont bon marché (Ostéo2ls à 29 € TTC, Osteop de 0 à 18 €, chiffres du Product Designer [à dater/sourcer]). La comparaison de prix se fait **uniquement avec Doctolib**, sur la même base (HT/HT ou TTC/TTC), avec une source datée, et sans laisser entendre que Medisin remplace la prise de rendez-vous en ligne (PD-2).
3. **Hébergement à Paris, double authentification, usage mobile et export** sont prévus dans le copy mais marqués **[à vérifier dans le produit]** jusqu'à constat dans la version en ligne, même quand une source existe ; la source trouvée est notée à côté.
4. **Aucune certification sans preuve** : pas de « HDS », « certifié », « agréé », « conforme RGPD », « sécurité bancaire » (§0.2, §6.16).
5. **Pas de vocabulaire de l'application de bureau** : ni « installer », « télécharger », « licence », « clé », « hors ligne », « sur votre ordinateur », « vos données restent chez vous », « payé une fois ».
6. Le ton du §4.1 s'applique : vouvoiement, phrases courtes, aucun point d'exclamation, aucun superlatif invérifiable.

---
## 1. État actuel du site

### 1.1 Stack et versions

| Élément | État |
|---|---|
| Framework | Astro **7.0.3** (`package.json`), template « minimal », Node ≥ 22.12 |
| Config | `astro.config.mjs` vide (`defineConfig({})`) : pas de `site`, pas d'intégrations, pas de sitemap |
| TypeScript | `astro/tsconfigs/strict` |
| Dépendances | `astro` uniquement. Pas de Tailwind, pas de framework UI, pas de librairie d'animation |
| Fichiers source | **un seul** : `src/pages/index.astro` (592 lignes, HTML + `<style>` global minimal + `<script>` inline) |
| Composants | aucun (`src/components/` n'existe plus) |
| Layout | aucun (`<html>` écrit dans la page) |
| README | celui du starter Astro, non adapté |
| Historique | 3 commits. `17422c9` contenait une version précédente structurée (composants, layouts, i18n FR/EN, pages légales, Tailwind v4, Lora + Inter auto-hébergées) ; `ba4b2ab` l'a remplacée par la page actuelle (« design-faithful Medisin landing page ») |

### 1.2 Pages et routes

| Route | Statut |
|---|---|
| `/` | seule page. Ancres `#fonctionnalites`, `#tarif`, `#faq`, `#essai` |
| Mentions légales, CGV, Confidentialité | liens `href="#"` dans le pied de page : **pages absentes** (elles existaient dans `17422c9`) |
| « Comparatifs » (3 liens) | `href="#"` : pages absentes |
| LinkedIn, X, YouTube | `href="#"` |
| 404 | page Astro par défaut |

### 1.3 Contenu de la page actuelle (ordre)

Bandeau d'annonce → en-tête collant → hero centré + capture « Dashboard » → « Le piège de l'abonnement » (≈ 3 000 € vs 499 €) → 3 blocs fonctionnalités (Agenda, Dossiers patients, Facturation) → bande sombre Statistiques → grille de 12 vignettes « Et bien plus encore » → tableau comparatif à 3 lignes → Tarif (carte + simulateur d'économies) → Support / Migration → « Pourquoi ce logiciel ? » (texte du fondateur) → FAQ (9 questions) → CTA final avec formulaire e-mail → pied de page.

### 1.4 Styles, tokens, polices, assets

- **Styles** : 100 % `style="…"` en ligne, valeurs hexadécimales en dur (une trentaine de teintes différentes : `#0f3d34`, `#0c352d`, `#10463a`, `#17171c`, `#1c1c1f`, `#f2efe8`, `#fbf9f5`, `#faf8f3`, `#fcfbf8`…). Aucun token, aucune variable CSS, aucune classe réutilisable. Le même bloc (puce cochée SVG, cadre de capture, carte) est copié jusqu'à 20 fois.
- **Polices** : Space Grotesk 400–700, Inter 400–600, JetBrains Mono 400–500, chargées par `<link>` Google Fonts (bloquant le rendu, requête tierce vers Google : point RGPD sensible pour une cible santé).
- **Écart avec l'app** : l'application utilise Space Grotesk + Inter + **Space Mono**, accent evergreen **`#003c33`**, encre `#17171c`, sable `#eeece7` (`src/renderer/index.css`). Le site utilise JetBrains Mono et un vert proche mais différent (`#0f3d34` / `#0c352d`). La continuité site → produit est donc presque là, mais pas exacte.
- **Assets** : 5 PNG dans `public/uploads/` (1362–1519 px de large, 119–175 Ko chacun), dont deux nommés `pasted-1782421992476-0.png` / `pasted-1782422080275-0.png`. Servis depuis `public/` sans `astro:assets` : ni AVIF/WebP, ni `srcset`, ni `width`/`height`. Favicon : **le logo Astro par défaut** (`favicon.svg`), alors que le site dessine son propre logo (croissant de lune) dans l'en-tête.

### 1.5 SEO et métadonnées

- Présents : `<title>`, `meta description`, `lang="fr"`, JSON-LD `SoftwareApplication` + `FAQPage`.
- Absents : `canonical`, Open Graph, Twitter Card, image de partage, `site` dans la config, `sitemap.xml`, `robots.txt`, données `Organization`.
- Le JSON-LD `FAQPage` ne contient que **2 des 9 questions** affichées. `priceValidUntil` est fixé à 2027-12-31 sans raison.
- `SoftwareApplication` avec `operatingSystem: "Windows, macOS"` décrit l'application de bureau. Avec l'offre en ligne, ces données deviennent `WebApplication` avec un prix mensuel hors taxes (§6.1).

### 1.6 Performance (lecture du code, pas de mesure)

- Polices Google en `<link>` bloquant + 3 familles / 10 graisses.
- Image du hero (LCP) en PNG 175 Ko, sans dimensions ⇒ décalage de mise en page (CLS) à chaque chargement.
- Script de révélation au scroll : met `opacity:0` en JS sur les éléments `[data-reveal]` ⇒ contenu invisible si le JS tarde, flash au chargement, et **aucun respect de `prefers-reduced-motion`**.
- Le JS reste petit (< 3 Ko) : bon point à conserver.

### 1.7 Points faibles visuels

1. **Grammaire générique de page générée** : sur-titre en capitales espacées et monospace au-dessus de *chaque* titre (14 occurrences), chaînes « A · B · C », flèches « → » ajoutées aux liens, vignettes à icône toutes identiques, coche verte devant chaque puce. Rien ne hiérarchise : tout est marqué, donc rien ne ressort.
2. **Fausse barre de fenêtre** (trois pastilles colorées) au-dessus de chaque capture : décor qui n'imite aucun OS réel de façon crédible.
3. **Hero centré et générique** : le titre parle de l'abonnement, la capture montre un tableau de bord ; le visiteur ne voit pas la séance, qui est le cœur du métier.
4. **Deux bandes vert foncé + fond crème + bandeau noir + pied noir** : quatre registres de fond sans règle d'emploi.
5. **Contrastes insuffisants** (WCAG AA = 4,5:1 pour le texte courant) : `#8b8b96` sur blanc = 3,37:1 (ligne de réassurance du hero), `#9a9a92` sur blanc = 2,83:1 (colonne « abonnement » du comparatif), `#b6b2a8` sur `#fbf9f5` = 2,01:1, `#76767e` sur `#17171c` = 3,97:1 (copyright).
6. **Typographie** : 9 tailles de corps différentes (13 → 21 px, avec des 15,5 / 14,5 / 11,5 px), interlignages au cas par cas.
7. Grille « Et bien plus encore » : 12 vignettes de même poids alors que les fonctionnalités n'ont pas la même importance.

### 1.8 Points faibles structurels et fonctionnels

1. **Les formulaires ne capturent rien.** Les deux formulaires e-mail font `preventDefault()` puis affichent « Merci ! On vous envoie le lien… » : aucune requête n'est envoyée, aucun lien n'est envoyé. Tout visiteur convaincu est perdu. C'est le défaut le plus grave du site.
2. Le bouton « Essai gratuit 1 mois » de la carte tarif ouvre un champ caché portant `autofocus` (inopérant et gênant pour les lecteurs d'écran) ; les champs n'ont **pas de `<label>`**, seulement un placeholder.
3. **Pas de navigation mobile** : les 3 liens + le bouton tiennent dans une rangée flex sans menu replié ; ils débordent sous ~600 px.
4. Pas de lien d'évitement (« Aller au contenu »), pas de style de focus visible défini.
5. FAQ en `<button>` + `display:none` piloté en JS, sans `aria-expanded` ni `aria-controls` ; une seule réponse ouverte à la fois.
6. Pages légales absentes alors que le site collecte des e-mails et vend un logiciel (mentions légales et CGV obligatoires).
7. **Affirmations fausses ou non étayées par le produit** (vérification complète en §6.16) : « Rappels SMS & e-mail automatiques » (aucun rappel n'est envoyé aux patients ; le SMS est exclu du produit), « Jusqu'à 5 postes » (aucun partage entre postes), « Export 2035 » (absent), « Étiquettes patients » (les étiquettes n'existent que sur les documents), « Créneaux libres détectés chaque semaine » (seulement des suggestions de créneaux à la prise de rendez-vous), plus les chiffres inventés « 4 % », « ≈ 3 000 € », « ~25 €/mois ».
8. Fonctionnalités réelles de la version en ligne **absentes** du site : travail à plusieurs avec rôles (praticien, remplaçant, secrétaire, comptable, administrateur), double authentification, journal des accès aux dossiers, courriers sur papier à en-tête, alertes d'interactions et d'allergies (BDPM, thésaurus ANSM), avoirs et numérotation sans trou, risque de perte de patients et carte des recommandations, import Perfactive. Les fonctions propres à l'application de bureau (Doctolib, application téléphone, photos par QR code, sauvegardes locales) sont désactivées en ligne et ne sont plus vendues (§0.2).
9. Le témoignage « Pourquoi ce logiciel ? » est un texte du fondateur sans nom ni visage : la preuve la plus humaine du site est anonyme.
10. Aucune analytique, aucun suivi de conversion (à prévoir sans cookie tiers, voir §7).

---

## 2. Skills et outils de design retenus

Inventaire réalisé dans le monorepo (`.claude/skills/`, `.agents/skills/`, `skills-lock.json` → dépôt `Leonxlnx/taste-skill`), dans les skills utilisateur (`~/.claude/skills/impeccable`) et dans les plugins officiels Claude Code (`frontend-design`, `ui-ux-pro-max`). Aucun fichier `AGENTS.md` / `CLAUDE.md` du site ne prescrit d'outil de design.

### 2.1 Retenus

| Outil | Rôle dans la refonte | Pourquoi |
|---|---|---|
| **`frontend-design`** (Anthropic, plugin officiel Claude Code) | Méthode de direction : plan de tokens → revue contre le brief → build → autocritique | Sa liste des « tells » de page générée (sur-titre en capitales, « A · B · C », « → » ajouté, mono pour les petits labels, cartes identiques) décrit exactement la page actuelle. Sa règle « dépenser l'audace à un seul endroit » fonde la DA du §4. |
| **`impeccable`** (mode *Persuade*) | Critique et finition de chaque section livrée : `critique`, `audit`, `polish`, `typeset`, `animate`, contrôle visuel par capture | Le seul outil installé qui vérifie le rendu réel (captures aux tailles cibles) et applique un plancher de qualité (focus, contrastes, reduced-motion). À lancer sur chaque PR de la refonte. |
| **`redesign-existing-projects`** (taste-skill) | Passe d'audit initiale, avant la première ligne de code | Il est fait pour « auditer, repérer les patterns génériques, monter en gamme sans casser le fonctionnel » : c'est notre cas (refonte d'un existant dont on garde la structure de contenu, pas le discours commercial). |
| **`design-taste-frontend`** (taste-skill), **partiellement** | Interdits et contrôle pré-livraison seulement | Ses règles utiles : contraste des boutons, libellés de CTA sur une ligne, `min-h-[100dvh]` plutôt que `h-screen`, grille CSS plutôt que calculs flex, polices auto-hébergées. Ses prescriptions de stack (`next/font`, `'use client'`, `motion/react`) visent Next.js/React : **ne pas les appliquer** à Astro. Sa règle « Inter déconseillé par défaut » est écartée ici : Inter est la police de l'application, la continuité prime. |
| **CSS natif moderne** | Motion et mise en page | Transitions CSS pour la visite guidée (aucune animation liée au défilement, §4.8) ; `<details>` + `::details-content` / `interpolate-size` pour l'accordéon ; `@view-transition { navigation: auto; }` pour les transitions entre pages. Zéro dépendance, zéro JS. |
| **View Transitions natives (MPA)** | Transitions entre pages du site | Le site est multi-pages et statique : la transition de document native suffit. Le `<ClientRouter />` d'Astro (`astro:transitions`) est écarté (voir 2.2). |
| **API de polices d'Astro / `@font-face` auto-hébergé** | Chargement des polices | Supprime l'appel à Google Fonts (RGPD, rendu bloquant). Vérifier dans la doc Astro 7 si l'API `fonts` est stable ou encore derrière un flag ; sinon `@font-face` + fichiers `woff2` sous-ensemble latin dans `public/fonts/`. |
| **`astro:assets` (`<Picture>`)** | Captures produit | AVIF/WebP, `srcset`, dimensions explicites ⇒ LCP et CLS corrigés sans outil externe. |

### 2.2 Écartés

| Outil | Raison |
|---|---|
| **GSAP / ScrollTrigger** et **`gpt-taste`** (qui l'impose avec épinglages, empilements, « randomisation » de layout) | Mise en scène au scroll (pinning, scrub) contraire au ton calme et praticien ; poids JS injustifié pour un site statique ; la randomisation de layout empêche un système cohérent. |
| **Motion / Framer Motion** (`motion/react`) | Exige des îles React : ajouter un runtime React pour animer deux éléments est disproportionné. Les transitions de la visite guidée (fondu, décalage des repères) se font en CSS ; aucune bibliothèque d'animation n'est installée. |
| **`<ClientRouter />` d'Astro** | Transforme le site en navigation client (réexécution des scripts, gestion du cycle `astro:page-load`) pour un gain nul sur 8 pages statiques ; les transitions natives entre documents donnent l'effet sans ce coût. |
| **Lenis / défilement « lissé »** | Détourne le défilement natif ; nuit à l'accessibilité et aux trackpads. |
| **Tailwind** (pour ce site) | Non requis : une feuille de tokens CSS + styles scopés Astro suffisent pour ~10 composants. Acceptable si le développeur le préfère, **à condition** de reprendre exactement les noms de tokens du §4 dans `@theme` (comme l'app). |
| **`industrial-brutalist-ui`** | Esthétique « plan déclassifié », opposée à une cible santé qui cherche la sérénité. |
| **`stitch-design-taste`** | Produit des `DESIGN.md` pour Google Stitch ; le présent brief en tient lieu. « Micro-motion perpétuelle » contraire à nos principes. |
| **`minimalist-ui`** | Palette « monochrome chaud + pastels » : nous avons déjà un système de marque (evergreen), pas besoin d'en importer un autre. |
| **`high-end-visual-design`** | Règles d'agence génériques (polices, ombres) qui entreraient en conflit avec les tokens de l'app. Lecture utile, pas d'application. |
| **`brandkit`, `imagegen-frontend-web/mobile`, `image-to-code`** | Génération d'images / planches de marque. Le site doit montrer **le vrai logiciel** (captures), pas des visuels générés. À reconsidérer seulement pour l'image Open Graph. |
| **`ui-ux-pro-max`** | Catalogue de styles et palettes : utile pour explorer, contre-productif quand la direction est déjà fixée. |
| **`full-output-enforcement`** | Hors sujet (discipline de sortie des agents, pas du design). |

---

## 3. Veille design existante

**Aucune veille design consacrée au site vitrine ou à la landing n'a été trouvée.** Recherches effectuées (lecture seule) :
- monorepo `osteo-electron` : fichiers contenant « veille », « vitrine », « landing », « DA », « designer » (hors skills tiers) ;
- dépôt `osteolocal-site` : aucun dossier `docs/` avant ce brief ;
- Slack (mots-clés « veille », « vitrine ») : aucun résultat ;
- Notion : les pages « Idées et veille », « Veille concurrentielle », « Site web » trouvées appartiennent au projet **COACH AI**, un autre produit : **exclues**.

Matériaux de design connexes trouvés et intégrés :

| Document | Contenu | Usage dans ce brief |
|---|---|---|
| `src/renderer/index.css` (monorepo) | Tokens **actuels** de l'app, système « Evergreen Clinic » : fond blanc, sable `#eeece7`, evergreen `#003c33`, encre `#17171c`, Space Grotesk + Inter + Space Mono, boutons pilule encre | **Référence de la DA du site** (continuité site → produit) |
| `design/osteo-design-analysis.md` (monorepo) | Système « warm paper » (fond sable `#e4d9c2`, teal `#0e7c6f`, Newsreader + Geist) | **Historique** : remplacé par Evergreen Clinic dans l'app. Ne pas suivre. On en garde deux principes encore valides : chiffres en monospace, couleur structurée par une seule famille de verts. |
| `.design_ref_meridian.html` (monorepo) | « Osteo — Visual Refresh Exploration » : 5 directions d'interface (Clinic, Linen, Graphite, Meridian + variantes) | Exploration pour l'app, non retenue telle quelle. Confirme que la direction « Clinic » (blanc, teal sombre, pilules) est celle qui a gagné. |
| Version `17422c9` du site | Structure riche (problème, calculateur, migration, sécurité, témoignages, i18n FR/EN, pages légales) | Structure et idées de sections réutilisées. **Les témoignages (« Dr. Martin L. », « Camille R. », « Julien T. ») ne sont pas sourcés : ne pas les réutiliser.** L'offre « location-accession » (8–15 €/mois) n'est plus en vente : ne pas la réintroduire sans décision. |

---

## 4. Direction artistique

### 4.1 Positionnement visuel et ton

**Idée directrice : « tout est sur la table ».** Le logiciel est montré en vrai, le prix est affiché avec son « HT », les règles de sécurité sont citées avec leur source. C'est la réponse visuelle à l'opacité des concurrents (PD-3, §0.4) : pas de démo commerciale à réserver pour savoir ce qu'on achète. Le site garde l'allure d'un bel instrument de cabinet, net, calme, précis, et prolonge l'application en ligne (mêmes couleurs, mêmes polices) pour qu'à la première connexion le praticien reconnaisse ce qu'il a vu.

- **Ce qu'on montre** : le vrai logiciel en ligne, en grand, avec des données fictives réalistes. Pas d'illustrations, pas de photos de banque d'images, pas de mains sur un dos, pas de cadenas ni de nuages pour « la sécurité ».
- **Le seul moment spectaculaire** (règle « une seule audace ») : **la visite guidée**, un parcours interactif dans les vraies captures du logiciel en ligne, d'un rendez-vous jusqu'à la facture et au tableau de bord (§5.1 section 3, §6.4). Elle remplace la démo commerciale que les concurrents imposent (PD-3) et prouve qu'un seul logiciel couvre la journée (PD-2). Tout le reste de la page est volontairement sobre.
- **Ton** : vouvoiement ; phrases courtes ; verbes concrets du métier (planifier, consulter, facturer, relancer) ; aucun point d'exclamation ; aucun superlatif invérifiable (« le plus complet du marché », « 240+ fonctionnalités ») ; jamais « moins cher » (§0.5) ; les limites sont dites franchement (prix hors taxes, connexion Internet nécessaire, pas de prise de rendez-vous en ligne pour les patients). Le fondateur ostéopathe parle à ses pairs.
- **Ce qu'on s'interdit** (tells relevés §1.7) : sur-titres en capitales au-dessus de chaque titre ; chaînes « A · B · C » ; « → » collé aux libellés ; monospace pour des étiquettes ; coche verte devant chaque puce ; grille de cartes identiques ; fausses barres de fenêtre ; dégradés décoratifs ; fade-in sur chaque section ; chiffres ou témoignages non sourcés.

**Pourquoi pas autre chose :** le fond crème + serif + accent terracotta est le premier réflexe des pages générées et contredit l'app ; le noir + vert acide évoque un outil de développeur ; un bleu « santé » générique ferait disparaître la marque parmi les concurrents. L'evergreen profond + blanc + sable vient de l'app : c'est déjà la marque.

### 4.2 Palette (tokens)

Noms à reprendre tels quels dans `src/styles/tokens.css`. Les valeurs reprennent l'échelle de l'app (`--color-primary-*` de `index.css`) pour l'accent.

**Neutres (clair, thème par défaut)**

| Token | Hex | OKLCH | Usage | Contraste |
|---|---|---|---|---|
| `--color-canvas` | `#ffffff` | `oklch(100% 0 0)` | fond de page | — |
| `--color-sand-50` | `#f6f5f1` | `oklch(97.0% 0.005 95)` | section alternée | — |
| `--color-sand-100` | `#eeece7` | `oklch(94.3% 0.007 89)` | cartes de preuve, fond de la visite guidée (= sable de l'app) | encre : 15,1:1 |
| `--color-line` | `#e4e4e7` | `oklch(92.0% 0.004 286)` | filets, bordures de cartes | — |
| `--color-line-strong` | `#d4d4d8` | `oklch(87.1% 0.005 286)` | bordures de champs, bouton secondaire | — |
| `--color-ink-400` | `#8a8a93` | `oklch(63.6% 0.013 286)` | **décor uniquement** (icônes inactives) — jamais du texte | 3,4:1 |
| `--color-ink-500` | `#5c5c64` | `oklch(47.8% 0.013 286)` | texte tertiaire, légendes, notes | 6,6:1 sur blanc, 5,6:1 sur sable |
| `--color-ink-700` | `#3f3f46` | `oklch(37.0% 0.012 286)` | texte courant | 10,4:1 |
| `--color-ink-900` | `#17171c` | `oklch(20.7% 0.010 286)` | titres, bouton principal (= encre de l'app) | 17,9:1 |

**Accent evergreen (= `--color-primary-*` de l'app)**

| Token | Hex | OKLCH | Usage |
|---|---|---|---|
| `--color-evergreen-50` | `#e8f0ee` | `oklch(94.9% 0.009 180)` | fond d'état sélectionné, étape active de la visite guidée |
| `--color-evergreen-100` | `#caded9` | `oklch(88.4% 0.022 179)` | texte secondaire sur bande evergreen (8,8:1) |
| `--color-evergreen-200` | `#9cc2b9` | `oklch(78.4% 0.043 179)` | liens sur fond sombre (6,4:1 sur `#003c33`) |
| `--color-evergreen-300` | `#6ba498` | `oklch(67.6% 0.063 180)` | traits de graphique sur fond sombre |
| `--color-evergreen-500` | `#1a6557` | `oklch(45.8% 0.075 177)` | anneau de focus, liens de texte (6,9:1 sur blanc) |
| `--color-evergreen-700` | `#003c33` | `oklch(31.9% 0.058 179)` | **couleur signature** : bandes de marque, logo, prix de la carte tarif, repères de la visite guidée (12,4:1) |
| `--color-evergreen-800` | `#002f28` | `oklch(27.3% 0.050 180)` | survol sur bande |
| `--color-evergreen-900` | `#00241f` | `oklch(23.3% 0.042 182)` | pied de page |

**États**

| Token | Hex | OKLCH | Usage |
|---|---|---|---|
| `--color-success` | `#1a6557` | = evergreen-500 | confirmation de formulaire |
| `--color-success-bg` | `#e8f0ee` | = evergreen-50 | fond de confirmation |
| `--color-warning` | `#8a5a00` | `oklch(50.8% 0.108 73)` | avertissement (5,9:1) |
| `--color-warning-bg` | `#fbf3e2` | `oklch(96.6% 0.024 86)` | fond d'avertissement |
| `--color-error` | `#b3412a` | `oklch(53.1% 0.153 33)` | erreur de champ (5,7:1 sur blanc, 4,8:1 sur sable) |
| `--color-error-bg` | `#fbeeea` | `oklch(95.8% 0.015 38)` | fond d'erreur |
| `--color-focus` | `#1a6557` | = evergreen-500 | anneau de focus 2 px, décalage 2 px |

Règle : l'evergreen structure (bandes, logo, valeurs positives) ; l'encre agit (boutons) ; le rouge brique n'apparaît que pour les erreurs. Le token `--color-cost` de la v1 est supprimé avec le Calcul. Jamais plus de **deux bandes evergreen** par page.

**Thème sombre.** Le site est livré en clair seulement (cible : praticiens en journée, captures claires de l'app). Les bandes evergreen utilisent ces tokens « sur fond sombre », qui servent aussi de base si un thème sombre complet est ajouté plus tard via `prefers-color-scheme` :

| Token | Hex | OKLCH | Usage |
|---|---|---|---|
| `--dark-canvas` | `#0b1311` | `oklch(17.8% 0.013 178)` | fond sombre futur |
| `--dark-surface` | `#121b18` | `oklch(21.2% 0.014 172)` | cartes sombres |
| `--dark-surface-2` | `#1a2622` | `oklch(25.6% 0.018 172)` | survol |
| `--dark-line` | `rgba(255,255,255,.10)` | — | filets |
| `--dark-ink` | `#ecefed` | `oklch(94.9% 0.004 157)` | texte principal (15,2:1) |
| `--dark-ink-2` | `#a9b5b0` | `oklch(76.2% 0.015 169)` | texte secondaire (8,9:1) |
| `--dark-ink-3` | `#7f8c87` | `oklch(62.8% 0.017 171)` | légendes (5,4:1) |
| `--dark-accent` | `#9cc2b9` | = evergreen-200 | liens (9,7:1) |

Sur bande evergreen (`#003c33`) : titres `#ffffff`, texte `--color-evergreen-100`, bouton principal **blanc à texte encre**.

### 4.3 Typographie

Trois familles, chacune avec un rôle exclusif. Ce sont celles de l'app (`--font-display`, `--font-sans`, `--font-mono`).

| Rôle | Police | Graisses | Pourquoi |
|---|---|---|---|
| Titres | **Space Grotesk** | 500 (600 pour le prix seul) | Grotesque géométrique au caractère net, déjà celle de l'app ; ses formes un peu techniques collent à « instrument ». |
| Texte et interface | **Inter** (variable, axe `opsz`) | 400, 500, 600 | Police de l'app ; excellente lisibilité du français à 15–18 px. |
| Chiffres | **Space Mono** | 400, 700 | **Uniquement pour des nombres** (prix, montants, durées, numéros d'étape de la visite guidée), comme dans l'app. Jamais pour des étiquettes ou des sur-titres. |

Réglages : `font-feature-settings: "ss01"` sur Inter (a simple), `font-variant-numeric: tabular-nums` sur tout montant en Inter ; `text-wrap: balance` sur les titres, `text-wrap: pretty` sur les paragraphes ; espaces fines insécables avant `: ; ? !` et dans `29 € HT` (`29&#8239;€&nbsp;HT`, pour que « HT » ne passe jamais seul à la ligne).

**Échelle** (fluide, racine 16 px ; corps de texte 17 px)

| Token | Police | Taille | Interligne | Approche | Usage |
|---|---|---|---|---|---|
| `--type-display` | Space Grotesk 500 | `clamp(2.75rem, 1.6rem + 4.6vw, 5.5rem)` (44 → 88 px) | 1.0 | −0.035em | H1 de la landing |
| `--type-h1` | Space Grotesk 500 | `clamp(2.25rem, 1.5rem + 3vw, 3.75rem)` (36 → 60) | 1.04 | −0.03em | H1 des pages intérieures |
| `--type-h2` | Space Grotesk 500 | `clamp(1.875rem, 1.4rem + 1.9vw, 2.875rem)` (30 → 46) | 1.08 | −0.025em | titres de section |
| `--type-h3` | Space Grotesk 500 | `clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem)` (22 → 28) | 1.2 | −0.015em | sous-sections |
| `--type-h4` | Space Grotesk 500 | 1.1875rem (19) | 1.3 | −0.01em | titres de liste, questions FAQ |
| `--type-lead` | Inter 400 | `clamp(1.125rem, 1rem + 0.45vw, 1.3125rem)` (18 → 21) | 1.5 | −0.005em | chapeau sous un titre |
| `--type-body` | Inter 400 | 1.0625rem (17) | 1.6 | 0 | texte courant |
| `--type-small` | Inter 400 | 0.9375rem (15) | 1.5 | 0 | notes, pied de page |
| `--type-caption` | Inter 500 | 0.84375rem (13,5) | 1.45 | 0.005em | légendes de captures, mentions sous formulaire — **casse normale** |
| `--type-figure-xl` | Space Mono 700 | `clamp(2.5rem, 1.8rem + 3vw, 4rem)` (40 → 64) | 1.0 | −0.02em | prix de la carte tarif (« 29 € » ; « HT par mois » en `--type-lead` à côté, même ligne) |
| `--type-figure` | Space Mono 400 | 1.125rem (18) | 1.3 | 0 | numéros d'étape de la visite guidée (« 01 » à « 05 »), durées |
| `--type-button` | Inter 500 | 1rem (16) | 1 | 0 | boutons |

Longueur de ligne : 60–68 caractères (`max-width: 64ch`) ; titres `max-width: 20ch` (H1) / `24ch` (H2). Alignement : **à gauche** partout, y compris le hero ; seuls le CTA final et le titre du tarif sont centrés.

### 4.4 Grille

| Paramètre | Valeur |
|---|---|
| Largeur de contenu max | **1200 px** (`--container`) ; texte long 720 px (`--container-text`) |
| Colonnes | 12 (≥ 1024 px) · 8 (768–1023) · 4 (< 768) |
| Gouttières | 24 px · 20 px · 16 px |
| Marges latérales | 40 px · 32 px · 20 px |
| Points de rupture | 480 · 768 · 1024 · 1280 · 1440 |
| Hero | texte sur 7 colonnes, capture pleine largeur du conteneur dessous, qui déborde de 64 px dans la section suivante |
| Visite guidée | liste des étapes 4 colonnes / capture 8 colonnes (≥ 1024 px) ; empilée en dessous (étape par étape, texte puis capture) |
| Hauteur du premier écran | `min-height: 100dvh` interdit ; le hero est dimensionné par son contenu pour que la capture soit visible au-dessus de la ligne de flottaison dès 768 px de haut |

### 4.5 Espacements

Base 4 px. Tokens : `--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 24 · `--space-6` 32 · `--space-7` 48 · `--space-8` 64 · `--space-9` 96 · `--space-10` 128 · `--space-11` 160.

- Padding vertical de section : `--section-y: clamp(80px, 6vw + 40px, 144px)`.
- Titre → chapeau : `--space-4` ; chapeau → contenu : `--space-7` ; entre étapes de la visite empilées (mobile) : `--space-9`.
- Cartes : padding `--space-6` (32) desktop, `--space-5` (24) mobile.

### 4.6 Rayons, ombres, bordures

Le rayon croît avec la taille de l'objet (et non un rayon unique partout) :

| Token | Valeur | Usage |
|---|---|---|
| `--radius-xs` | 6 px | badges |
| `--radius-sm` | 10 px | champs, petites cartes |
| `--radius-md` | 16 px | cadres de capture, cadre de la visite guidée, carte du tarif |
| `--radius-lg` | 24 px | bandes evergreen en retrait (encadrées dans le conteneur) |
| `--radius-pill` | 999 px | boutons (comme dans l'app) |

Ombres : une seule, réservée aux captures produit, teintée evergreen :
`--shadow-frame: 0 1px 0 rgb(23 23 28 / .04), 0 32px 64px -32px rgb(0 36 31 / .28)`.
Aucune ombre sur les cartes : elles se distinguent par le fond sable ou un filet `1px solid var(--color-line)`. Sur fond sombre : `1px solid var(--dark-line)`.

### 4.7 Composants clés

**En-tête / navigation**
- Hauteur 64 px, collant, fond `rgb(255 255 255 / .88)` + `backdrop-filter: blur(12px)`, filet bas `--color-line` qui n'apparaît qu'après 8 px de défilement.
- Gauche : logo (pictogramme + nom). Centre : Fonctionnalités · Tarif · Vos données · FAQ (Inter 500, 15 px, `--color-ink-700`, lien actif souligné 2 px evergreen). Droite : lien texte « Se connecter » (vers l'adresse de l'application [à fournir]) puis bouton principal compact « Essai gratuit ».
- < 900 px : bouton « Menu » (texte + icône, 44 × 44 px minimum) ouvrant un panneau plein écran (`<dialog>`) avec les liens en `--type-h3` et le CTA en bas ; fermeture par Échap et retour du focus.
- Le bandeau d'annonce actuel est supprimé : il ne reviendra que pour une vraie nouvelle (nouvelle version, changement de prix) avec une date.

**Boutons**

| Variante | Style | Usage |
|---|---|---|
| Principal | fond `--color-ink-900`, texte blanc, hauteur 48 px (40 px en compact), padding 0 24 px, pilule ; survol : fond `--color-evergreen-700` (150 ms) ; pression : `scale(.98)` | une action principale par écran |
| Secondaire | fond transparent, `1px solid --color-line-strong`, texte encre ; survol : fond `--color-sand-50` | action d'accompagnement |
| Lien | texte `--color-evergreen-500`, souligné 1 px décalé de 4 px ; survol : 2 px | navigation interne dans un texte |
| Sur bande evergreen | principal = fond blanc, texte encre ; secondaire = `1px solid rgb(255 255 255 / .3)` | |

Libellés : 1 à 4 mots, sur une ligne, sans flèche ajoutée. Focus : `outline: 2px solid var(--color-focus); outline-offset: 2px` sur tous les éléments interactifs.

**Cadre de capture produit (`ProductShot`)**
- `<Picture>` d'`astro:assets` (AVIF + WebP + PNG de repli), `width`/`height` explicites, `--radius-md`, `1px solid --color-line`, `--shadow-frame`. Pas de fausse barre de fenêtre.
- Légende optionnelle (`--type-caption`, `--color-ink-500`) sous l'image, qui dit ce qu'on voit (« Agenda de la semaine, données fictives »).
- Captures à refaire depuis l'app actuelle, en 2× (2400 px de large), avec un jeu de données fictif cohérent (mêmes patients d'une capture à l'autre) [à fournir].

**Cartes**
- *Carte de preuve* : fond `--color-sand-100`, `--radius-md`, padding 32, sans bordure ni ombre. Une affirmation + son explication.
- *Liste de capacités* (remplace la grille de 12 vignettes) : rangées séparées par des filets, 2 colonnes desktop ; chaque rangée = titre `--type-h4` + une phrase. Pas d'icône par défaut ; une icône (Lucide, 20 px, trait 1,5) seulement si elle aide à scanner.

**Badges**
- Hauteur 26 px, `--radius-xs`, fond `--color-sand-100`, texte `--color-ink-700`, Inter 500 13,5 px, casse normale.
- Uniquement pour des faits courts et utiles : « Inclus », « Dans le navigateur », « À plusieurs ». Jamais décoratifs, jamais de pseudo-label de certification.

**La visite guidée (`GuidedTour`, composant signature)**
- **Rôle** : le moment fort unique de la page (§4.1). Un parcours dans le vrai logiciel en ligne, en 5 étapes qui suivent une journée : Planifier · Consulter · Facturer · Piloter · Travailler à plusieurs. Il remplace la démo commerciale (PD-3) et montre qu'un seul logiciel couvre ce que les concurrents vendent en deux (PD-2). Copy en §6.4 et §6.5.
- **Contenu par étape** (données typées dans `src/content/tour.ts`, une seule source pour l'affichage et la mesure) : `id`, numéro, titre (`--type-h3`), texte de 2 à 3 phrases, 3 faits courts, une capture du logiciel **en ligne** (2400 px, données fictives cohérentes, mêmes patients d'une étape à l'autre) [à fournir], son texte alternatif, et 2 ou 3 **repères** : `{ x, y }` en pourcentage de l'image, un libellé court et une phrase.
- **Desktop (≥ 1024 px)** : fond `--color-sand-100`, `--radius-md`. À gauche (4 colonnes), la liste verticale des étapes : numéro en Space Mono (`--type-figure`), titre, et pour l'étape active seulement le texte et les faits ; un filet evergreen de 2 px marque l'étape active. À droite (8 colonnes), le cadre `ProductShot` affiche la capture de l'étape avec ses repères numérotés (pastilles de 28 px, fond `--color-evergreen-700`, chiffre blanc). Survoler ou focaliser un repère affiche sa phrase dans une bulle ancrée ; la même phrase est **toujours** visible dans la légende numérotée sous la capture, pour que rien ne dépende de la bulle. Sous le cadre : « Étape 2 sur 5 », boutons secondaires « Précédent » / « Suivant ». À la dernière étape, « Suivant » devient le CTA principal « Essayer 30 jours gratuitement ».
- **Mobile et tablette (< 1024 px)** : pas d'onglets ni de bulles. Les 5 étapes sont empilées : numéro, titre, texte, capture recadrée sur la zone utile (`<Picture>` avec `media` dédié), puis la légende numérotée des repères. Pas de carrousel, pas de défilement horizontal.
- **Sans JavaScript** : le HTML livré est la version empilée, complète et lisible ; le script (< 4 Ko, vanilla, sans dépendance) la transforme en onglets au-delà de 1024 px.
- **Comportement** : l'étape change **uniquement** sur action du visiteur (clic, touche, bouton). Pas de lecture automatique, pas de déclenchement au défilement, pas d'épinglage de section. L'URL garde l'étape (`#visite-facturer`) pour le partage et le retour arrière.
- **Motion** : fondu enchaîné des captures en `--dur-tour` (240 ms, `--ease-out`) ; texte de l'étape : translation 8 px + opacité ; repères : apparition décalée de 60 ms, une fois par affichage d'étape ; le filet de l'étape active glisse en `--dur-quick`. Avec `prefers-reduced-motion: reduce` : changement instantané, repères affichés d'emblée.
- **Accessibilité** : motif « onglets verticaux » de l'APG WAI-ARIA (`role="tablist"`, `aria-orientation="vertical"`, `aria-selected`, `aria-controls`, flèches haut/bas, Début/Fin, focus déplacé sur l'onglet) ; chaque repère est un `<button>` relié à sa phrase par `aria-describedby` ; annonce `aria-live="polite"` « Étape 3 sur 5 : Facturer » ; cibles de 44 px minimum ; texte alternatif de chaque capture qui décrit ce qu'on y voit, pas « capture d'écran ».
- **Pas d'intégration du logiciel réel en `<iframe>`** : la version en ligne l'interdit (`frame-ancestors 'none'`, `X-Frame-Options: DENY`, `web-platform.md` WEB-136, WEB-137) et il n'existe pas de compte de démonstration public. Une courte vidéo par étape pourra remplacer la capture plus tard [à décider], avec sous-titres et sans lecture automatique sonore.

**Formulaire d'essai**
- Champ e-mail avec `<label>` visible (« Votre e-mail professionnel »), hauteur 48 px, `--radius-sm`, bordure `--color-line-strong`, focus anneau evergreen.
- États : envoi (bouton désactivé + « Envoi… »), succès (le formulaire est remplacé par le message de confirmation **après** réponse du serveur), erreur (message sous le champ, en `--color-error`, `aria-live="polite"`).
- Mention sous le champ : finalité + lien vers la politique de confidentialité.
- Champs de la demande d'essai : e-mail professionnel (obligatoire), prénom et nom, nom du cabinet [à décider : le strict nécessaire à l'ouverture du cabinet par l'éditeur, §0.2].
- Le branchement réel (réception de la demande, ouverture du cabinet, envoi du lien d'activation) est un prérequis de mise en ligne [à fournir : circuit retenu].

**Sections**
- *Claire* : fond `--color-canvas`.
- *Alternée* : fond `--color-sand-50`, pleine largeur.
- *Bande de marque* : fond `--color-evergreen-700`, en retrait dans le conteneur avec `--radius-lg` (desktop) ou pleine largeur (mobile). Maximum deux par page.

**FAQ**
- `<details>` / `<summary>` natifs (plusieurs ouverts possibles), question en `--type-h4`, signe « + » qui pivote à 45° (200 ms). Ouverture animée par `interpolate-size: allow-keywords` + `::details-content` en amélioration progressive.
- JSON-LD `FAQPage` généré **depuis la même source de données** que l'affichage (toutes les questions).

**Pied de page**
- Fond `--color-evergreen-900`, texte `--dark-ink-2`, titres de colonnes `--color-evergreen-100` en Inter 600 14 px (casse normale).
- Colonnes : Produit · Ressources · Entreprise · Légal ; ligne basse : © année, mention « Logiciel conçu par un ostéopathe » [à confirmer], liens sociaux **seulement s'ils existent** [à fournir], sinon retirés.

### 4.8 Principes de motion

**Règle :** le mouvement répond à une action ou guide l'œil une seule fois. Pas d'apparition en fondu sur chaque section.

| Token | Valeur | Usage |
|---|---|---|
| `--dur-instant` | 120 ms | survol, pression |
| `--dur-quick` | 200 ms | accordéon, menu, changement d'état |
| `--dur-enter` | 360 ms | entrée du hero |
| `--dur-tour` | 240 ms | changement d'étape de la visite guidée |
| `--ease-out` | `cubic-bezier(.2, .8, .2, 1)` | entrées, ouvertures |
| `--ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | déplacements, compteurs |
| `--ease-in` | `cubic-bezier(.4, 0, 1, 1)` | sorties (rare) |

Ce qu'on anime :
1. **Chargement du hero (une fois)** : titre, chapeau, boutons, puis capture ; translation 16 px + opacité, décalage 60 ms, `--dur-enter`. CSS pur au chargement. Le contenu est visible sans JS.
2. **La visite guidée** : uniquement en réponse à un choix d'étape (fondu des captures, repères décalés ; détail en §4.7). Aucune animation liée au défilement.
3. **Réponses à une action** : accordéon FAQ, menu mobile, bascule du formulaire en confirmation (fondu 200 ms).
4. **Transitions entre pages** : `@view-transition { navigation: auto; }` (fondu 200 ms) ; le logo et l'en-tête gardent un `view-transition-name` pour rester fixes.

Ce qu'on n'anime pas : sections, cartes au survol (pas de « lift »), icônes, arrière-plans, compteurs qui défilent tout seuls, parallaxe.

`prefers-reduced-motion: reduce` : toutes les translations, mises à l'échelle et animations liées au défilement sont supprimées ; les changements d'état restent instantanés ou en fondu ≤ 150 ms ; les étapes de la visite guidée changent sans transition ; les view transitions sont désactivées (`@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }`).

### 4.9 Références d'inspiration

| Référence | URL | Ce qu'on en prend | Ce qu'on n'en prend pas |
|---|---|---|---|
| Linear | https://linear.app | titres serrés, captures produit dominantes, rythme vertical généreux | fond noir, effets de lumière |
| Vercel | https://vercel.com | grille stricte, sobriété des tokens, gris précis | ton développeur |
| Stripe | https://stripe.com | clarté du tarif, pages produit denses mais lisibles, liens contextuels | dégradés animés |
| Raycast | https://www.raycast.com | mise en scène des raccourcis clavier (utile pour la palette de commandes) | esthétique sombre et brillante |
| Basecamp | https://basecamp.com/pricing | prix public lisible en une ligne, sans appel commercial | ton provocateur |
| Plausible | https://plausible.io/data-policy | page sur les données écrite sans jargon, chaque affirmation précise et vérifiable | comparaisons nominatives avec des concurrents |

Documentation technique : Astro View Transitions https://docs.astro.build/en/guides/view-transitions/ · Astro fonts https://docs.astro.build/en/reference/experimental-flags/fonts/ · Scroll-driven animations (WebKit) https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ · Support navigateurs https://caniuse.com/wf-scroll-driven-animations

---

## 5. Structure : landing et pages du site

### 5.1 Landing page (`/`)

| # | Section | Objectif | Contenu | Desktop | Mobile |
|---|---|---|---|---|---|
| 1 | **En-tête** | orienter, donner l'accès à l'essai et à la connexion partout | logo, 4 liens, « Se connecter », CTA | rangée 64 px | logo + « Menu » + CTA compact ; « Se connecter » dans le menu |
| 2 | **Hero** | dire en 5 secondes quoi, pour qui, à quel prix (PD-3, PD-5) | H1, chapeau avec le prix HT, CTA principal + secondaire, ligne de conditions, capture de la **séance** dans le logiciel en ligne (pas du tableau de bord) | texte à gauche sur 7 colonnes ; capture pleine largeur dessous, débordant dans la section 3 | texte, boutons empilés pleine largeur, capture recadrée sur la zone utile |
| 3 | **La visite guidée** (moment fort, §4.7) | montrer le vrai logiciel sans démo commerciale, et qu'il couvre toute la journée (PD-2, PD-3, PD-5) | 5 étapes : Planifier · Consulter · Facturer · Piloter · Travailler à plusieurs ; captures avec repères ; CTA à la dernière étape | fond `--color-sand-100` ; étapes en onglets verticaux (4 col.) + capture (8 col.) | étapes empilées, légendes numérotées sous chaque capture |
| 4 | **Et autour de la séance** | couvrir le reste sans grille de vignettes | liste en 2 colonnes, rangées à filets : documents, courriers, factures par e-mail, recherche et raccourcis, rappels pour vous, import et export, mode anonyme, langues | 2 colonnes | 1 colonne |
| 5 | **Sécurité et hébergement** (bande evergreen 1/2) | lever l'objection « mes dossiers en ligne, est-ce sûr ? » (PD-6) | 4 cartes de preuve sur fond sombre, chacune avec sa source dans `/vos-donnees` : double authentification · chacun voit ce qu'il doit voir · chaque accès est tracé · hébergé à Paris et chiffré ; lien vers `/vos-donnees` | titre à gauche, 2 × 2 cartes à droite | empilé |
| 6 | **Tarif** | conclure : un prix, affiché, tout compris dans l'abonnement (PD-1, PD-3, PD-7) | titre centré, **une carte unique** : 29 € HT par mois, essai de 30 jours sans carte bancaire, ce qui est inclus (§6.8), conditions [à confirmer], CTA ; note de comparaison Doctolib optionnelle [à décider] | carte 6 colonnes centrée | pleine largeur |
| 7 | **Changer de logiciel** | lever l'objection de la migration (PD-4) | ce qui s'importe, comment ; accompagnement [à confirmer] ; 3 étapes (vraie séquence) | texte + liste d'étapes | empilé |
| 8 | **Pourquoi ce logiciel** | preuve humaine | texte du fondateur signé, **nom, photo, ville, année d'installation** [à fournir] | portrait 4 colonnes + texte 8 | portrait au-dessus |
| 9 | **FAQ** | répondre aux freins restants | 12 à 15 questions (§6.11) | colonne de 720 px | idem |
| 10 | **CTA final** (bande evergreen 2/2) | convertir | titre, phrase, formulaire de demande d'essai, conditions | centré, 640 px | pleine largeur |
| 11 | **Pied de page** | navigation secondaire, légal | 4 colonnes | 4 colonnes | colonnes empilées |

Section témoignages : **absente tant qu'il n'y a pas de témoignages réels** (nom, ville, accord écrit) [à fournir]. Quand ils existent : 2 à 3 citations courtes, insérées entre les sections 3 et 4, sans carrousel.

Les sections « Le Calcul » et « Une journée au cabinet » de la v1 sont **supprimées** : la première n'a plus de sens pour un abonnement, la seconde est absorbée par la visite guidée.

### 5.2 Pages du site vitrine

Navigation globale : **Fonctionnalités · Tarif · Vos données · FAQ** + « Se connecter » + CTA « Essai gratuit ». Pied de page : voir §6.13.

| Page | Route | Objectif | Structure |
|---|---|---|---|
| Accueil | `/` | convertir | §5.1 |
| Fonctionnalités | `/fonctionnalites` | détailler pour le praticien qui compare | hero court (H1 + chapeau) · sommaire ancré · 8 chapitres : Agenda · Dossier patient · Séance · Facturation et paiements · Statistiques · Documents et courriers · Travailler à plusieurs · Import et export ; chacun : capture + liste de capacités · encadré « Ce que la version en ligne ne fait pas » (prise de rendez-vous en ligne par les patients, synchronisation Doctolib, application téléphone, rappels automatiques de factures impayées) · CTA final. Uniquement des fonctions présentes en ligne (§0.2). |
| Tarif | `/tarif` | lever tout doute sur le prix | carte unique (§6.8) · « Ce qui se passe après l'essai » (frise : essai 30 jours → abonnement ; sans abonnement : [à confirmer, §0.3]) · « Ce que comprend l'abonnement » (pas de module, support, mises à jour) · comparaison Doctolib sur la même base, datée et sourcée [à décider, §0.5] · FAQ tarif · CTA |
| Vos données | `/vos-donnees` | répondre aux questions de sécurité, d'hébergement et de RGPD, preuves à l'appui | où sont hébergées les données [à vérifier dans le produit] · comment on se connecte (double authentification, sessions) · qui voit quoi (rôles) · traçabilité · chiffrement · sauvegardes · ce qui sort de la plateforme et quand · récupérer ses données (export) [à vérifier dans le produit] · sous-traitants [à fournir] · certifications : aucune revendiquée à ce jour [à confirmer] · avertissement « information générale, pas un conseil juridique ». Titres en §6.15. |
| Changer de logiciel | `/changer-de-logiciel` | rassurer sur la migration (PD-4) | formats importés · étapes · accompagnement [à confirmer] · logiciels déjà migrés [à fournir, ne citer que des cas réels] · CTA |
| Essai gratuit | `/essai` | page de conversion autonome (cible des CTA et des campagnes) | H1, 3 conditions (30 jours, sans carte bancaire, rien à installer), formulaire de demande (§4.7), ce qui se passe ensuite et sous quel délai [à confirmer], navigateurs pris en charge [à confirmer] |
| Essai : confirmation | `/essai/merci` | préparer la première connexion | la vraie séquence d'activation (§6.12) : e-mail d'activation, mot de passe, double authentification, codes de secours, premier import. **Aucune étape d'installation.** |
| FAQ | `/faq` | référence complète, SEO | questions groupées (Tarif et abonnement · Sécurité et données · Accès et connexion · Fonctionnalités · Migration) en `<details>` ; JSON-LD complet |
| À propos | `/a-propos` | incarner la marque | l'histoire du fondateur, la promesse (un logiciel complet, un prix affiché, des règles de sécurité vérifiables), contact [à fournir] |
| Nouveautés | `/nouveautes` | prouver que le logiciel vit et s'améliore sans rien installer (PD-4) | liste datée des évolutions publiées [à alimenter depuis les notes de version réelles] |
| Contact | `/contact` | joindre un humain | e-mail, délai de réponse [à fournir], adresse légale |
| Mentions légales | `/mentions-legales` | obligation légale | éditeur, hébergeur [à fournir], directeur de publication [à fournir] |
| CGV / CGU | `/cgv` | obligation légale | conditions d'abonnement : durée, engagement, résiliation, sort des données en fin de contrat [à fournir, rédaction juridique] |
| Confidentialité | `/confidentialite` | RGPD du site (formulaire, mesure d'audience) | [à fournir] |
| Pages SEO | `/logiciel-osteopathe-en-ligne`, `/logiciel-osteopathe-prix` | capter la recherche | page éditoriale (H1 = requête, 600–900 mots utiles, visite guidée réutilisée, carte tarif, CTA). Comparaison de prix **avec Doctolib seulement**, sur la même base, datée et sourcée (§0.5). |
| 404 | `/404` | rattraper | phrase courte, liens Accueil / Fonctionnalités / Essai |

**Pages supprimées par rapport à la v1** : `/cabinet` (la version en ligne devient l'offre principale, plus de page séparée) ; `/logiciel-osteopathe-sans-abonnement` et `/logiciel-osteopathe-paiement-unique` (contraires à l'offre), remplacées par les deux pages SEO ci-dessus.

---
## 6. Copy principal en français

Toute la copy ci-dessous a été écrite à partir de `intent/intent.md`, des specs web du monorepo et des points de douleur du §0.4, selon les règles du §0.5. Les mentions entre crochets doivent être traitées avant publication. `Medisin` = valeur de `BRAND_NAME` (§0.1). « 29 € HT » = valeur de `PRICE_MONTHLY_HT`, toujours suivie de « HT ».

### 6.1 Métadonnées

- **Title (accueil)** : Medisin — logiciel en ligne pour ostéopathes, 29 € HT par mois
- **Meta description** : Agenda, dossier patient, séance et facturation réunis dans un seul logiciel en ligne. 29 € HT par mois, prix affiché. Essai gratuit de 30 jours, sans carte bancaire. (PD-2, PD-3)
- **OG title** : Vos dossiers patients, partout, et toujours à vous.
- **OG description** : Tout votre cabinet dans un seul logiciel en ligne, pour 29 € HT par mois. Essai de 30 jours sans carte bancaire.
- **JSON-LD** : `WebApplication` (et non plus `SoftwareApplication` avec `operatingSystem: "Windows, macOS"`) ; `applicationCategory: "BusinessApplication"` ; `operatingSystem: "Navigateur web"` ; `offers` → `Offer` avec `priceSpecification` de type `UnitPriceSpecification` : `price: 29`, `priceCurrency: "EUR"`, `valueAddedTaxIncluded: false`, `referenceQuantity: { value: 1, unitCode: "MON" }` ; pas de `priceValidUntil` arbitraire. `FAQPage` généré depuis la même source que l'affichage. `Organization` [raison sociale à fournir].

### 6.2 En-tête

- Liens : Fonctionnalités · Tarif · Vos données · FAQ
- Lien : **Se connecter** (adresse de l'application [à fournir])
- CTA : **Essai gratuit**
- Mobile : bouton « Menu » / « Fermer »
- Lien d'évitement : « Aller au contenu »

### 6.3 Hero (version définitive)

- **H1** : Vos dossiers patients, partout, et toujours à vous.
  - « partout » : accès par navigateur en HTTPS, prouvé (`web-platform.md` WEB-001) ; usage sur téléphone et tablette **[à vérifier dans le produit]** (source trouvée : viewport mobile déclaré dans `apps/web/index.html`, aucun test mobile). (PD-5)
  - « toujours à vous » : export du cabinet **[à vérifier dans le produit]** (source trouvée : `web-platform.md` WEB-131, `web-api.md` API-148, réservé à un administrateur avec double authentification récente) ; sort des données en fin d'abonnement [à confirmer, §0.3].
- **Chapeau** : Agenda, dossier patient, séance et facturation réunis dans un seul logiciel en ligne. 29 € HT par mois, prix affiché, sans démo commerciale. (PD-2, PD-3)
- **CTA principal** : Essayer 30 jours gratuitement (vers `/essai`)
- **CTA secondaire** : Voir le logiciel (ancre vers la visite guidée, `#visite`)
- **Ligne de conditions** (sous les boutons, `--type-caption`) : 30 jours d'essai complet, sans carte bancaire.
- **Légende de la capture** : Une séance en cours dans Medisin : motif, historique du patient et notes, sur un seul écran. Données fictives.
- **Variante A/B du H1** : Tout votre cabinet pour 29 € HT par mois. Pas de démo, pas de surprise. (PD-1, PD-3)

« Sans démo commerciale » et « pas de démo » ne tiennent que si la demande d'essai n'aboutit jamais à un appel imposé [à confirmer, §0.2].

### 6.4 La visite guidée (moment fort)

- **H2** : Le logiciel, en vrai. Sans démo commerciale.
- **Chapeau** : Suivez un rendez-vous, de l'agenda à la facture, dans les écrans que vous utiliserez. Un seul logiciel pour toute la journée. (PD-2, PD-3)
- **Libellés des contrôles** : « Étape {n} sur 5 » · « Précédent » · « Suivant » · à la dernière étape : **Essayer 30 jours gratuitement**
- **Lien sous la visite** : Toutes les fonctionnalités
- **Mention sous le cadre** (`--type-caption`) : Captures de la version en ligne. Données fictives.
- **Note sur l'accès hors du cabinet** (sous l'étape 1, PD-5) : Medisin s'ouvre dans votre navigateur, au cabinet comme ailleurs. [usage sur téléphone et tablette à vérifier dans le produit]

### 6.5 Les étapes de la visite

**1. Planifier**
- H3 : Une journée planifiée sans chevauchement.
- Texte : Vues jour, semaine, mois et liste. Déplacez un rendez-vous, changez sa durée ; Medisin vérifie les conflits et vos horaires, et refuse les doubles réservations sauf si vous le décidez. Rendez-vous récurrents, congés et fermetures du cabinet sont pris en compte.
- Faits : Glisser-déposer · Rendez-vous récurrents et congés · Un agenda par praticien
- Repères : 1. Changer de vue · 2. Déplacer un rendez-vous · 3. Choisir le praticien affiché [à vérifier sur les captures de la version en ligne]
- Légende : L'agenda de la semaine. Données fictives.

**2. Consulter**
- H3 : La séance s'écrit pendant que le patient est là.
- Texte : Un formulaire structuré, enregistré au fil de la saisie, avec minuteur et schéma corporel face et dos pour noter les zones douloureuses. L'historique du patient reste à côté : traitements, allergies, antécédents, événements traumatiques et pathologies codées en CIM-10. Les médicaments viennent de la base publique BDPM, et Medisin vous signale les interactions et les allergies. En fin de séance, la facture et le patient suivant sont à un clic.
- Faits : Enregistrement au fil de la saisie · Médicaments BDPM et codes CIM-10 · Alertes d'interactions et d'allergies
- Repères : 1. Motif et notes · 2. Schéma corporel · 3. Alerte d'interaction
- Légende : Le dossier d'un patient pendant la séance. Données fictives.

**3. Facturer**
- H3 : Une facture par séance, juste et en règle.
- Texte : La facture part de la séance. Paiement en plusieurs fois ou partiel, numérotation continue, PDF, impression ou envoi par e-mail au patient ; ses réponses arrivent dans la boîte du cabinet. Une facture émise ne se modifie plus : on la corrige par un avoir, comme le veut la règle.
- Faits : PDF, impression, e-mail · Paiements partiels ou fractionnés · Avoirs et numérotation sans trou
- Repères : 1. Créer depuis la séance · 2. Enregistrer un paiement · 3. Émettre un avoir
- Légende : Factures et paiements. Données fictives.

**4. Piloter**
- H3 : Votre activité, lisible d'un coup d'œil.
- Texte : Chiffre d'affaires et tendances comparées, patients qui risquent de ne pas revenir, qui vous recommande, taux de remplissage, annulations et rendez-vous non honorés. Le tableau de bord s'organise comme vous le souhaitez. Chaque praticien voit ses chiffres ; l'administrateur et le comptable voient ceux du cabinet.
- Faits : Tendances comparées · Annulations et rendez-vous non honorés · Tableau de bord personnalisable
- Repères : 1. Chiffre d'affaires · 2. Patients à relancer · 3. Réorganiser le tableau de bord
- Légende : Statistiques du cabinet. Données fictives.
- Ne pas écrire « exportez chaque vue » : l'écran Statistiques n'a pas d'export en ligne en v1 (STA-170).

**5. Travailler à plusieurs**
- H3 : Tout le cabinet, chacun à sa place.
- Texte : Praticiens, remplaçants, secrétaire et comptable travaillent dans le même cabinet, chacun avec son compte. Un praticien ne voit que ses consultations et le dossier médical de ses patients ; la secrétaire gère l'agenda, les patients et la facturation sans accès aux notes cliniques ; le comptable consulte la facturation. L'accès d'un remplaçant peut être limité à ses dates.
- Faits : Rôles par compte · Accès d'un remplaçant limité dans le temps · Notes cliniques réservées au praticien
- Repères : 1. Inviter un membre · 2. Choisir son rôle · 3. Dates de validité d'un remplaçant
- Légende : Les membres du cabinet. Données fictives.
- Sources : `intent.md` G-16, `accounts-permissions.md`, `web-platform.md` WEB-043, WEB-044, WEB-047. Nombre de comptes inclus dans l'abonnement [à confirmer, §0.3].

### 6.6 Et autour de la séance

- **H2** : Et tout ce qui entoure la séance.

| Titre | Phrase |
|---|---|
| Documents | Courriers reçus, résultats, radios : rangés dans le dossier du patient, par dossiers, catégories et étiquettes, avec recherche dans le texte. PDF et images jusqu'à 20 Mo. (WEB-084, WEB-086) |
| Courriers | Lettre d'adressage, attestation de présence ou courrier libre, sur votre papier à en-tête, rédigés depuis la séance, puis enregistrés dans le dossier, imprimés ou envoyés. (`web-api.md` §4.7) |
| Factures par e-mail | Envoyées depuis Medisin au patient ; s'il répond, sa réponse arrive à l'adresse de votre cabinet. (WEB-093) [lien d'avis Google : présence en ligne à confirmer] |
| Recherche et raccourcis | Retrouvez un patient en quelques touches, avec ou sans accents. Palette de commandes (Ctrl+K), onglets, deux fiches côte à côte. [disponibilité en ligne de la palette et de la vue partagée à vérifier] |
| Rappels pour vous | Rendez-vous à venir et tâches du jour s'affichent dans Medisin ; chaque membre a sa propre liste de tâches. (COM-120, COM-123) |
| Import et export | Importez vos patients et vos rendez-vous depuis un fichier CSV, y compris l'export de Perfactive. Exportez les données du cabinet quand vous le souhaitez. [export : à vérifier dans le produit ; source trouvée : WEB-131, API-148] |
| Mode anonyme | Masque les noms des patients à l'écran, pour une démonstration ou une formation. (CAL-008) |
| Français et anglais | L'interface existe dans les deux langues. [à vérifier dans la version en ligne] |

Retirés par rapport à la v1, car absents de la version en ligne (`WEB_CAPABILITIES`) : rendez-vous Doctolib, application téléphone, photos du téléphone par QR code, sauvegardes dans un dossier de votre choix, envoi depuis votre propre adresse Gmail.

### 6.7 Sécurité et hébergement (bande evergreen)

- **H2** : Vos dossiers en ligne, sous bonne garde.
- **Chapeau** : Plus de sauvegarde à penser, plus de disque à surveiller. Voici comment Medisin protège les dossiers de votre cabinet, règle par règle. (PD-6)

| Carte | Texte | Source |
|---|---|---|
| Double authentification à chaque connexion | Chaque compte se connecte avec un mot de passe et un code à six chiffres d'une application d'authentification. Dix codes de secours vous sont remis une fois. | `accounts-permissions.md` ACC-043, ACC-048 ; `web-platform.md` WEB-069, WEB-070. **[à vérifier dans le produit]** |
| Chacun voit ce qu'il doit voir | Un praticien ne voit que ses consultations et le dossier de ses patients. La secrétaire n'a pas accès aux notes cliniques. L'administrateur gère le cabinet sans voir les dossiers médicaux. | `intent.md` G-16 ; WEB-044, WEB-047 |
| Chaque accès est tracé | Chaque lecture et chaque modification d'un dossier médical est inscrite dans un journal qui ne peut être ni modifié ni effacé. | `intent.md` (« Privacy and health data ») ; WEB-102, WEB-103, WEB-110 |
| Hébergé à Paris, chiffré | Données hébergées dans la région de Paris d'Amazon Web Services, chiffrées sur les disques et pendant le transport. | région `eu-west-3` (`infra/app/providers.tf`), volume chiffré (`infra/app/storage.tf`, `encrypted = true`), documents chiffrés par clé KMS (`storage.tf`, SSE-KMS), HTTPS seul avec HSTS (WEB-001, WEB-136). **[à vérifier dans le produit : constaté sur l'environnement de démonstration seulement]** |

- **Lien** : Comment nous protégeons vos données
- **Ne pas écrire** : « certifié HDS », « hébergement HDS », « conforme RGPD », « aucune perte de données », « sécurité de niveau bancaire » (§0.5, §6.16).

### 6.8 Tarif

- **H2** : Un prix affiché : 29 € HT par mois.
- **Chapeau** : Pas de démo pour connaître le prix, pas de module à ajouter. Essayez 30 jours, puis décidez. (PD-3, PD-7)
- **Carte (unique)**
  - Prix : **29 € HT** / mois [unité : par cabinet, par praticien ou par compte, à confirmer] · soit {montant} € TTC [à confirmer, taux de TVA]
  - Essai : 30 jours d'essai complet, sans carte bancaire.
  - Inclus (fonctions vérifiées dans les specs de la version en ligne) :
    - Agenda, dossier patient, séance, facturation et avoirs, statistiques, documents et courriers (`web-api.md` §4)
    - Bases de médicaments BDPM et codes CIM-10, avec alertes d'interactions et d'allergies (`intent.md` G-4, base de référence du serveur WEB-016)
    - Plusieurs comptes avec rôles : praticien, remplaçant, secrétaire, comptable, administrateur [nombre de comptes inclus à confirmer] (G-16)
    - Import CSV (patients, rendez-vous, Perfactive) et export du cabinet [export : à vérifier dans le produit] (`import-export.md`, API-148)
    - Double authentification pour chaque compte [à vérifier dans le produit] (ACC-043)
    - Hébergement à Paris, sauvegardes quotidiennes [à vérifier dans le produit ; sauvegardes à confirmer pour la production] (`infra/app`)
    - Évolutions du logiciel, sans rien installer [à confirmer comme engagement contractuel] (PD-4)
    - Support par e-mail, en français [à confirmer : inclus ; délai à fournir] (PD-7)
  - CTA : **Essayer 30 jours gratuitement**
  - Sous le CTA : Sans carte bancaire. [engagement et résiliation : à confirmer, §0.3]
- **Note de comparaison** [à décider ; optionnelle] (PD-1, règle §0.5) : « Pour comparer : l'agenda Doctolib est facturé {montant} € HT par mois avec engagement (tarif public relevé le {date}). Medisin ne propose pas de prise de rendez-vous en ligne pour vos patients. » Montant et date [à fournir], même base HT que le prix Medisin.
- **Après l'essai** : [à confirmer, §0.3 : passage à l'abonnement, sort du cabinet sans abonnement, durée de conservation et export des données]
### 6.9 Changer de logiciel

- **H2** : Vous avez déjà un logiciel ? Vos patients vous suivent.
- **Chapeau** : Rien à installer, rien à mettre à jour sur votre poste. Medisin importe vos patients et vos rendez-vous depuis un fichier CSV, y compris l'export de Perfactive. (PD-4)
- **Étapes**
  1. Exportez vos patients (et vos rendez-vous) en CSV depuis votre logiciel actuel.
  2. Importez le fichier dans Medisin : un aperçu vous montre ce qui sera créé avant de valider.
  3. Repérez les éventuels doublons et fusionnez-les sans rien perdre, puis commencez votre journée.
- Sources : `import-export.md` (CSV patients, CSV rendez-vous, fichier JSON, export Perfactive ; aperçu avant import ; annulation d'un import). En ligne, l'import est réservé aux comptes autorisés et demande une double authentification récente (API-149).
- **Encadré accompagnement** [à confirmer : « Migration offerte » figure sur le site actuel ; à maintenir seulement si le service est réellement assuré et gratuit, avec son périmètre (patients, historique, factures ?). Sinon, ne rien écrire sur le prix de la migration (PD-4).]
- **CTA** : Voir comment importer

### 6.10 Pourquoi ce logiciel

- **H2** : Écrit par un ostéopathe, pour son propre cabinet.
- **Texte** [proposition à réécrire et signer par le fondateur ; la version actuelle du site parle de « payé une fois » et n'est plus utilisable] : « Je voulais un logiciel complet pour mon cabinet, dont je pouvais lire le prix sans prendre rendez-vous avec un commercial, et que je pouvais ouvrir ailleurs qu'au cabinet. Je ne l'ai pas trouvé, alors je l'ai construit. »
- **Signature** : [Prénom Nom], ostéopathe à [ville], installé depuis [année] [à fournir, avec photo]

### 6.11 FAQ

- **H2** : Vos questions, sans détour.

**Tarif et abonnement**
1. **Faut-il installer quelque chose ?** — Non. Medisin s'utilise dans votre navigateur ; il n'y a rien à installer ni à mettre à jour de votre côté. [navigateurs pris en charge à confirmer]
2. **Combien coûte Medisin ?** — 29 € HT par mois [par cabinet, par praticien ou par compte : à confirmer], soit {montant} € TTC [à confirmer]. Le prix est affiché ici, sans démo à réserver. (PD-1, PD-3)
3. **Y a-t-il un engagement ?** — [à confirmer, §0.3 : engagement, préavis, résiliation]. (PD-1)
4. **Que se passe-t-il à la fin de l'essai ?** — [à confirmer, §0.3]. Formulation possible une fois validée : « Sans abonnement, votre cabinet reste consultable en lecture pendant {durée} et vous pouvez exporter vos données. »

**Sécurité et données**

5. **Où sont hébergées mes données ?** — Dans la région de Paris d'Amazon Web Services. [à vérifier dans le produit ; source : `infra/app/providers.tf`, `eu-west-3`]
6. **Comment mes dossiers sont-ils protégés ?** — Double authentification pour chaque compte [à vérifier dans le produit], accès limité selon le rôle, journal de chaque accès aux dossiers médicaux, chiffrement pendant le transport et sur les disques. Le détail, source par source, est sur la page Vos données. (PD-6)
7. **Puis-je récupérer mes données ?** — Oui : un administrateur du cabinet peut exporter les données à tout moment [à vérifier dans le produit ; formats à confirmer]. Sort des données en fin d'abonnement [à confirmer, CGV]. (PD-6)

**Fonctionnalités et accès**

8. **Comment récupérer les données de mon ancien logiciel ?** — Exportez vos patients et vos rendez-vous en CSV depuis votre logiciel actuel, puis importez-les dans Medisin. L'export de Perfactive est reconnu directement. [accompagnement à la migration : à confirmer] (PD-4)
9. **Peut-on travailler à plusieurs ?** — Oui. Chaque membre du cabinet a son compte et son rôle : praticien, remplaçant, secrétaire, comptable, administrateur. Chacun ne voit que ce qui le concerne. [nombre de comptes inclus à confirmer]
10. **Medisin fonctionne-t-il avec Doctolib ?** — Pas dans la version en ligne : Medisin ne se synchronise pas avec Doctolib et ne propose pas de prise de rendez-vous en ligne pour vos patients. Il réunit en revanche agenda, dossier, séance et facturation dans un seul logiciel. [évolution prévue à confirmer] (PD-2)
11. **Puis-je l'utiliser hors du cabinet, sur téléphone ou tablette ?** — Medisin s'ouvre dans un navigateur, où que vous soyez, avec votre double authentification. [usage sur téléphone et tablette à vérifier dans le produit ; pas d'application à télécharger] (PD-5)
12. **Faut-il une connexion Internet ?** — Oui, Medisin est un logiciel en ligne.
13. **Le support est-il payant ?** — [à confirmer : réponse attendue « Non, il est compris dans l'abonnement »]. Il n'y a pas de module payant à ajouter. (PD-7)
14. **Vais-je recevoir une facture pour mon abonnement ?** — Oui, une facture vous est adressée chaque mois. [à confirmer]
15. **Est-ce conforme au RGPD ?** — Medisin vous donne des outils utiles à votre conformité : accès par rôle, double authentification, journal des accès, export des données. Votre conformité dépend aussi de votre organisation. Information générale, pas un conseil juridique. [contrat de sous-traitance (article 28 du RGPD) à fournir]

Questions à **ne pas publier** tant que la réponse n'est pas prouvée : « Êtes-vous certifié HDS ? » (aucune preuve, `deploy/README.md` : « pas de HDS ») ; TVA et mention d'exonération sur les factures du praticien (le logiciel ne calcule pas de TVA ; mention à vérifier par un expert-comptable) ; export pour la déclaration 2035 (absent).

### 6.12 CTA final et formulaire

- **H2** : Essayez-le 30 jours sur votre propre agenda.
- **Texte** : Rien à installer, pas de carte bancaire, pas de démo commerciale. 29 € HT par mois ensuite, si vous continuez. (PD-3)
- **Labels** : Votre e-mail professionnel · Prénom et nom · Nom du cabinet [champs à décider, §4.7]
- **Placeholder (e-mail)** : prenom@cabinet.fr
- **Bouton** : Demander mon accès
- **Mention** : Nous ouvrons votre cabinet d'essai et vous envoyons un lien d'activation [délai à confirmer]. Désinscription en un clic. Voir notre politique de confidentialité.
- **Envoi en cours** : Envoi…
- **Succès** : C'est noté. Le lien d'activation arrivera à l'adresse {e-mail} [délai à confirmer]. Rien reçu ? Regardez dans les indésirables.
- **Erreur de saisie** : Cette adresse e-mail semble incomplète.
- **Erreur serveur** : L'envoi n'a pas abouti. Réessayez, ou écrivez-nous à {e-mail de contact}.

Si une inscription en ligne immédiate est développée [à décider, §0.2], le bouton devient « Créer mon cabinet » et la mention « vous recevez un lien d'activation par e-mail ».

Page `/essai/merci` : H1 « Votre cabinet d'essai est en préparation. » · étapes (séquence réelle de la version en ligne) :
1. Ouvrez l'e-mail d'activation. Le lien est valable 48 heures. (WEB-075)
2. Choisissez votre mot de passe.
3. Activez la double authentification avec une application d'authentification sur votre téléphone, puis gardez en lieu sûr vos dix codes de secours : ils ne s'affichent qu'une fois. (ACC-043, ACC-048) [à vérifier dans le produit]
4. Importez vos patients ou créez le premier, puis invitez les membres de votre cabinet.
· Lien : Lire la FAQ. **Aucune étape d'installation.**

### 6.13 Pied de page

- Accroche sous le logo : Le logiciel en ligne des cabinets d'ostéopathie. 29 € HT par mois.
- **Produit** : Fonctionnalités · Tarif · Essai gratuit · Nouveautés · Se connecter
- **Ressources** : FAQ · Changer de logiciel · Vos données
- **Entreprise** : À propos · Contact
- **Légal** : Mentions légales · CGV · Confidentialité
- Ligne basse : © 2026 Medisin · [raison sociale à fournir]

### 6.14 Page Fonctionnalités (titres)

- H1 : Tout le cabinet, dans un seul logiciel en ligne.
- Chapeau : Medisin couvre la journée d'un cabinet d'ostéopathie, du rendez-vous à la facture, sans module à ajouter et sans rien installer. (PD-2, PD-7)
- Chapitres (H2) : Agenda · Dossier patient · Séance · Facturation et paiements · Statistiques · Documents et courriers · Travailler à plusieurs · Import et export
- Encadré (H3) : Ce que Medisin ne fait pas — Prise de rendez-vous en ligne par vos patients, synchronisation avec Doctolib, application téléphone, rappels automatiques des factures impayées. (§0.2)
- CTA final : Essayer 30 jours gratuitement

### 6.15 Page Vos données (titres)

- H1 : Vos données : où elles sont, qui les voit, comment elles sont protégées.
- Chapeau : Chaque règle ci-dessous correspond à ce que fait le logiciel. Ce qui n'est pas encore prouvé n'y figure pas.
- H2 et contenu attendu :
  - **Où sont vos données** : région de Paris d'AWS [à vérifier dans le produit ; `infra/app/providers.tf`]. Sous-traitants [à fournir].
  - **Se connecter en sécurité** : double authentification obligatoire (code à 6 chiffres, 10 codes de secours) [à vérifier dans le produit] ; session fermée après 30 minutes d'inactivité et 12 heures au plus (WEB-073) ; double authentification redemandée pour les actions sensibles : export, import, gestion des membres (WEB-076).
  - **Qui voit quoi** : rôles et visibilité (G-16, WEB-044, WEB-047). Un cabinet ne voit jamais les données d'un autre (WEB-036, WEB-038).
  - **Traçabilité** : journal des accès et des modifications, non modifiable, conservé (WEB-102, WEB-103, WEB-162).
  - **Chiffrement** : HTTPS seul (WEB-001, WEB-136) ; disques et documents chiffrés (`infra/app/storage.tf`) [à vérifier dans le produit].
  - **Sauvegardes** : instantané quotidien des bases, 7 jours conservés (`infra/app/storage.tf`, `variables.tf`) [à confirmer pour la production]. (PD-6)
  - **Ce qui sort de la plateforme** : uniquement les e-mails qu'un membre envoie (factures, courriers) et l'adresse postale, sans nom de patient, envoyée au service public d'adresses pour la vérifier ; aucun outil d'analyse ni de traçage dans le logiciel (WEB-004, WEB-134).
  - **Récupérer vos données** : export du cabinet par un administrateur (WEB-131) [à vérifier dans le produit] ; en fin d'abonnement [à confirmer, CGV].
  - **Certifications** : aucune revendiquée à ce jour [à confirmer ; ne pas écrire HDS sans certificat].
  - Avertissement : information générale, pas un conseil juridique.

### 6.16 Affirmations à retirer ou à faire valider

Vérification faite contre les specs (`intent/specs/*.md`), le code (`src/api/capabilities.tsx`) et l'infrastructure (`infra/app`, `deploy/README.md`) du monorepo. Concerne le site actuel **et** la v1 de ce brief.

| Affirmation | Ce que fait le produit en ligne | Action |
|---|---|---|
| « Payé une fois », « Sans abonnement. Jamais. », « 499 € », « aucun prélèvement mensuel » (site actuel, brief v1) | offre = abonnement à 29 € HT par mois | **retirer** partout ; prix = `PRICE_MONTHLY_HT` + « HT » |
| « Mises à jour à vie incluses », clé de licence, licence, lecture seule à l'expiration | la version en ligne n'a ni licence ni mises à jour à installer (`license: false`, `updates: false`) | **retirer** ; parler d'évolutions incluses [à confirmer] |
| « Le Calcul », « ≈ 3 000 € », « ~25 €/mois », « ≈ 2 500 € », « vous économisez » | chiffres inventés ; argument contraire à l'offre | **retirer** (section, composant, mesure) |
| « Moins cher » (toute formulation générale) | concurrents directs moins chers (§0.5) | **interdit** ; comparaison avec Doctolib seulement, même base, datée |
| « Remplace Doctolib » | pas de prise de rendez-vous en ligne pour les patients, pas de synchronisation Doctolib en ligne | **interdit** (PD-2) |
| « Windows, macOS », installeurs, « Télécharger », « Installez » | logiciel dans le navigateur | **retirer** |
| « Mode hors-ligne », « fonctionne sans Internet », « aucun cloud », « vos données restent chez vous / sur votre ordinateur » | logiciel en ligne, données sur les serveurs de la plateforme | **retirer** |
| « Certifié HDS », « hébergement HDS », « infrastructure certifiée HDS » | `deploy/README.md` : « pas de HDS » ; aucune attestation fournie | **interdit** tant qu'aucune preuve n'est fournie [à confirmer] |
| « Conforme RGPD », « sécurité bancaire », « zéro perte de données » | aucune preuve ; seules les mesures du §6.7 et du §6.15 sont prouvées | **retirer** |
| « Rappels SMS & e-mail automatiques » | aucun rappel envoyé aux patients, SMS exclu ; en ligne, pas de rappel automatique des impayés (COM-001) | **retirer** ; « Rappels pour vous » (§6.6) |
| « Jusqu'à 5 postes » | en ligne : plusieurs comptes avec rôles ; nombre inclus non fixé | **retirer** ; « Travailler à plusieurs » [nombre à confirmer] |
| « Google Drive (chiffré) », « sauvegardes dans le dossier de votre choix » | sauvegardes locales désactivées en ligne (`backups: false`) | **retirer** ; sauvegardes côté plateforme [à confirmer pour la production] |
| Rendez-vous Doctolib, application téléphone, photos par QR code, envoi par Gmail | désactivés en ligne (`doctolib`, `phoneSync`, `mobileUpload`, `smtpConfig` à `false`) | **retirer** du copy SaaS |
| « Bases BDPM et CIM-10 hors ligne », « correcteur hors ligne » | bases de référence servies par le serveur (WEB-016) | retirer « hors ligne » |
| « Vos créneaux libres repérés », « Détectés automatiquement chaque semaine » | rien d'hebdomadaire | **retirer** [suggestion de créneaux en ligne à vérifier] |
| « Étiquettes & filtres patients » | filtres patients oui ; étiquettes seulement sur les documents | « Filtres patients » |
| « TVA gérée » | pas de calcul de TVA | **retirer** |
| « Export prêt pour votre comptable (2035) » ; « chaque vue s'exporte » | absent ; pas d'export sur l'écran Statistiques en ligne (STA-170) | **retirer** ; export du cabinet [à vérifier dans le produit] |
| « Modèles de documents » | courriers types (adressage, attestation, libre) | « Courriers sur votre papier à en-tête » |
| « Taux de no-show 4 % » | la statistique existe ; le chiffre est inventé | **retirer** le chiffre |
| « 1 mois gratuit », « sans compte » | 30 jours ; un compte est créé à l'activation | « 30 jours d'essai complet, sans carte bancaire » |
| « Migration de vos données offerte » | service humain, invérifiable dans le code | [à confirmer] (PD-4) |
| « Hébergé à Paris », « double authentification », « sur mobile », « export » | sources trouvées (§6.7, §6.15) | conserver avec **[à vérifier dans le produit]** jusqu'au constat |

---
## 7. Annexes

### 7.1 Checklist développeur (ordre conseillé)

0. **Prérequis produit, côté fondateur, avant toute mise en ligne** (§0.2, §0.3) : environnement de production public et adresse de l'application pour « Se connecter » [à fournir] ; circuit d'ouverture des cabinets d'essai (manuel ou inscription en ligne) [à décider] ; facturation de l'abonnement [à fournir, absente du code] ; envoi d'e-mails sorti du mode « sandbox » ; conditions d'abonnement (unité, TTC, engagement, résiliation, fin d'essai) [à confirmer] ; constat dans le produit des points marqués [à vérifier dans le produit].
1. Brancher le formulaire de demande d'essai sur un vrai circuit avant toute chose (§1.8.1, §4.7).
2. Créer `src/layouts/Base.astro` (head, SEO, polices, en-tête, pied), `src/styles/tokens.css` (§4.2–4.8) et `src/content/` (textes, FAQ, étapes de la visite guidée en données typées ; constantes `BRAND_NAME`, `PRICE_MONTHLY_HT`, `TRIAL_DAYS` ; une seule source pour l'affichage et le JSON-LD).
3. Composants : `Header`, `MobileMenu`, `Button`, `ProductShot`, `ProofCard`, `CapabilityList`, `GuidedTour`, `PricingCard`, `TrialForm`, `Faq`, `Footer`, `Badge`, `Section`. Le composant `Calcul` de la v1 n'est pas créé.
4. Polices auto-hébergées (Space Grotesk 500/600, Inter variable, Space Mono 400/700), sous-ensemble latin, `font-display: swap`, préchargement de Space Grotesk 500 et Inter seulement.
5. Captures refaites **depuis la version en ligne** et passées par `<Picture>` (hero, 5 étapes de la visite, chapitres de `/fonctionnalites`) ; vrai favicon (pictogramme du logo) ; image OG 1200 × 630.
6. `site` dans `astro.config.mjs`, `@astrojs/sitemap`, `robots.txt`, canonical et OG par page, JSON-LD `Organization`, `WebApplication` avec `UnitPriceSpecification` mensuelle hors taxes (§6.1), `FAQPage` complet.
7. Pages légales avant mise en ligne, dont des CGV d'abonnement.
8. Relecture des règles de copy (§0.5) : chaque « 29 € » suivi de « HT » ; aucun « moins cher » ; aucune mention HDS ou certification ; aucune trace du vocabulaire de l'application de bureau (installer, licence, hors ligne).
9. Audit `impeccable` (critique + audit + polish) sur chaque page, captures en 375, 768, 1280 et 1440 px ; test clavier et lecteur d'écran de la visite guidée.

### 7.2 Budgets

| Mesure | Cible |
|---|---|
| LCP (4G, mobile médian) | < 1,8 s |
| CLS | < 0,05 |
| INP | < 150 ms |
| JS total par page | < 15 Ko (gzip) |
| Polices | ≤ 4 fichiers, ≤ 140 Ko |
| Poids de la landing | < 900 Ko au premier chargement |
| Lighthouse | ≥ 95 sur les quatre axes |
| Contrastes | AA partout (4,5:1 texte, 3:1 grands titres et composants) |

### 7.3 Mesure d'audience

Sans cookie tiers ni bannière si possible (outil auto-hébergé ou exempté de consentement selon la CNIL) [à décider]. Événements : clic CTA (emplacement), envoi du formulaire (succès / erreur), visite guidée (étapes vues, dernière étape atteinte, clic sur un repère), ouverture de question FAQ, clic sur « Se connecter ».

### 7.4 Sources consultées

- Dépôt `oesto/osteolocal-site` : `src/pages/index.astro`, `package.json`, `astro.config.mjs`, `public/`, historique (`17422c9`, `ba4b2ab`, `b25b83c`).
- Monorepo `oesto/osteo-electron` (lecture seule), v2 : `intent/intent.md` (G-15, G-16, contraintes « Hosted web platform » et « Privacy and health data », non-goals) ; specs `web-platform.md`, `web-api.md`, `accounts-permissions.md`, `comms-notifications.md`, `import-export.md`, `statistics-dashboard.md`, `calendar-appointments.md` ; `src/api/capabilities.tsx` (`WEB_CAPABILITIES`) ; `apps/web/index.html`, `apps/web/src/main.tsx` ; `infra/app/providers.tf`, `storage.tf`, `variables.tf`, `kms.tf` ; `deploy/README.md`.
- Monorepo, v1 : `intent/specs/licensing-updates.md` et autres specs, `src/renderer/index.css`, `design/osteo-design-analysis.md`, `.design_ref_meridian.html`, `package.json`, `skills-lock.json`, `.claude/skills/*`.
- Skills : `frontend-design` (plugin officiel Claude Code), `impeccable`, `taste-skill` (`Leonxlnx/taste-skill`).
- Web : https://docs.astro.build/en/guides/view-transitions/ · https://docs.astro.build/en/reference/modules/astro-transitions/ · https://docs.astro.build/en/reference/experimental-flags/fonts/ · https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ · https://caniuse.com/wf-scroll-driven-animations · https://claude.com/blog/improving-frontend-design-through-skills
