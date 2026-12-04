# Brief design — refonte du site vitrine et de la landing page

Projet : `osteolocal-site` (Astro) · Destinataire : Commando Vitrine · Dev · Date : 4 décembre 2026
Statut : livrable de conception. Aucun code applicatif n'a été modifié pour le produire.

Conventions de ce document :
- **[à fournir]** : contenu ou preuve qui n'existe pas encore (photo, chiffre, témoignage). Ne rien inventer à la place.
- **[à confirmer]** : affirmation plausible mais non prouvée par le dépôt produit ; le fondateur valide avant mise en ligne.
- **[à décider]** : choix de positionnement qui revient au fondateur ; le brief donne une recommandation.
- Les sources « produit » citées sont dans le monorepo `oesto/osteo-electron` : `intent/intent.md` et `intent/specs/*.md` (source de vérité du comportement), `src/renderer/index.css` (tokens de l'app).

---

## Table des matières

0. [Décisions préalables](#0-décisions-préalables)
1. [État actuel du site](#1-état-actuel-du-site)
2. [Skills et outils de design retenus](#2-skills-et-outils-de-design-retenus)
3. [Veille design existante](#3-veille-design-existante)
4. [Direction artistique](#4-direction-artistique)
5. [Structure : landing et pages du site](#5-structure--landing-et-pages-du-site)
6. [Copy principal en français](#6-copy-principal-en-français)
7. [Annexes : checklist développeur, budgets, sources](#7-annexes)

---

## 0. Décisions préalables

Trois points bloquent une partie de la copy. Le brief avance avec une recommandation pour chacun ; le développeur doit isoler ces valeurs (constantes de contenu) pour pouvoir les changer en une ligne.

### 0.1 Nom de la marque [à décider]

| Où | Nom affiché |
|---|---|
| Site actuel (`index.astro`, titre, logo, e-mail `bonjour@medisin.fr`) | **Medisin** |
| Application livrée (`package.json` → `productName`, installeurs `Osteo Local-Setup-x.y.z`, `intent.md`, app mobile, texte d'appairage du téléphone) | **Osteo Local** |
| Titre de la fenêtre de l'app de bureau | « Osteopathy Management Software » |
| Logo de l'app (`BrandMark`), onboarding (« MEDISIN · CONFIGURATION »), écran de connexion web, adresses `hello@` / `no-reply@medisin.fr`, domaines de licence et de mise à jour | **Medisin** |
| Ancienne version du site (commit `17422c9`) | OsteoLocal |

Le produit est en cours de changement de nom. Un praticien qui télécharge « Medisin » et installe « Osteo Local » perd confiance au premier écran. **Recommandation : terminer le passage à Medisin dans l'app (installeur, titre de fenêtre, app mobile) avant la mise en ligne du site**, la direction étant déjà prise côté logo, e-mails et licences. Toute la copy de ce brief utilise **Medisin** ; la valeur est à centraliser dans une constante `BRAND_NAME`.

### 0.2 Offre vendue par le site [à décider]

Le produit existe sous deux formes (`intent.md`, G-15 et G-16) :
- **Application de bureau** : un praticien, une base locale, fonctionne sans Internet, licence payée une fois.
- **Version hébergée** : tout un cabinet dans le navigateur, hébergement HDS en France (AWS eu-west-3), comptes multiples avec rôles (praticien, remplaçant, secrétaire, comptable, admin), MFA obligatoire.

Le site actuel ne vend que la première et dit « aucun cloud ». Les deux promesses sont contradictoires sur une même page.
**Recommandation :** la landing vend l'application de bureau (message clair, preuve forte : « payé une fois, vos données chez vous »). La version hébergée n'est pas encore en vente libre : chaque cabinet est créé par l'éditeur, il n'y a ni inscription en ligne ni tarif public, et l'envoi d'e-mails est encore en mode test. Elle aura sa page dédiée `/cabinet`, publiée seulement quand son tarif et sa disponibilité seront arrêtés [à décider]. Formulation autorisée ce jour-là : « hébergé sur une infrastructure certifiée HDS » (et non « certifié HDS »). La landing n'emploie pas « aucun cloud, jamais », qui deviendrait faux ; elle dit « l'application de bureau fonctionne sans Internet et garde vos données sur votre ordinateur ».

### 0.3 Prix et conditions [à confirmer]

Le site affiche 499 € une fois, essai « 1 mois », « jusqu'à 5 postes », « mises à jour à vie ». L'ancienne version affichait 550 € et 3 mois d'essai. Le prix n'apparaît nulle part dans le dépôt produit. La spec de licence (`licensing-updates.md`) et le code disent :
- essai complet de **30 jours** sans compte (donc sans carte), puis 7 jours de décompte, puis **lecture seule** : lecture et export restent toujours possibles, rien n'est effacé ;
- une clé sans date d'expiration n'expire pas ; si les vérifications en ligne sont activées, la licence doit joindre le serveur au moins une fois tous les **30 jours**, sinon décompte puis lecture seule ;
- les mises à jour ne sont jamais réservées à une licence active et ne se téléchargent que si le praticien le choisit. « À vie » est donc un engagement commercial, pas une règle du logiciel ;
- des noms de **modules optionnels** existent, mais aucune fonction n'est bloquée aujourd'hui ;
- le logiciel ne compte pas les postes. Deux ordinateurs = deux bases séparées, **sans synchronisation** entre elles.

Voir §6.8 et §6.16 pour la formulation retenue et les points à faire valider.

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
- `operatingSystem: "Windows, macOS"` : exact (installeurs NSIS et DMG publiés, plus un AppImage Linux). Les installeurs **ne sont pas signés** : Windows SmartScreen et macOS Gatekeeper affichent un avertissement à l'installation, que le site doit expliquer (§6.11, §6.12).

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
8. Fonctionnalités réelles et différenciantes **absentes** du site : miroir de l'agenda Doctolib, application téléphone synchronisée sans cloud, courriers sur papier à en-tête, alertes d'interactions et d'allergies (BDPM, thésaurus ANSM), avoirs et numérotation sans trou, prévision de chiffre d'affaires (jours fériés et vacances scolaires), risque de perte de patients et carte des recommandations, photos du téléphone envoyées par QR code, palette de commandes et vue partagée, lecture seule sans perte à l'expiration de la licence.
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
| **`redesign-existing-projects`** (taste-skill) | Passe d'audit initiale, avant la première ligne de code | Il est fait pour « auditer, repérer les patterns génériques, monter en gamme sans casser le fonctionnel » : c'est notre cas (refonte d'un existant à conserver côté contenu et calculateur). |
| **`design-taste-frontend`** (taste-skill), **partiellement** | Interdits et contrôle pré-livraison seulement | Ses règles utiles : contraste des boutons, libellés de CTA sur une ligne, `min-h-[100dvh]` plutôt que `h-screen`, grille CSS plutôt que calculs flex, polices auto-hébergées. Ses prescriptions de stack (`next/font`, `'use client'`, `motion/react`) visent Next.js/React : **ne pas les appliquer** à Astro. Sa règle « Inter déconseillé par défaut » est écartée ici : Inter est la police de l'application, la continuité prime. |
| **CSS natif moderne** | Motion et mise en page | Scroll-driven animations (`animation-timeline: view()`) en amélioration progressive sous `@supports` ; `<details>` + `::details-content` / `interpolate-size` pour l'accordéon ; `@view-transition { navigation: auto; }` pour les transitions entre pages. Zéro dépendance, zéro JS. |
| **View Transitions natives (MPA)** | Transitions entre pages du site | Le site est multi-pages et statique : la transition de document native suffit. Le `<ClientRouter />` d'Astro (`astro:transitions`) est écarté (voir 2.2). |
| **API de polices d'Astro / `@font-face` auto-hébergé** | Chargement des polices | Supprime l'appel à Google Fonts (RGPD, rendu bloquant). Vérifier dans la doc Astro 7 si l'API `fonts` est stable ou encore derrière un flag ; sinon `@font-face` + fichiers `woff2` sous-ensemble latin dans `public/fonts/`. |
| **`astro:assets` (`<Picture>`)** | Captures produit | AVIF/WebP, `srcset`, dimensions explicites ⇒ LCP et CLS corrigés sans outil externe. |

### 2.2 Écartés

| Outil | Raison |
|---|---|
| **GSAP / ScrollTrigger** et **`gpt-taste`** (qui l'impose avec épinglages, empilements, « randomisation » de layout) | Mise en scène au scroll (pinning, scrub) contraire au ton calme et praticien ; poids JS injustifié pour un site statique ; la randomisation de layout empêche un système cohérent. |
| **Motion / Framer Motion** (`motion/react`) | Exige des îles React : ajouter un runtime React pour animer deux éléments est disproportionné. La version vanilla de Motion (`motion` → `animate()`) reste une **option de repli** si l'interpolation du calculateur dépasse ce que CSS + `requestAnimationFrame` font proprement ; à ne pas installer par défaut. |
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

**Idée directrice : « l'outil du praticien, pas le produit d'une plateforme ».** Le site doit avoir l'air d'un bel instrument de cabinet : net, calme, précis, sans artifice marketing. Il prolonge l'application (mêmes couleurs, mêmes polices) pour qu'à l'installation, le praticien reconnaisse immédiatement ce qu'il a vu.

- **Ce qu'on montre** : le vrai logiciel, en grand, avec des données fictives réalistes. Pas d'illustrations, pas de photos de banque d'images, pas de mains sur un dos.
- **Le seul moment spectaculaire** (règle « une seule audace ») : **le Calcul**, un grand registre comptable où l'abonnement s'additionne mois après mois pendant que le prix unique reste une ligne fixe. C'est l'argument central de la marque rendu tangible. Tout le reste de la page est volontairement sobre.
- **Ton** : vouvoiement ; phrases courtes ; verbes concrets du métier (planifier, consulter, facturer, relancer) ; aucun point d'exclamation ; aucun superlatif invérifiable (« le plus complet du marché », « 240+ fonctionnalités ») ; les limites sont dites franchement (essai de 30 jours, lecture seule à l'expiration). Le fondateur ostéopathe parle à ses pairs.
- **Ce qu'on s'interdit** (tells relevés §1.7) : sur-titres en capitales au-dessus de chaque titre ; chaînes « A · B · C » ; « → » collé aux libellés ; monospace pour des étiquettes ; coche verte devant chaque puce ; grille de cartes identiques ; fausses barres de fenêtre ; dégradés décoratifs ; fade-in sur chaque section ; chiffres ou témoignages non sourcés.

**Pourquoi pas autre chose :** le fond crème + serif + accent terracotta est le premier réflexe des pages générées et contredit l'app ; le noir + vert acide évoque un outil de développeur ; un bleu « santé » générique ferait disparaître la marque parmi les concurrents. L'evergreen profond + blanc + sable vient de l'app : c'est déjà la marque.

### 4.2 Palette (tokens)

Noms à reprendre tels quels dans `src/styles/tokens.css`. Les valeurs reprennent l'échelle de l'app (`--color-primary-*` de `index.css`) pour l'accent.

**Neutres (clair, thème par défaut)**

| Token | Hex | OKLCH | Usage | Contraste |
|---|---|---|---|---|
| `--color-canvas` | `#ffffff` | `oklch(100% 0 0)` | fond de page | — |
| `--color-sand-50` | `#f6f5f1` | `oklch(97.0% 0.005 95)` | section alternée | — |
| `--color-sand-100` | `#eeece7` | `oklch(94.3% 0.007 89)` | cartes de preuve, registre du Calcul (= sable de l'app) | encre : 15,1:1 |
| `--color-line` | `#e4e4e7` | `oklch(92.0% 0.004 286)` | filets, bordures de cartes | — |
| `--color-line-strong` | `#d4d4d8` | `oklch(87.1% 0.005 286)` | bordures de champs, bouton secondaire | — |
| `--color-ink-400` | `#8a8a93` | `oklch(63.6% 0.013 286)` | **décor uniquement** (icônes inactives) — jamais du texte | 3,4:1 |
| `--color-ink-500` | `#5c5c64` | `oklch(47.8% 0.013 286)` | texte tertiaire, légendes, notes | 6,6:1 sur blanc, 5,6:1 sur sable |
| `--color-ink-700` | `#3f3f46` | `oklch(37.0% 0.012 286)` | texte courant | 10,4:1 |
| `--color-ink-900` | `#17171c` | `oklch(20.7% 0.010 286)` | titres, bouton principal (= encre de l'app) | 17,9:1 |

**Accent evergreen (= `--color-primary-*` de l'app)**

| Token | Hex | OKLCH | Usage |
|---|---|---|---|
| `--color-evergreen-50` | `#e8f0ee` | `oklch(94.9% 0.009 180)` | fond d'état sélectionné, surlignage du « vous économisez » |
| `--color-evergreen-100` | `#caded9` | `oklch(88.4% 0.022 179)` | texte secondaire sur bande evergreen (8,8:1) |
| `--color-evergreen-200` | `#9cc2b9` | `oklch(78.4% 0.043 179)` | liens sur fond sombre (6,4:1 sur `#003c33`) |
| `--color-evergreen-300` | `#6ba498` | `oklch(67.6% 0.063 180)` | traits de graphique sur fond sombre |
| `--color-evergreen-500` | `#1a6557` | `oklch(45.8% 0.075 177)` | anneau de focus, liens de texte (6,9:1 sur blanc) |
| `--color-evergreen-700` | `#003c33` | `oklch(31.9% 0.058 179)` | **couleur signature** : bandes de marque, logo, montant Medisin du Calcul (12,4:1) |
| `--color-evergreen-800` | `#002f28` | `oklch(27.3% 0.050 180)` | survol sur bande |
| `--color-evergreen-900` | `#00241f` | `oklch(23.3% 0.042 182)` | pied de page |

**États**

| Token | Hex | OKLCH | Usage |
|---|---|---|---|
| `--color-cost` | `#b3412a` | `oklch(53.1% 0.153 33)` | montant de l'abonnement dans le Calcul uniquement (5,7:1 blanc, 4,8:1 sable) |
| `--color-success` | `#1a6557` | = evergreen-500 | confirmation de formulaire |
| `--color-success-bg` | `#e8f0ee` | = evergreen-50 | fond de confirmation |
| `--color-warning` | `#8a5a00` | `oklch(50.8% 0.108 73)` | avertissement (5,9:1) |
| `--color-warning-bg` | `#fbf3e2` | `oklch(96.6% 0.024 86)` | fond d'avertissement |
| `--color-error` | `#b3412a` | = cost | erreur de champ |
| `--color-error-bg` | `#fbeeea` | `oklch(95.8% 0.015 38)` | fond d'erreur |
| `--color-focus` | `#1a6557` | = evergreen-500 | anneau de focus 2 px, décalage 2 px |

Règle : l'evergreen structure (bandes, logo, valeurs positives) ; l'encre agit (boutons) ; le rouge brique n'apparaît que pour le coût de l'abonnement et les erreurs. Jamais plus de **deux bandes evergreen** par page.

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
| Chiffres | **Space Mono** | 400, 700 | **Uniquement pour des nombres** (prix, montants, durées, compteur du Calcul), comme dans l'app. Jamais pour des étiquettes ou des sur-titres. |

Réglages : `font-feature-settings: "ss01"` sur Inter (a simple), `font-variant-numeric: tabular-nums` sur tout montant en Inter ; `text-wrap: balance` sur les titres, `text-wrap: pretty` sur les paragraphes ; espaces fines insécables avant `: ; ? !` et dans `499 €` (`&#8239;`).

**Échelle** (fluide, racine 16 px ; corps de texte 17 px)

| Token | Police | Taille | Interligne | Approche | Usage |
|---|---|---|---|---|---|
| `--type-display` | Space Grotesk 500 | `clamp(2.75rem, 1.6rem + 4.6vw, 5.5rem)` (44 → 88 px) | 1.0 | −0.035em | H1 de la landing |
| `--type-h1` | Space Grotesk 500 | `clamp(2.25rem, 1.5rem + 3vw, 3.75rem)` (36 → 60) | 1.04 | −0.03em | H1 des pages intérieures, titre du Calcul |
| `--type-h2` | Space Grotesk 500 | `clamp(1.875rem, 1.4rem + 1.9vw, 2.875rem)` (30 → 46) | 1.08 | −0.025em | titres de section |
| `--type-h3` | Space Grotesk 500 | `clamp(1.375rem, 1.2rem + 0.7vw, 1.75rem)` (22 → 28) | 1.2 | −0.015em | sous-sections |
| `--type-h4` | Space Grotesk 500 | 1.1875rem (19) | 1.3 | −0.01em | titres de liste, questions FAQ |
| `--type-lead` | Inter 400 | `clamp(1.125rem, 1rem + 0.45vw, 1.3125rem)` (18 → 21) | 1.5 | −0.005em | chapeau sous un titre |
| `--type-body` | Inter 400 | 1.0625rem (17) | 1.6 | 0 | texte courant |
| `--type-small` | Inter 400 | 0.9375rem (15) | 1.5 | 0 | notes, pied de page |
| `--type-caption` | Inter 500 | 0.84375rem (13,5) | 1.45 | 0.005em | légendes de captures, mentions sous formulaire — **casse normale** |
| `--type-figure-xl` | Space Mono 700 | `clamp(2.5rem, 1.8rem + 3vw, 4rem)` (40 → 64) | 1.0 | −0.02em | prix, totaux du Calcul |
| `--type-figure` | Space Mono 400 | 1.125rem (18) | 1.3 | 0 | lignes du registre |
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
| Blocs « journée » | texte 5 colonnes / capture 7 colonnes, alternés ; empilés en mobile (texte puis capture) |
| Hauteur du premier écran | `min-height: 100dvh` interdit ; le hero est dimensionné par son contenu pour que la capture soit visible au-dessus de la ligne de flottaison dès 768 px de haut |

### 4.5 Espacements

Base 4 px. Tokens : `--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 24 · `--space-6` 32 · `--space-7` 48 · `--space-8` 64 · `--space-9` 96 · `--space-10` 128 · `--space-11` 160.

- Padding vertical de section : `--section-y: clamp(80px, 6vw + 40px, 144px)`.
- Titre → chapeau : `--space-4` ; chapeau → contenu : `--space-7` ; entre blocs « journée » : `--space-10`.
- Cartes : padding `--space-6` (32) desktop, `--space-5` (24) mobile.

### 4.6 Rayons, ombres, bordures

Le rayon croît avec la taille de l'objet (et non un rayon unique partout) :

| Token | Valeur | Usage |
|---|---|---|
| `--radius-xs` | 6 px | badges |
| `--radius-sm` | 10 px | champs, petites cartes |
| `--radius-md` | 16 px | cadres de capture, cartes du Calcul et du tarif |
| `--radius-lg` | 24 px | bandes evergreen en retrait (encadrées dans le conteneur) |
| `--radius-pill` | 999 px | boutons (comme dans l'app) |

Ombres : une seule, réservée aux captures produit, teintée evergreen :
`--shadow-frame: 0 1px 0 rgb(23 23 28 / .04), 0 32px 64px -32px rgb(0 36 31 / .28)`.
Aucune ombre sur les cartes : elles se distinguent par le fond sable ou un filet `1px solid var(--color-line)`. Sur fond sombre : `1px solid var(--dark-line)`.

### 4.7 Composants clés

**En-tête / navigation**
- Hauteur 64 px, collant, fond `rgb(255 255 255 / .88)` + `backdrop-filter: blur(12px)`, filet bas `--color-line` qui n'apparaît qu'après 8 px de défilement.
- Gauche : logo (pictogramme + nom). Centre : Fonctionnalités · Tarif · Vos données · FAQ (Inter 500, 15 px, `--color-ink-700`, lien actif souligné 2 px evergreen). Droite : bouton principal compact « Essai gratuit ».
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
- Uniquement pour des faits courts et utiles : systèmes (« Windows », « macOS »), « Inclus », « Module optionnel » [selon §0.3]. Jamais décoratifs.

**Le Calcul (composant signature)** — détaillé en §5.1, section 3.

**Formulaire d'essai**
- Champ e-mail avec `<label>` visible (« Votre e-mail professionnel »), hauteur 48 px, `--radius-sm`, bordure `--color-line-strong`, focus anneau evergreen.
- États : envoi (bouton désactivé + « Envoi… »), succès (le formulaire est remplacé par le message de confirmation **après** réponse du serveur), erreur (message sous le champ, en `--color-error`, `aria-live="polite"`).
- Mention sous le champ : finalité + lien vers la politique de confidentialité.
- Le branchement réel (service d'e-mail, liste, lien de téléchargement) est un prérequis de mise en ligne [à fournir : service retenu].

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
| `--dur-signature` | 700 ms | remplissage du Calcul |
| `--ease-out` | `cubic-bezier(.2, .8, .2, 1)` | entrées, ouvertures |
| `--ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | déplacements, compteurs |
| `--ease-in` | `cubic-bezier(.4, 0, 1, 1)` | sorties (rare) |

Ce qu'on anime :
1. **Chargement du hero (une fois)** : titre, chapeau, boutons, puis capture ; translation 16 px + opacité, décalage 60 ms, `--dur-enter`. CSS pur au chargement. Le contenu est visible sans JS.
2. **Le Calcul** : les lignes mensuelles de l'abonnement se remplissent avec le défilement (`animation-timeline: view()`, sous `@supports`) ; sans support, l'état final est affiché. Quand le praticien bouge le curseur, les totaux s'interpolent en 400 ms (`requestAnimationFrame`, `--ease-in-out`).
3. **Réponses à une action** : accordéon FAQ, menu mobile, bascule du formulaire en confirmation (fondu 200 ms).
4. **Transitions entre pages** : `@view-transition { navigation: auto; }` (fondu 200 ms) ; le logo et l'en-tête gardent un `view-transition-name` pour rester fixes.

Ce qu'on n'anime pas : sections, cartes au survol (pas de « lift »), icônes, arrière-plans, compteurs qui défilent tout seuls, parallaxe.

`prefers-reduced-motion: reduce` : toutes les translations, mises à l'échelle et animations liées au défilement sont supprimées ; les changements d'état restent instantanés ou en fondu ≤ 150 ms ; les totaux du Calcul s'affichent directement ; les view transitions sont désactivées (`@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }`).

### 4.9 Références d'inspiration

| Référence | URL | Ce qu'on en prend | Ce qu'on n'en prend pas |
|---|---|---|---|
| Linear | https://linear.app | titres serrés, captures produit dominantes, rythme vertical généreux | fond noir, effets de lumière |
| Vercel | https://vercel.com | grille stricte, sobriété des tokens, gris précis | ton développeur |
| Stripe | https://stripe.com | clarté du tarif, pages produit denses mais lisibles, liens contextuels | dégradés animés |
| Raycast | https://www.raycast.com | mise en scène des raccourcis clavier (utile pour la palette de commandes) | esthétique sombre et brillante |
| Things (Cultured Code) | https://culturedcode.com/things/ | calme, logiciel natif, **achat unique** assumé, pages produit sans emphase | illustrations |
| Obsidian | https://obsidian.md | discours « vos données vous appartiennent, en local » clair et sans jargon | densité communautaire |

Documentation technique : Astro View Transitions https://docs.astro.build/en/guides/view-transitions/ · Astro fonts https://docs.astro.build/en/reference/experimental-flags/fonts/ · Scroll-driven animations (WebKit) https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ · Support navigateurs https://caniuse.com/wf-scroll-driven-animations

---

## 5. Structure : landing et pages du site

### 5.1 Landing page (`/`)

| # | Section | Objectif | Contenu | Desktop | Mobile |
|---|---|---|---|---|---|
| 1 | **En-tête** | orienter, donner l'accès à l'essai partout | logo, 4 liens, CTA | rangée 64 px | logo + « Menu » + CTA compact |
| 2 | **Hero** | dire en 5 secondes quoi, pour qui, à quel prix | H1, chapeau, CTA principal + secondaire, ligne de conditions, capture de la **séance** (pas du tableau de bord) | texte à gauche sur 7 colonnes ; capture pleine largeur dessous, débordant dans la section 3 | texte, boutons empilés pleine largeur, capture recadrée sur la zone utile |
| 3 | **Le Calcul** (signature) | rendre l'argument économique tangible | registre : colonne « abonnement » mois par mois (curseur ou saisie du montant actuel) contre ligne fixe du prix unique ; total sur 5 et 10 ans ; note de méthode | fond `--color-sand-100`, deux colonnes : à gauche le registre (Space Mono), à droite le réglage et le résultat | registre réduit à 5 ans / 10 ans, réglage au-dessus |
| 4 | **Une journée au cabinet** | montrer que tout le métier est couvert, dans l'ordre réel d'une journée | 4 étapes numérotées (vraie séquence) : Planifier · Consulter · Facturer · Piloter. Chacune : titre, 2–3 phrases, 3 faits courts, capture | blocs alternés 5/7 colonnes | texte puis capture |
| 5 | **Et autour de la séance** | couvrir le reste sans grille de vignettes | liste en 2 colonnes, rangées à filets : Doctolib, téléphone, documents, courriers, recherche et raccourcis, sauvegardes, mode anonyme, langues | 2 colonnes | 1 colonne |
| 6 | **Vos données** (bande evergreen 1/2) | lever l'objection « et si je perds tout ? » | 4 cartes de preuve sur fond sombre : sur votre ordinateur · sauvegardes sous votre contrôle · rien ne part sans votre accord · jamais bloqué hors de vos dossiers ; lien vers `/vos-donnees` | titre à gauche, 2 × 2 cartes à droite | empilé |
| 7 | **Tarif** | conclure l'argument prix | titre centré, une carte unique : prix, ce qui est inclus, conditions de licence en clair, CTA ; à côté, rappel du résultat du Calcul | carte 6 colonnes centrée + note | pleine largeur |
| 8 | **Changer de logiciel** | lever l'objection de la migration | ce qui s'importe, comment, ce que nous faisons pour vous [à confirmer] ; 3 étapes (vraie séquence) | texte + liste d'étapes | empilé |
| 9 | **Pourquoi ce logiciel** | preuve humaine | texte du fondateur signé, **nom, photo, ville, année d'installation** [à fournir] | portrait 4 colonnes + texte 8 | portrait au-dessus |
| 10 | **FAQ** | répondre aux freins restants | 8–12 questions (§6.11) | colonne de 720 px | idem |
| 11 | **CTA final** (bande evergreen 2/2) | convertir | titre, phrase, formulaire e-mail, conditions | centré, 640 px | pleine largeur |
| 12 | **Pied de page** | navigation secondaire, légal | 4 colonnes | 4 colonnes | accordéons non ; colonnes empilées |

Section témoignages : **absente tant qu'il n'y a pas de témoignages réels** (nom, ville, accord écrit) [à fournir]. Quand ils existent : 2 à 3 citations courtes, insérées entre les sections 4 et 5, sans carrousel.

### 5.2 Pages du site vitrine

Navigation globale : **Fonctionnalités · Tarif · Vos données · FAQ** + CTA « Essai gratuit ». Pied de page : voir §6.13.

| Page | Route | Objectif | Structure |
|---|---|---|---|
| Accueil | `/` | convertir | §5.1 |
| Fonctionnalités | `/fonctionnalites` | détailler pour le praticien qui compare | hero court (H1 + chapeau) · sommaire ancré · 8 chapitres : Agenda · Dossier patient · Séance · Facturation · Statistiques · Documents et courriers · Doctolib · Téléphone · chacun : capture + liste de capacités · CTA final |
| Tarif | `/tarif` | lever tout doute sur le prix et la licence | prix et inclus · Le Calcul (composant réutilisé) · « Ce qui se passe après l'essai » (frise : essai 30 j → clé → mises à jour au choix ; si non renouvelé : lecture seule, jamais de perte) · modules optionnels [à décider] · FAQ tarif · CTA |
| Vos données | `/vos-donnees` | répondre aux questions de sécurité et RGPD | où sont les données · sauvegarde et restauration · chiffrement · ce qui sort de l'ordinateur et quand (liste exhaustive : e-mails de factures, références publiques, vérification de licence, rapports d'erreur sur consentement) · journal d'audit · mode anonyme · version hébergée HDS [selon §0.2] · avertissement « information générale, pas un conseil juridique » |
| Changer de logiciel | `/changer-de-logiciel` | rassurer sur la migration | formats importés · étapes · ce que nous faisons pour vous [à confirmer] · logiciels déjà migrés [à fournir, ne citer que des cas réels] · CTA |
| Essai gratuit | `/essai` | page de conversion autonome (cible des CTA et des campagnes) | H1, 3 conditions, formulaire, configuration requise [à confirmer], ce que contient l'e-mail · page de confirmation `/essai/merci` (étapes d'installation, lien direct si fourni) |
| FAQ | `/faq` | référence complète, SEO | questions groupées (Tarif et licence · Données · Installation · Fonctionnalités · Migration) en `<details>` ; JSON-LD complet |
| À propos | `/a-propos` | incarner la marque | l'histoire du fondateur, la promesse (payé une fois, données chez vous), contact [à fournir] |
| Cabinet en ligne | `/cabinet` | version hébergée multi-comptes | **non publiée** tant que §0.2 n'est pas tranché |
| Nouveautés | `/nouveautes` | prouver que le logiciel vit | liste datée des versions publiées [optionnel ; à alimenter depuis les notes de version réelles] |
| Contact | `/contact` | joindre un humain | e-mail, délai de réponse [à fournir], adresse légale |
| Mentions légales | `/mentions-legales` | obligation légale | éditeur, hébergeur, directeur de publication [à fournir] |
| CGV | `/cgv` | obligation légale | conditions de vente et de licence [à fournir, rédaction juridique] |
| Confidentialité | `/confidentialite` | RGPD du site (formulaire, mesure d'audience) | [à fournir] |
| Pages SEO | `/logiciel-osteopathe-sans-abonnement`, `/logiciel-osteopathe-paiement-unique` | capter la recherche | page éditoriale (H1 = requête, 600–900 mots utiles, Le Calcul, CTA). **Pas** de comparaison nominative avec des concurrents sans sources datées. La page « alternatives » du pied de page actuel est abandonnée. |
| 404 | `/404` | rattraper | phrase courte, liens Accueil / Fonctionnalités / Essai |

---

## 6. Copy principal en français

Toute la copy ci-dessous a été écrite à partir de `intent/intent.md` et des specs du monorepo. Les mentions entre crochets doivent être traitées avant publication. `Medisin` = valeur de `BRAND_NAME` (§0.1).

### 6.1 Métadonnées

- **Title (accueil)** : Medisin — le logiciel de cabinet pour ostéopathes, payé une fois
- **Meta description** : Agenda, dossier patient, séance, facturation et statistiques dans une application installée sur votre ordinateur. Vos données restent chez vous. Essai gratuit de 30 jours, sans carte bancaire.
- **OG title** : Le logiciel de votre cabinet. Payé une fois.
- **OG description** : Tout le cabinet dans une application qui fonctionne sans Internet. Essai gratuit de 30 jours.

### 6.2 En-tête

- Liens : Fonctionnalités · Tarif · Vos données · FAQ
- CTA : **Essai gratuit**
- Mobile : bouton « Menu » / « Fermer »
- Lien d'évitement : « Aller au contenu »

### 6.3 Hero

- **H1** : Le logiciel de votre cabinet. Payé une fois.
- **Chapeau** : Agenda, dossier patient, séance, facturation et statistiques, dans une application installée sur votre ordinateur. Vos données restent chez vous, et le logiciel fonctionne même sans Internet.
- **CTA principal** : Essayer 30 jours gratuitement
- **CTA secondaire** : Voir le logiciel (ancre vers « Une journée au cabinet »)
- **Ligne de conditions** (sous les boutons, `--type-caption`) : Essai complet de 30 jours, sans carte bancaire et sans compte. Pour Windows et macOS.
- **Légende de la capture** : Une séance en cours : motif, historique du patient et notes, sur un seul écran. Données fictives.

Variante de H1 à tester : « Votre cabinet tient dans une application. Elle vous appartient. »

### 6.4 Le Calcul

- **H2** : Faites le calcul de votre abonnement.
- **Chapeau** : Un logiciel par abonnement se paie chaque mois, tant que vous exercez. Medisin se paie une fois.
- **Libellé du réglage** : Votre abonnement actuel, par mois
- **Aide** : Saisissez le montant indiqué sur votre dernière facture.
- **Valeur par défaut** : 30 € [à sourcer : prix public moyen relevé et daté, sinon champ vide avec placeholder « ex. 30 € »]
- **Colonnes du registre** : Mois · Abonnement cumulé · Medisin
- **Totaux** : Sur 5 ans · Sur 10 ans
- **Résultat** : Sur 10 ans, vous gardez **{montant}** dans votre cabinet.
- **Résultat si montant ≤ prix** : À ce tarif, l'abonnement reste moins cher sur 10 ans. Medisin garde l'avantage de vos données en local.
- **Note de méthode** : Calcul indicatif : montant mensuel × nombre de mois, comparé au prix unique de {prix}. Hors hausses de tarif éventuelles de votre logiciel actuel.

### 6.5 Une journée au cabinet

- **H2** : Une journée au cabinet, du premier rendez-vous à la dernière facture.
- **Chapeau** : Medisin suit l'ordre de votre journée. Chaque étape reprend là où la précédente s'est arrêtée.

**1. Planifier**
- H3 : Une journée planifiée sans chevauchement.
- Texte : Vues jour, semaine, mois et liste des 60 prochains jours. Déplacez un rendez-vous à la souris, tirez son bord pour changer sa durée ; Medisin vérifie les conflits et vos horaires, et refuse les doubles réservations sauf si vous le décidez. À la prise de rendez-vous, il vous propose les créneaux libres de la journée.
- Faits : Glisser-déposer pour déplacer · Créneaux libres proposés · Rendez-vous récurrents et congés
- Légende : L'agenda de la semaine. Données fictives.

**2. Consulter**
- H3 : La séance s'écrit pendant que le patient est là.
- Texte : Un seul formulaire structuré, qui ne perd jamais une saisie, avec minuteur de séance et schéma corporel face et dos pour noter les zones douloureuses. L'historique du patient reste à côté : traitements, allergies, antécédents, événements traumatiques et pathologies codées en CIM-10. Les médicaments viennent de la base publique BDPM, et Medisin vous signale les interactions et les allergies. En fin de séance, la facture et le patient suivant sont à un clic.
- Faits : Saisie sans perte · Médicaments BDPM et codes CIM-10, disponibles hors ligne · Alertes d'interactions et d'allergies
- Légende : Le dossier d'un patient pendant la séance. Données fictives.

**3. Facturer**
- H3 : Une facture par séance, juste et en règle.
- Texte : La facture part de la séance. Paiement en plusieurs fois ou partiel, numérotation continue, PDF, impression ou envoi par e-mail depuis votre propre adresse. Une facture émise ne se modifie plus : on la corrige par un avoir, comme le veut la règle.
- Faits : PDF, impression, e-mail · Paiements partiels ou fractionnés · Avoirs et numérotation sans trou
- Légende : Factures et paiements. Données fictives.

**4. Piloter**
- H3 : Votre activité, lisible d'un coup d'œil.
- Texte : Chiffre d'affaires du mois et tendances comparées, patients qui risquent de ne pas revenir, qui vous recommande à qui, taux de remplissage, annulations et rendez-vous non honorés. Une prévision sur trois mois tient compte des jours fériés et des vacances scolaires. Le tableau de bord s'organise comme vous le souhaitez, et chaque vue s'exporte en CSV, Excel ou PDF.
- Faits : Prévision à trois mois · Annulations et rendez-vous non honorés · Tableau de bord personnalisable
- Légende : Statistiques du cabinet. Données fictives.

### 6.6 Et autour de la séance

- **H2** : Et tout ce qui entoure la séance.

| Titre | Phrase |
|---|---|
| Vos rendez-vous Doctolib | Grâce à une extension Chrome, les rendez-vous de votre compte Doctolib apparaissent dans votre agenda. Les patients reconnus sont rattachés, les autres vous sont proposés pour vérification. Rien n'est jamais écrit dans Doctolib. [mention juridique à valider : pas de partenariat avec Doctolib, ne pas utiliser son logo] |
| Votre téléphone | Après un appairage par QR code, l'agenda, les patients et les séances vous suivent sur téléphone, synchronisés dans les deux sens sur le Wi-Fi du cabinet, chiffrés, sans service cloud. [disponibilité sur l'App Store et Google Play à confirmer] |
| Documents | Courriers reçus, résultats, radios : rangés dans le dossier du patient, par dossiers, catégories et étiquettes, avec recherche dans le texte. Les photos prises au téléphone arrivent par QR code et vous les validez avant classement. |
| Courriers | Lettre d'adressage, attestation de présence ou courrier libre, sur votre papier à en-tête, rédigés depuis la séance, puis enregistrés, imprimés ou envoyés. |
| Recherche et raccourcis | Retrouvez un patient en quelques touches, avec ou sans accents. Palette de commandes (Ctrl+K), onglets, deux fiches côte à côte. |
| Rappels pour vous | Factures impayées, rendez-vous à venir et tâches du jour : Medisin vous les signale, pour que vous n'ayez pas à vérifier. |
| Factures par e-mail | Envoyées depuis votre propre adresse (Gmail ou votre messagerie), avec en option un lien pour laisser un avis Google. |
| Sauvegardes | Sauvegarde et restauration dans le dossier de votre choix (disque externe, clé USB, dossier réseau). Une restauration rend vos patients, rendez-vous, séances, factures et documents. |
| Mode anonyme | Masque les noms des patients à l'écran, pour une démonstration ou une formation. |
| Français et anglais | L'interface complète existe dans les deux langues, avec un correcteur orthographique français qui fonctionne hors ligne. |

### 6.7 Vos données (bande evergreen)

- **H2** : Vos patients restent dans votre cabinet.
- **Chapeau** : L'application de bureau garde tout sur votre ordinateur. Rien ne part sans une action de votre part.

| Carte | Texte |
|---|---|
| Sur votre ordinateur | Patients, séances, factures et documents sont stockés localement. Le logiciel fonctionne sans connexion. |
| Sauvegardes sous votre contrôle | Vous sauvegardez dans le dossier de votre choix et restaurez en quelques clics. Les sauvegardes peuvent être chiffrées (AES-256) : activez-le dans les réglages. |
| Rien ne part sans vous | Une facture envoyée par e-mail, un rapport d'erreur que vous acceptez : chaque sortie de donnée correspond à un geste ou à un accord de votre part. Les mots de passe sont gardés dans le trousseau de votre système. |
| Jamais enfermé dehors | Si votre licence n'est pas renouvelée, Medisin passe en lecture seule. Vous consultez et exportez toujours tout. |

- **Lien** : Comment nous protégeons vos données

### 6.8 Tarif

- **H2** : {prix}. Une fois.
- **Chapeau** : Un prix, toutes les fonctions de base, aucun prélèvement mensuel.
- **Carte**
  - Prix : **{prix}** · paiement unique [montant à confirmer : 499 € sur le site actuel]
  - Inclus :
    - Agenda, dossier patient, séance, facturation, statistiques, documents et courriers
    - Bases BDPM et CIM-10 hors ligne
    - Essai complet de 30 jours, sans carte bancaire
    - L'application téléphone [si publiée]
    - Les mises à jour, installées quand vous le décidez [« à vie » : engagement commercial à confirmer par écrit dans les CGV]
    - Support par e-mail, en français [délai à fournir]
  - CTA : **Essayer 30 jours gratuitement**
  - Sous le CTA : Après votre achat, vous recevez votre clé de licence par e-mail. Elle s'active en la collant dans le logiciel.
- **Plusieurs ordinateurs** [nombre d'installations par licence à fixer dans les CGV] : chaque installation a sa propre base de données ; les postes ne partagent pas leurs données.
- **Modules optionnels** [à décider : des noms de modules existent dans le système de licence mais rien n'est bloqué aujourd'hui. Tant qu'aucun module n'est vendu, la phrase « toutes les fonctions incluses » est exacte.]
- **Note de licence** : Le logiciel fonctionne hors ligne. Si la vérification en ligne de la licence est activée, une connexion au moins une fois tous les 30 jours suffit. [à confirmer : vérification activée ou non dans les versions publiées]

### 6.9 Changer de logiciel

- **H2** : Vous avez déjà un logiciel ? Vos patients vous suivent.
- **Chapeau** : Medisin importe vos patients et vos rendez-vous depuis un fichier CSV, y compris l'export de Perfactive.
- **Étapes**
  1. Exportez vos patients (et vos rendez-vous) en CSV depuis votre logiciel actuel.
  2. Importez le fichier dans Medisin.
  3. Repérez les éventuels doublons et fusionnez-les sans rien perdre, puis commencez votre journée.
- **Encadré service** [à confirmer : « Migration offerte » figure sur le site actuel ; à maintenir seulement si le service est réellement assuré, avec son périmètre (patients, historique, factures ?)]
- **CTA** : Voir comment importer

### 6.10 Pourquoi ce logiciel

- **H2** : Écrit par un ostéopathe, pour son propre cabinet.
- **Texte** (version actuelle du site, à faire valider et signer) : « Je voulais baisser les coûts de mon cabinet. Les logiciels existants étaient chers, lourds, et facturés chaque mois. Alors j'ai construit celui dont j'avais besoin : complet, rapide, payé une fois. »
- **Signature** : [Prénom Nom], ostéopathe à [ville], installé depuis [année] [à fournir, avec photo]

### 6.11 FAQ

- **H2** : Vos questions, sans détour.

1. **Où sont stockées mes données ?** — Sur votre ordinateur. L'application de bureau n'envoie pas vos dossiers sur un serveur : ils ne sortent que si vous le décidez (envoi d'une facture par e-mail, par exemple).
2. **Que se passe-t-il si mon ordinateur tombe en panne ?** — Vous réinstallez Medisin et restaurez votre dernière sauvegarde. La restauration rend vos patients, rendez-vous, séances, factures et documents. Pensez à sauvegarder sur un support externe.
3. **Faut-il une connexion Internet ?** — Non pour travailler : agenda, séance, facturation et sauvegarde fonctionnent hors ligne. Une connexion sert aux options : mises à jour, envoi d'e-mails, rendez-vous Doctolib, actualisation des bases de médicaments, recherche d'adresses et vérification de licence.
4. **Y a-t-il un abonnement ?** — Non. Vous payez {prix} une fois. [modules optionnels à mentionner selon §0.3]
5. **Que se passe-t-il à la fin de l'essai ?** — Vous avez 30 jours d'accès complet, puis 7 jours pour activer votre clé. Sans clé, Medisin passe en lecture seule : vous consultez et exportez toujours vos données, rien n'est effacé.
6. **Les mises à jour sont-elles payantes ?** — [à confirmer : réponse attendue « Non »]. Elles ne s'installent jamais sans votre accord : Medisin vous prévient, vous choisissez quand télécharger et redémarrer.
7. **Comment récupérer les données de mon ancien logiciel ?** — Exportez vos patients et vos rendez-vous en CSV depuis votre logiciel actuel, puis importez-les dans Medisin. L'export de Perfactive est reconnu directement. [service de migration assisté à confirmer]
8. **Medisin fonctionne-t-il avec Doctolib ?** — Oui, en lecture : avec une extension Chrome, vos rendez-vous Doctolib apparaissent dans l'agenda de Medisin. Medisin n'écrit rien dans Doctolib et n'est pas un partenaire de Doctolib.
9. **Puis-je l'utiliser sur plusieurs ordinateurs ?** — Vous pouvez l'installer sur un autre ordinateur, mais chaque installation a sa propre base : les données ne se partagent pas entre postes. Pour emporter votre agenda, utilisez l'application téléphone. [nombre d'installations autorisées par licence à fixer dans les CGV]
10. **Mac ou Windows ?** — Les deux. À la première installation, Windows ou macOS peut afficher un avertissement de sécurité, car l'installeur n'est pas signé par un éditeur certifié : nous expliquons pas à pas comment poursuivre. [lien vers la FAQ d'installation]
11. **Est-ce conforme au RGPD ?** — Vos données restent sur votre machine et sous votre contrôle, ce qui simplifie votre conformité. Medisin garde ses mots de passe dans le trousseau de votre système, trace les suppressions et les modifications de factures, et propose le chiffrement des sauvegardes. Information générale, pas un conseil juridique.
12. **Vais-je recevoir une facture ?** — Oui, une facture vous est adressée pour votre achat. [à confirmer]

Questions à ne pas publier tant que la réponse n'est pas validée : TVA et mention d'exonération sur les factures (le logiciel ne calcule pas de TVA ; la mention d'exonération affichée à la configuration doit être vérifiée par un expert-comptable), export pour la déclaration 2035 (absent).

### 6.12 CTA final et formulaire

- **H2** : Essayez-le 30 jours sur votre propre agenda.
- **Texte** : Téléchargez, installez, travaillez. Pas de carte bancaire, pas de compte à créer.
- **Label du champ** : Votre e-mail professionnel
- **Placeholder** : prenom@cabinet.fr
- **Bouton** : Recevoir le lien
- **Mention** : Nous vous envoyons le lien de téléchargement, puis quelques conseils de prise en main. Désinscription en un clic. Voir notre politique de confidentialité.
- **Envoi en cours** : Envoi…
- **Succès** : C'est envoyé. Le lien de téléchargement arrive dans votre boîte {e-mail}. Rien reçu d'ici 5 minutes ? Regardez dans les indésirables.
- **Erreur de saisie** : Cette adresse e-mail semble incomplète.
- **Erreur serveur** : L'envoi n'a pas abouti. Réessayez, ou écrivez-nous à {e-mail de contact}.

Page `/essai/merci` : H1 « Votre lien est en route. » · étapes : 1. Ouvrez l'e-mail et téléchargez l'installeur. 2. Installez Medisin. Si Windows affiche « Windows a protégé votre ordinateur », cliquez sur « Informations complémentaires » puis « Exécuter quand même » ; sur Mac, si l'ouverture est bloquée, allez dans Réglages Système → Confidentialité et sécurité, puis cliquez sur « Ouvrir quand même ». [procédure à valider sur la version actuelle de macOS ; captures d'écran à fournir] 3. Suivez l'assistant de démarrage, puis créez votre premier patient. · Lien : Lire la FAQ d'installation.

### 6.13 Pied de page

- Accroche sous le logo : Le logiciel de cabinet des ostéopathes. Payé une fois.
- **Produit** : Fonctionnalités · Tarif · Essai gratuit · Nouveautés
- **Ressources** : FAQ · Changer de logiciel · Vos données
- **Entreprise** : À propos · Contact
- **Légal** : Mentions légales · CGV · Confidentialité
- Ligne basse : © 2026 Medisin · [raison sociale à fournir]

### 6.14 Page Fonctionnalités (titres)

- H1 : Tout le cabinet, dans une seule application.
- Chapeau : Medisin couvre la journée d'un ostéopathe, du rendez-vous à la comptabilité, sans module à ajouter pour le quotidien.
- Chapitres (H2) : Agenda · Dossier patient · Séance · Facturation et paiements · Statistiques · Documents et courriers · Doctolib · Sur votre téléphone
- CTA final : Essayer 30 jours gratuitement

### 6.15 Page Vos données (titres)

- H1 : Vos données, sous votre contrôle.
- Chapeau : Ce que Medisin stocke, où, et ce qui peut sortir de votre ordinateur, sans jargon.
- H2 : Où sont vos données · Sauvegarder et restaurer · Ce qui sort de votre ordinateur, et quand · Traçabilité · Si votre licence expire · Le cabinet en ligne [selon §0.2]

### 6.16 Affirmations du site actuel à retirer ou à faire valider

Vérification faite contre les specs (`intent/specs/*.md`) et le code du monorepo.

| Affirmation actuelle | Ce que fait le produit | Action |
|---|---|---|
| « Rappels SMS & e-mail automatiques » | aucun rappel n'est envoyé aux patients ; le SMS est explicitement exclu ; les rappels sont des alertes pour le praticien | **retirer** ; remplacer par « Rappels pour vous » (§6.6) |
| « Jusqu'à 5 postes » | aucune gestion de postes ; deux ordinateurs = deux bases séparées, sans synchronisation ; le travail à plusieurs n'existe que dans la version hébergée | **retirer** ; formulation §6.8 et FAQ 9 |
| « Vos créneaux libres repérés », « Détectés automatiquement chaque semaine » | à la prise de rendez-vous, jusqu'à 5 créneaux libres proposés pour le jour choisi ; rien d'hebdomadaire | reformuler : « Créneaux libres proposés » |
| « Étiquettes & filtres patients » | filtres patients oui (âge, dernière visite, impayés, statut, origine) ; étiquettes seulement sur les documents | « Filtres patients » |
| « Google Drive (chiffré) » | sauvegarde vers n'importe quel dossier (donc un dossier Google Drive synchronisé) ; chiffrement AES-256 disponible mais **désactivé par défaut** | « dans le dossier de votre choix », « chiffrables » |
| « TVA gérée » | pas de calcul de TVA ; les avoirs respectent la loi anti-fraude de 2018 ; mention d'exonération à vérifier | **retirer** |
| « Export prêt pour votre comptable (2035) » | absent ; exports CSV, Excel, PDF du chiffre d'affaires et des statistiques | « Exports CSV, Excel et PDF » |
| « Modèles de documents » | courriers types (adressage, attestation, libre) et modèle de facture ; pas de bibliothèque de modèles enregistrés | « Courriers sur votre papier à en-tête » |
| « Import de l'ancien logiciel » | CSV patients (dont format Perfactive), CSV rendez-vous, fichier JSON | préciser les formats (§6.9) |
| « Taux de no-show 4 % », « ≈ 3 000 € », « ~25 €/mois », « ≈ 2 500 € » | la statistique de non-présentation existe ; **les chiffres sont inventés** | **retirer** les chiffres ; le Calcul utilise le montant saisi par le visiteur |
| « Mises à jour à vie incluses » | mises à jour jamais bloquées par la licence, installées au choix du praticien ; « à vie » n'est pas une règle du logiciel | [à confirmer] dans les CGV |
| « 499 € » | prix absent du dépôt produit ; clé délivrée à la main après paiement Stripe | [à confirmer] ; délai d'envoi de la clé à annoncer |
| « 1 mois gratuit » | 30 jours, sans compte | écrire « 30 jours » |
| « Mode hors-ligne » | exact : tout le cœur du logiciel fonctionne sans réseau | conserver |
| « Windows, macOS » | exact ; installeurs non signés (avertissement à l'installation) | conserver + aide à l'installation |
| « Migration de vos données offerte » | service humain, invérifiable dans le code | [à confirmer] |
| « Sans abonnement. Jamais. » + version hébergée | la version hébergée n'a pas encore de tarif public | voir §0.2 |

---

## 7. Annexes

### 7.1 Checklist développeur (ordre conseillé)

1. Brancher les formulaires sur un vrai service avant toute chose (§1.8.1).
2. Créer `src/layouts/Base.astro` (head, SEO, polices, en-tête, pied), `src/styles/tokens.css` (§4.2–4.8) et `src/content/` (textes et FAQ en données typées, une seule source pour l'affichage et le JSON-LD).
3. Composants : `Header`, `MobileMenu`, `Button`, `ProductShot`, `ProofCard`, `CapabilityList`, `Calcul`, `PricingCard`, `TrialForm`, `Faq`, `Footer`, `Badge`, `Section`.
4. Polices auto-hébergées (Space Grotesk 500/600, Inter variable, Space Mono 400/700), sous-ensemble latin, `font-display: swap`, préchargement de Space Grotesk 500 et Inter seulement.
5. Captures refaites et passées par `<Picture>` ; vrai favicon (pictogramme du logo) ; image OG 1200 × 630.
6. `site` dans `astro.config.mjs`, `@astrojs/sitemap`, `robots.txt`, canonical et OG par page, JSON-LD `Organization`, `SoftwareApplication` (prix = constante), `FAQPage` complet.
7. Pages légales avant mise en ligne.
8. Audit `impeccable` (critique + audit + polish) sur chaque page, captures en 375, 768, 1280 et 1440 px.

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

Sans cookie tiers ni bannière si possible (outil auto-hébergé ou exempté de consentement selon la CNIL) [à décider]. Événements : clic CTA (emplacement), envoi du formulaire (succès / erreur), usage du Calcul (montant saisi, par tranches), ouverture de question FAQ.

### 7.4 Sources consultées

- Dépôt `oesto/osteolocal-site` : `src/pages/index.astro`, `package.json`, `astro.config.mjs`, `public/`, historique (`17422c9`, `ba4b2ab`, `b25b83c`).
- Monorepo `oesto/osteo-electron` (lecture seule) : `intent/intent.md`, `intent/specs/licensing-updates.md` et autres specs, `src/renderer/index.css`, `design/osteo-design-analysis.md`, `.design_ref_meridian.html`, `package.json`, `skills-lock.json`, `.claude/skills/*`.
- Skills : `frontend-design` (plugin officiel Claude Code), `impeccable`, `taste-skill` (`Leonxlnx/taste-skill`).
- Web : https://docs.astro.build/en/guides/view-transitions/ · https://docs.astro.build/en/reference/modules/astro-transitions/ · https://docs.astro.build/en/reference/experimental-flags/fonts/ · https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/ · https://caniuse.com/wf-scroll-driven-animations · https://claude.com/blog/improving-frontend-design-through-skills
