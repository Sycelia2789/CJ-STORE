# CJ STORE — site vitrine B2B

<img width="3416" height="1954" alt="image" src="https://github.com/user-attachments/assets/b72ee368-495a-444f-802b-f91a357ad066" />
[Voir le site CJ STORE](https://sycelia2789.github.io/CJ-STORE/)

Site web de présentation de CJ STORE, destiné aux barbershops, salons indépendants et professionnels qui souhaitent s’équiper et développer leur activité.

## Brief et objectifs

Le site doit présenter CJ STORE comme un partenaire professionnel proposant, au même endroit, du matériel pour salon, des solutions marketing et un accompagnement pour la gestion et le développement d’activité.

L’expérience attendue est claire, accessible et adaptée aux ordinateurs comme aux téléphones. Les visiteurs doivent pouvoir découvrir les offres, filtrer le catalogue par univers et contacter CJ STORE pour demander un devis ou un rendez-vous.

## Fonctionnalités et livrables

- Une page d’accueil présentant le positionnement et les services de CJ STORE.
- Des univers et un catalogue de huit solutions, filtrable par matériel, marketing et services.
- Des offres Starter, Pro et Élite avec un lien vers la demande de devis correspondant au pack choisi.
- Une page de demande de devis avec sélection du pack et formulaire de contact.
- Des interactions accessibles au clavier, dont le menu mobile et les points d’information de la section d’accueil.
- Des effets d’apparition au défilement, désactivés lorsque le navigateur demande une réduction des animations.
- Des pages de mentions légales et de politique de confidentialité.
- Des tests Cypress pour les parcours essentiels du site.

Le formulaire prépare une demande dans l’application de messagerie du visiteur. Il ne traite pas de paiement en ligne et ne stocke pas les demandes sur un serveur.

## Stack technique

- **HTML** pour les pages et leur structure sémantique.
- **CSS** pour les styles spécifiques et le responsive.
- **Tailwind CSS 4** et son CLI pour les utilitaires et la génération de `tailwind.css`.
- **JavaScript natif** pour les interactions et les effets au défilement.
- **Cypress** pour les tests end-to-end.
- **GitHub Pages** comme solution d’hébergement statique envisagée.

## Démarrer et vérifier

Depuis la racine du dépôt :

```bash
npm install
npm run dev
```

Pour générer le CSS minifié :

```bash
npm run build
```

Pour exécuter les tests Cypress en mode headless :

```bash
npm run test:e2e
```

Pour ouvrir Cypress en mode interactif :

```bash
npm run test:e2e:open
```

La page principale est `cj-store-site.html`. Les fichiers du site et ses ressources se trouvent dans le dossier `SITE WEB FINAL ` (dont le nom contient une espace finale). La publication GitHub Pages doit être configurée avec un fichier d’entrée adapté, généralement `index.html`, à la racine de la source publiée.

## Droits et crédits

© CJ STORE — Tous droits réservés sur les contenus originaux, textes, code et éléments graphiques créés pour le projet, sauf mention contraire. Toute reproduction ou réutilisation de ces éléments nécessite l’autorisation préalable de leurs ayants droit.

Les polices, images, logos et autres ressources provenant de tiers restent soumis aux droits et licences de leurs propriétaires respectifs. Leur présence dans ce projet ne transfère aucun droit à CJ STORE ; vérifier leurs conditions d’utilisation avant toute publication ou réutilisation.

## Parcours utilisateur

1. Le visiteur découvre CJ STORE sur la page d’accueil et comprend les services proposés.
2. Il parcourt les univers ou utilise les filtres du catalogue pour afficher le matériel, les solutions marketing ou les services.
3. Il consulte les packs Starter, Pro et Élite, puis clique sur le pack qui l’intéresse.
4. Il arrive sur la page de demande de devis avec le pack déjà sélectionné.
5. Il renseigne ses coordonnées et ses disponibilités, puis clique sur « Envoyer ma demande ».
6. Son application de messagerie s’ouvre avec le message prérempli, qu’il peut relire puis envoyer à CJ STORE.
