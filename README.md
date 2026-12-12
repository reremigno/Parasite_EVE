# Parasite EVE · console de campagne

Console de meneur pour *Parasite EVE*, campagne Shadowrun en six chapitres (Protocole EVE, adaptable à Anarchy 2.0, SR5 et SR6).
Copie autonome : elle fonctionne sans compte claude.ai, depuis GitHub Pages ou depuis un dossier sur votre ordinateur.

> ⚠ Ce dépôt contient tous les secrets du scénario. Joueurs, passez votre chemin.

## Contenu du dossier

| Élément | Rôle |
|---|---|
| `index.html` | La console du MJ (onglets Supervision, Opérations, Prédiction, Équipe, Sprawl, Contacts, Factions, Datalog) |
| `index.html#runners` | L’écran des Agents, à ouvrir sur le vidéoprojecteur |
| `fiche.html`, `anarchy-*.html`, `sr5-*.html`, `sr6-*.html` | Les fiches des six pré-tirés, selon la version des règles |
| `base-locale.js` | La base de données de cette copie, enregistrée dans le navigateur |
| `data/base.json` | L’état de départ de la campagne (chapitre 1 neuf) |
| `img/` | Toutes les images, en fichiers séparés : `media/` (lieux, visages, scènes, pré-tirés), `emblemes/` (hologrammes des factions), `couv/` (couvertures) |
| `livres/` | Le livre du MJ du chapitre 1, en PDF |

## Mise en ligne sur GitHub Pages

1. Créez un dépôt et déposez-y **le contenu** de ce dossier (pas le dossier lui-même).
2. Dans le dépôt : *Settings › Pages › Build and deployment*, choisissez la branche `main` et le dossier `/ (root)`.
3. Après une minute, la console est en ligne à l’adresse indiquée par GitHub.

On peut aussi l’ouvrir sans GitHub, depuis un petit serveur local (`python3 -m http.server` dans le dossier). Un double-clic sur `index.html` ne suffit pas : les navigateurs bloquent alors la lecture de `data/base.json`.

## Pendant la partie

- Ouvrez `index.html` sur votre ordinateur : c’est la console du MJ.
- Le bouton **Connexion aux Agents** ouvre l’écran des Agents dans une nouvelle fenêtre : faites-la glisser sur le vidéoprojecteur. Les deux fenêtres restent synchronisées tant qu’elles sont ouvertes **dans le même navigateur, sur le même ordinateur**.
- Les téléphones des joueurs peuvent scanner le **QR téléphones** : ils lisent l’écran des Agents et leur fiche, mais sans base partagée ils ne suivent pas la partie en direct. Après chaque étape franchie (Vory, Suture, Bohr), remontrez-leur le QR : il emporte l’état du matériel.

## Sauvegarder la campagne

La campagne est enregistrée dans le navigateur de l’ordinateur du MJ. Pour la garder à l’abri ou la changer d’ordinateur :

- onglet **Supervision › Sauvegarde de la campagne › Sauvegarder** : télécharge un fichier `.json` ;
- **Restaurer** recharge un fichier de sauvegarde ;
- **Repartir de zéro** efface la campagne de cet ordinateur et revient au chapitre 1 neuf.

Les images ajoutées par le MJ restent dans ce navigateur (elles ne partent pas dans le fichier `.json`). Pour qu’elles fassent partie de la copie, déposez-les dans `img/` et ajoutez-les au dépôt.

---

Auteur : Aurélien Cador · Édition : Claude.ai · Shadowrun est une marque de The Topps Company, Inc. Cette console est une création de fan, non officielle.
