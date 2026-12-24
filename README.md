# Parasite EVE · console de campagne

Console de meneur pour *Parasite EVE*, campagne Shadowrun en six phases (Protocole EVE, adaptable à Anarchy 2.0, SR5 et SR6).
Édition autonome : elle fonctionne sans compte claude.ai et sans connexion internet. Il suffit d’ouvrir `index.html` (double-clic), depuis un dossier de votre ordinateur, une clé USB, GitHub Pages ou itch.io.

> ⚠ Ce dépôt contient tous les secrets du scénario. Joueurs, passez votre chemin.

## Contenu du dossier

| Élément | Rôle |
|---|---|
| `index.html` | La console du MJ (onglets Supervision, Opérations, Prédiction, Équipe, Sprawl, Contacts, Factions, Datalog) |
| `index.html#runners` | L’écran des Agents, à ouvrir sur le vidéoprojecteur |
| `fiche.html`, `anarchy-*.html`, `sr5-*.html`, `sr6-*.html` | Les fiches des six pré-tirés, selon la version des règles |
| `base-locale.js` | La base de données de cette édition, enregistrée dans le navigateur |
| `data/donnees.js` | L’état de départ de la campagne (phase I neuve) et les textes, embarqués pour fonctionner sans serveur (`data/*.json` en sont la version lisible) |
| `notes.js` | La note d’intention du meneur et la présentation du Sixième Monde pour les joueurs |
| `relais-direct.js` | La liaison en direct entre la console et les téléphones |
| `fonts/`, `lib/` | Les polices et le générateur de QR codes, inclus pour fonctionner hors ligne |
| `img/` | Toutes les images, en fichiers séparés : `media/` (lieux, visages, scènes, pré-tirés), `emblemes/` (hologrammes des factions), `couv/` (couvertures) |
| `registre/` | Le registre des lits (phase VI, scène 5), à projeter : 56 350 noms |
| `livres/` | Les livres du MJ des phases I à VI et le Manuel de l’Agent, en PDF |

## Ouvrir ou publier la console

- **Sur votre ordinateur** : décompressez l’archive et ouvrez `index.html` dans Firefox, Chrome ou Edge. Aucune installation, aucune connexion n’est nécessaire.
- **GitHub Pages** : déposez **le contenu** du dossier à la racine d’un dépôt, puis *Settings › Pages*, branche `main`, dossier `/ (root)`.
- **itch.io** : créez un projet de type *HTML*, envoyez l’archive .zip (avec `index.html` à la racine) et cochez « This file will be played in the browser ».
- **La Scénariothèque** : déposez l’archive .zip telle quelle en pièce jointe du scénario.

## Pendant la partie

- Ouvrez `index.html` sur votre ordinateur : c’est la console du MJ.
- Le bouton **Connexion aux Agents** ouvre l’écran des Agents dans une nouvelle fenêtre : faites-la glisser sur le vidéoprojecteur. Les deux fenêtres restent synchronisées tant qu’elles sont ouvertes **dans le même navigateur, sur le même ordinateur**.
- **Téléphones en direct** (console en ligne, GitHub Pages ou itch.io) : cliquez sur « Ouvrir le direct », à côté du QR téléphones. Chaque joueur scanne une seule fois le QR personnel de son Agent (onglet Équipe) : sa fiche, son secret, son matériel, les intermèdes et l’écran partagé suivent ensuite la partie. Rien à installer, aucun compte.
- Le direct passe par trois relais publics gratuits (MQTT : Eclipse, HiveMQ, EMQX), prévus pour des essais et sans garantie. Tout part chiffré ; la clé n’est que dans les QR. La console du MJ doit rester ouverte. Les images ajoutées par le MJ dans son navigateur ne sont pas transmises.
- **Sans le direct** : le QR téléphones emporte l’état du matériel, à remontrer après chaque étape franchie (Vory, Suture, Bohr).

## Sauvegarder la campagne

La campagne est enregistrée dans le navigateur de l’ordinateur du MJ. Pour la garder à l’abri ou la changer d’ordinateur :

- onglet **Supervision › Sauvegarde de la campagne › Sauvegarder** : télécharge un fichier `.json` ;
- **Restaurer** recharge un fichier de sauvegarde ;
- **Repartir de zéro** efface la campagne de cet ordinateur et revient à la phase I neuve.

Les images ajoutées par le MJ restent dans ce navigateur (elles ne partent pas dans le fichier `.json`). Pour qu’elles fassent partie de la copie, déposez-les dans `img/` et ajoutez-les au dépôt.

---

Auteur : Aurélien Cador · Édition : Claude.ai · Shadowrun est une marque de The Topps Company, Inc. Cette console est une création de fan, non officielle.
