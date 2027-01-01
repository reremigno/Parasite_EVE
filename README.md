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
| `son.js` | Le son : ambiances des scènes (note ♪ du menu et du pas à pas), génériques dans une fenêtre YouTube ou depuis vos fichiers. Les ambiances viennent de [Tabletop Audio](https://tabletopaudio.com/) (CC BY-NC-ND 4.0, usage non commercial), rangées dans `musique/` sous leur numéro. Neuf sont des ambiances voisines : pour mettre l’originale, déposez-la dans `musique/` sous son nom d’origine, par exemple `musique/518_Neo_Noir.mp3` |
| `musique/` | Les onze ambiances, lisibles sans internet |
| `notes.js` | La note d’intention du meneur et la présentation du Sixième Monde pour les joueurs |
| `relais-direct.js` | La liaison en direct entre la console et les téléphones |
| `fonts/`, `lib/` | Les polices et le générateur de QR codes, inclus pour fonctionner hors ligne |
| `img/` | Toutes les images, en fichiers séparés : `media/` (lieux, visages, scènes, pré-tirés), `emblemes/` (hologrammes des factions), `couv/` (couvertures) |
| `registre/` | Le registre des lits (phase VI, scène 5), à projeter : 56 350 noms |
| `livres/` | Les livres du MJ des phases I à VI et les règles du Protocole EVE (*Le Manuel de l’Agent*), en PDF ; règles et fiche vierge se lisent aussi dans l’onglet Supervision |

## Ouvrir ou publier la console

- **Sur votre ordinateur** : décompressez l’archive et ouvrez `index.html` dans Firefox, Chrome ou Edge. Aucune installation, aucune connexion n’est nécessaire.
- **GitHub Pages** : déposez **le contenu** du dossier à la racine d’un dépôt, puis *Settings › Pages*, branche `main`, dossier `/ (root)`.
- **itch.io** : créez un projet de type *HTML*, envoyez l’archive .zip (avec `index.html` à la racine) et cochez « This file will be played in the browser ».
- **La Scénariothèque** : déposez l’archive .zip telle quelle en pièce jointe du scénario.

## Pendant la partie

- Ouvrez `index.html` sur votre ordinateur : c’est la console du MJ.
- Le bouton **Connexion aux Agents** ouvre l’écran des Agents dans une nouvelle fenêtre : faites-la glisser sur le vidéoprojecteur. Les deux fenêtres restent synchronisées tant qu’elles sont ouvertes **dans le même navigateur, sur le même ordinateur**.
## Connecter les téléphones des joueurs

Il faut la console **en ligne** (GitHub Pages ou itch.io). Ouverte depuis un dossier de votre ordinateur, elle ne peut pas être rejointe par un téléphone : jouez alors au vidéoprojecteur, avec les fiches imprimées.

1. **Ouvrez le direct** : bouton « Ouvrir le direct », en haut à droite. Il affiche « ● Téléphones en direct ». Faites-le avant de montrer le moindre QR code.
2. **Montrez le QR de la table** : bouton « QR téléphones ». Il est le même pour tous et ne contient aucun secret, vous pouvez le projeter. Il ouvre l’écran partagé, les lieux, les contacts et le Datalog.
3. **Montrez à chaque joueur son QR personnel**, sur votre écran et jamais au vidéoprojecteur : onglet Équipe, sous chaque Agent. Il ouvre la fiche et le secret de l’Agent, et tout ce qu’ouvre le QR de la table.

Le joueur ouvre l’appareil photo de son téléphone, vise le code, touche le lien qui s’affiche. Ni application, ni compte. **Un seul scan suffit pour toute la campagne** : si le téléphone se met en veille ou si la page est fermée, il la rouvre et elle se met à jour.

| Problème | Réponse |
|---|---|
| Le code n’est pas reconnu | Montez la luminosité, reculez un peu. Sinon, Google Lens (Android) ou « Scanner un code » dans le centre de contrôle (iPhone) |
| La page s’ouvre mais ne suit pas | Le direct était fermé au moment du scan : ouvrez-le, puis faites rescanner |
| Vous changez d’ordinateur ou de navigateur | Les codes changent : chaque joueur rescanne une fois |

Le direct passe par trois relais publics gratuits (MQTT : Eclipse, HiveMQ, EMQX), prévus pour des essais et sans garantie. Tout part chiffré ; la clé n’est que dans les QR. La console du MJ doit rester ouverte. Les images ajoutées par le MJ dans son navigateur ne sont pas transmises.

Sans le direct, le QR personnel ouvre tout de même la fiche et le secret d’origine, et le QR de la table montre la partie telle qu’elle est au moment du scan.

## Sauvegarder la campagne

La campagne est enregistrée dans le navigateur de l’ordinateur du MJ. Pour la garder à l’abri ou la changer d’ordinateur :

- onglet **Supervision › Sauvegarde de la campagne › Sauvegarder** : télécharge un fichier `.json` ;
- **Restaurer** recharge un fichier de sauvegarde ;
- **Repartir de zéro** efface la campagne de cet ordinateur et revient à la phase I neuve.

Les images ajoutées par le MJ restent dans ce navigateur (elles ne partent pas dans le fichier `.json`). Pour qu’elles fassent partie de la copie, déposez-les dans `img/` et ajoutez-les au dépôt.

---

Auteur : Aurélien Cador · Édition : Claude.ai · Shadowrun est une marque de The Topps Company, Inc. Cette console est une création de fan, non officielle.
