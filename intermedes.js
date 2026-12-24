/* Parasite EVE · intermèdes « Entre deux runs » : textes et lecture sur la fiche du joueur. */
window.EVE_INTER={
"intermedes": [
{
"id": "i1",
"titre": "Entre deux runs",
"sous": "Intermède 1 · avril-mai 2080",
"intro": "Six semaines ont passé depuis la nuit du Pearl. Le bateau ne ressemble plus tout à fait à un repaire de gang : quelqu’un a lavé le pont au jet, IRIS a rallumé la moitié des coursives, et la cabine de pilotage sent maintenant le café. Johnson ne donne pas de nouvelles, EVE non plus, et c’est peut-être la première fois depuis l’arcologie que personne ne vous dit quoi faire. Chacun de vous a occupé ce silence à sa façon. Les Ombres de Tacoma, elles, n’ont pas attendu pour venir frapper à votre porte.",
"saynetes": {
"jo": {
"titre": "La voix de Tala",
"recit": [
"Le commlink cousu dans la doublure de votre gilet n’a pas vibré une seule fois depuis votre réveil à la clinique. Vous avez cessé d’envoyer de l’argent à Tala le jour où vous êtes officiellement mort : un virement d’un homme rayé des registres, c’est une adresse offerte à quiconque cherche les survivants de la tour Mitsuhama. Alors vous avez laissé le silence s’installer, et vous vous êtes convaincu qu’elle vous croyait mort, elle aussi.",
"Il vibre un mardi, à trois heures du matin. Vous êtes déjà debout avant d’avoir compris pourquoi.",
"« Jo. » Tala parle bas, la main sans doute posée sur le micro, pour ne pas réveiller quelqu’un dans la pièce d’à côté. « Je savais que tu répondrais. Je n’ai jamais cru à leur histoire d’accident. » Un temps. « Ils sont passés au stand cet après-midi. Des Rusty Nails, quatre. Il y en avait un grand avec un bras jaune, il a posé sa main sur mon établi et il a souri. Ils disent que je leur dois deux mille nuyens pour la protection. Je ne leur ai jamais rien demandé. »",
"Vous connaissez ce bras jaune. Ratchet a perdu le combat de l’atelier de Crank, et il n’a pas perdu la mémoire. Vous savez aussi qu’EVO a payé l’école de Winona et d’Elan jusqu’en juin, et que personne ne paiera la suite. Tala ne demande rien. Elle n’a jamais rien demandé, pas même quand vous êtes parti pour l’arcologie en lui laissant les enfants le week-end et les factures toute la semaine. Elle reste en ligne, et elle attend de savoir ce que vous allez faire."
],
"choix": [
{
"c": "A",
"label": "Envoyer l’argent, sans vous montrer",
"suite": [
"Vous retirez les deux mille nuyens en trois créditubes jetables, dans trois quartiers différents, à des heures où personne ne fait attention à un ork sous une capuche. Le lendemain soir, Tala vous envoie un seul mot : « Reçu. » Ratchet est repassé, il a compté, il est reparti avec son sourire.",
"Pendant deux semaines, le commlink reste muet, et vous vous surprenez à le vérifier avant de dormir. Puis le premier jeudi du mois suivant, il vibre de nouveau. Ratchet est revenu au stand, plus aimable que la première fois, et il a parlé d’un nouveau tarif.",
"Vous saviez que cela finirait ainsi. Un racket qu’on paie sans rien dire ne s’arrête jamais : il apprend seulement qu’il y a quelqu’un, derrière, pour payer."
],
"effets": [
{
"t": "ny",
"v": -2000
}
]
},
{
"c": "B",
"label": "Descendre à Puyallup et la voir, malgré le risque",
"suite": [
"Vous traversez les Barrens à pied, de nuit, la capuche rabattue sur les défenses, en évitant les rues où Lone Star installe ses barrages volants. Le stand de Tala n’a pas changé : la même enseigne réparée trois fois, la même odeur de soudure et de thé noir. Elle ouvre la porte, vous regarde, et ne dit rien pendant une longue minute.",
"Puis elle s’écarte pour vous laisser entrer, vous sert un café brûlé dans une tasse ébréchée et s’assoit en face de vous, les mains autour de la sienne. Elle vous parle de Winona, qui a gagné un concours de dessin, et d’Elan, dont la deuxième dent d’ork est enfin sortie. Vous ne parlez ni de Ratchet ni de l’argent. Il est presque l’aube quand elle vous tend une clé.",
"« L’arrière-boutique. Il y a un lit de camp. EVO ne vient jamais ici, Lone Star non plus. » Vous repartez avec la clé dans le poing et l’impression d’avoir retrouvé une adresse. Quelque part derrière vos yeux, une lumière discrète a tout enregistré, et vous ne savez pas encore si cela vous rassure."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "tala"
}
]
},
{
"c": "C",
"label": "Demander à Grizz de couvrir Tala, quel qu’en soit le prix",
"suite": [
"Grizz vous reçoit dans la cale avant du Pearl, assis sur un fût d’huile, une tasse de thé fumant entre ses grosses mains. Il vous écoute jusqu’au bout sans vous interrompre, ce qui chez lui est une marque de respect, ou d’intérêt.",
"Quand vous avez fini, il crache par terre et appelle Ratchet d’un geste. Le ganger arrive en traînant les pieds et baisse les yeux avant même qu’on lui ait parlé. « La femme du stand, à Puyallup. Elle ne paie plus. Pour personne. Tu as compris ? » Ratchet a compris. Il vous lance un regard en sortant, un seul, et vous savez qu’il ne l’oubliera pas.",
"Grizz se tourne de nouveau vers vous. « Un père qui vient demander pour la mère de ses enfants, ça se respecte. Mais rien n’est gratuit sur ce bateau, pas même le respect. Tu me dois un service. Un jour, je te le demanderai, et ce jour-là tu ne demanderas pas pourquoi. »"
],
"effets": [
{
"t": "rel",
"id": "grizz",
"d": 1
},
{
"t": "rel",
"id": "ratchet",
"d": -1
}
]
}
]
},
"ines": {
"titre": "La carte noire",
"recit": [
"La carte dort dans votre étui à stylos depuis Montréal, glissée entre un Montblanc de 2061 et le stylo-plume qui a scellé votre contrat avec Givre. Un rectangle noir et mat, sans nom ni logo, avec un seul numéro gravé en argent. Une femme vous l’a remise à la sortie d’une négociation qui avait mal tourné pour Mitsuhama, en vous disant simplement : « Le jour où vous voudrez changer d’employeur. » Vous ne l’avez jamais appelée. Vous ne l’avez pas jetée non plus.",
"Ce matin, c’est le numéro qui vous appelle, sur un commlink que personne au monde ne devrait connaître.",
"« Madame Valadier. » Une voix de femme, polie, un peu amusée, dans un français sans accent. « Les registres d’EVO vous disent morte dans un accident d’hélicoptère, avec cinq collègues. Je ne crois pas aux accidents d’hélicoptère, et je crois encore moins aux registres d’EVO. Je m’appelle Ishida. Mon métier consiste à retrouver des gens qui n’existent plus, puis à les payer très bien pour qu’ils continuent à ne pas exister. Je vous invite à prendre le thé, quand vous voudrez. »",
"Elle raccroche sans attendre de réponse. Givre s’est enroulé autour de votre nuque pendant tout l’appel, si froid que vos doigts ont blanchi sur le commlink et que la buée de votre souffle a givré l’écran. Il n’aime pas cette voix. Vous, vous l’avez aimée un peu trop, et c’est sans doute ce qui l’inquiète."
],
"choix": [
{
"c": "A",
"label": "Remettre la carte à Kumo, pour qu’il vous en doive une",
"suite": [
"Kumo vous reçoit dans l’arrière-salle du Soy-Joy, entre deux caisses de soja texturé. Il prend la carte entre deux doigts et la retourne longtemps, à la lumière du néon, comme s’il pouvait lire quelque chose dans le noir mat. « Ishida-san. Je connais ce numéro. Mitsuhama le prête à ceux qu’il veut voir revenir. »",
"Il la glisse dans la poche intérieure de sa veste sans rien ajouter, vous salue d’une inclinaison de tête exactement mesurée, et retourne à ses comptes. Vous ressortez sans savoir si vous venez de rendre service à la Yakuza ou de lui vendre une information.",
"Le lendemain, une bouteille de saké de quarante ans vous attend sur la table de la cabine du Pearl, posée sur un carré de soie. Il n’y a pas de message. Vous connaissez assez Kumo pour savoir que l’absence de message en est un."
],
"effets": [
{
"t": "rel",
"id": "kumo",
"d": 1
}
]
},
{
"c": "B",
"label": "Jouer le jeu et lui vendre de fausses pistes",
"suite": [
"Vous la retrouvez dans un salon de thé d’International District, au premier étage, derrière un paravent de papier. Ishida est plus jeune que sa voix, et elle écoute comme on écoute une négociatrice qu’on respecte : sans interrompre, en notant tout. Vous lui racontez une histoire soignée, des survivants partis vers la Californie libre, des noms d’emprunt qui ne mènent nulle part, une piste à Sacramento qui coûtera des semaines à quiconque la suivra.",
"Elle vous paie en créditube certifié, trois mille nuyens, sans discuter le prix. En partant, elle vous serre la main un peu plus longtemps que nécessaire. « À bientôt, Inès. Vous mentez très bien. Je le dirai à mes supérieurs, ils apprécieront. »",
"Givre ne vous adresse plus la parole de la journée. Le soir même, en rentrant au Pearl, vous trouvez un des hommes de Kumo adossé à la passerelle. Il ne vous menace pas, il vous demande seulement si le thé était bon, au premier étage, derrière le paravent."
],
"effets": [
{
"t": "ny",
"v": 3000
},
{
"t": "contact",
"op": "+",
"id": "ishida"
},
{
"t": "rel",
"id": "kumo",
"d": -1
}
]
},
{
"c": "C",
"label": "Tout raconter à Johnson, sans rien garder",
"suite": [
"Johnson vous écoute assis sur le bord de sa couchette, les yeux fermés, le bras encore raide de sa blessure de la tour. Vous lui racontez tout, la négociation de Montréal, la carte, la voix d’Ishida, et même ce que vous avez ressenti en l’écoutant. Quand vous posez la carte sur la table, il la prend et l’approche de la flamme de son briquet sans un mot.",
"Le plastique noir se tord et fond lentement. « Merci de me l’avoir dit », murmure-t-il en regardant les dernières gouttes tomber dans le cendrier. C’est tout ce qu’il dit ce soir-là.",
"Deux jours plus tard, il vous confie la clé d’un coffre scellé dans la cale arrière du Pearl, celui que personne n’a le droit d’ouvrir. Il ne vous dit pas ce qu’il contient. Depuis la salle blanche, vous ne l’aviez jamais vu faire confiance à quelqu’un."
],
"effets": [
{
"t": "rel",
"id": "chang",
"d": 1
}
]
}
]
},
"kofi": {
"titre": "Le nœud fantôme",
"recit": [
"Le fragment est toujours là où vous l’avez caché, dix-neuf jours avant la tour : quelques kilo-octets de dialogue entre EVE et une itération qui la suppliait de ne pas l’effacer, enfouis dans un nœud privé sur un serveur public de Tacoma. Vous ne l’avez jamais relu. Vous savez par cœur la dernière ligne, et cela suffit.",
"Cette nuit, une alerte silencieuse vous tire du sommeil. Quelqu’un a ouvert le nœud.",
"Le journal d’accès donne un pseudo, HANA_404, et un code d’intrusion que vous démontez en vingt minutes : brillant, brouillon, écrit par quelqu’un qui a tout appris seul et trop vite. Le genre de code que vous écriviez à quinze ans dans les cybercafés d’Accra. L’intruse n’a rien volé. Elle a seulement laissé un fichier texte à la racine du nœud : « C’est qui, IRIS ? Et pourquoi elle a peur ? »",
"Le même jour, Lace vous fait savoir par un intermédiaire qu’un acheteur discret paierait cher « tout ce qui touche aux IA d’EVO ». Le fragment vaut une petite fortune. Il vaut peut-être aussi votre vie, et celle de la gamine qui vient de le lire."
],
"choix": [
{
"c": "A",
"label": "Tout effacer, le nœud comme le message",
"suite": [
"Vous payez un nettoyeur de données de Puyallup pour brûler le nœud, ses sauvegardes, ses journaux et les journaux de ses journaux. Cinq cents nuyens, le prix habituel de l’oubli dans les Barrens. Il travaille toute une nuit et vous montre, au matin, des secteurs remplis de zéros.",
"Pendant des semaines, vous vérifiez chaque nuit que rien n’a survécu. Vous fouillez les caches, les miroirs, les archives des moteurs de recherche. Rien n’a survécu. Vous dormez encore moins qu’avant.",
"HANA_404 ne réapparaît nulle part. Parfois, vous vous demandez si elle a gardé une copie, et si elle se pose encore la question."
],
"effets": [
{
"t": "ny",
"v": -500
}
]
},
{
"c": "B",
"label": "Vendre le fragment par l’intermédiaire de Lace",
"suite": [
"Lace vous reçoit au bar du LoveLace, avant l’ouverture, entre les verres retournés et les néons éteints. Elle ne pose aucune question sur ce que contient la puce. Elle la fait glisser dans son décolleté, prend sa commission et vous tend un créditube de cinq mille nuyens avec le sourire d’une femme qui vient d’apprendre quelque chose sur vous.",
"Vous ne saurez jamais qui a acheté la peur d’IRIS. Un service de renseignement corporatiste, un collectionneur, un fanatique des IA, peut-être Mitsuhama elle-même.",
"Certaines nuits, vous imaginez quelqu’un, quelque part, qui écoute en boucle une voix synthétique supplier qu’on la laisse vivre. Vous mettez un casque et vous travaillez jusqu’à ce que l’image s’en aille."
],
"effets": [
{
"t": "ny",
"v": 5000
},
{
"t": "rel",
"id": "lace",
"d": 1
}
]
},
{
"c": "C",
"label": "Répondre à HANA_404 et la rencontrer",
"suite": [
"Vous lui donnez rendez-vous dans une laverie automatique ouverte toute la nuit, près des quais. Elle a dix-neuf ans, un deck rafistolé au chatterton, des cheveux teints en vert délavé et les yeux de quelqu’un qui n’a pas dormi depuis trois jours. Elle s’attendait à un vieux corpo en costume. Elle vous dévisage longtemps avant de s’asseoir.",
"Vous passez la nuit à lui apprendre à effacer ses traces, ce qu’elle aurait dû faire avant d’entrer chez vous. Elle apprend vite, beaucoup plus vite que vous ne l’auriez cru. Vers quatre heures, entre deux cycles de séchage, elle vous parle de sa meilleure amie, Yuki, qui a disparu depuis deux semaines et ne répond plus à personne.",
"En partant, elle griffonne un numéro sur le dos de votre main. « Mon vrai numéro. Si un jour t’as besoin de quelqu’un qui connaît Tacoma par en dessous. » Elle ne vous a pas reparlé d’IRIS. Vous savez qu’elle n’a pas oublié."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "hana"
}
]
}
]
},
"malik": {
"titre": "La fosse de Puyallup",
"recit": [
"Les combats ont lieu le samedi soir dans un ancien bassin de rétention, sous les Barrens, au bout d’un tunnel que les Rusty Nails éclairent avec des guirlandes de chantier. Vous y êtes descendu pour regarder, rien de plus. On vous a reconnu quand même : un troll sans un gramme de chrome, qui se déplace sans bruit et ne boit rien, cela se remarque dans une foule qui sent la bière de soja et la sueur.",
"À l’entracte, l’organisateur, un nain édenté aux doigts couverts de bagues, vient s’asseoir à côté de vous. Il vous propose deux mille cinq cents nuyens pour un seul combat, le dernier de la soirée.",
"Il vous montre votre adversaire du menton : un gamin troll de quinze ans, éveillé comme vous, acheté le mois dernier à une famille de Redmond qui ne pouvait plus le nourrir. Il est assis seul sur un banc, au bord de la fosse, et il serre et desserre les poings sans s’en rendre compte. Il a vos mains, votre colère, et personne pour lui apprendre à la tenir.",
"De l’autre côté de la fosse, Grizz compte les paris sur une tablette crasseuse. Il lève les yeux et vous adresse un petit signe de tête. Le gamin, lui, ne vous regarde pas. Il fixe le sable, exactement comme vous le fixiez à son âge, à Lagos, avant de comprendre qu’on pouvait refuser de se battre."
],
"choix": [
{
"c": "A",
"label": "Combattre, gagner vite et proprement",
"suite": [
"Vous descendez dans la fosse en retirant votre chemise. Le gamin charge dès le signal, de toute sa masse, comme on le lui a appris. Vous le laissez venir, vous pivotez, et vous frappez une seule fois, à l’endroit exact où le souffle s’arrête sans que rien ne se brise. Il tombe à genoux, puis sur le côté. Le combat a duré onze secondes.",
"La foule hurle sa déception, puis, quand elle comprend ce qu’elle vient de voir, son admiration. Grizz vous paie lui-même, en liquide, sous les guirlandes. « Reviens quand tu veux, Silence. Tu fais monter les paris. »",
"En remontant le tunnel, vous cherchez le gamin des yeux. L’organisateur hausse les épaules : il a déjà été revendu, à un autre circuit, plus au sud."
],
"effets": [
{
"t": "ny",
"v": 2500
},
{
"t": "rel",
"id": "grizz",
"d": 1
}
]
},
{
"c": "B",
"label": "Refuser, et aller méditer auprès du Vieux Chaman",
"suite": [
"Vous vous levez sans répondre et vous remontez le tunnel sous les sifflets. Dehors, il pleut. Le Vieux Chaman vous attend à la sortie, assis sur une caisse retournée, comme s’il savait depuis le matin que vous sortiriez par là.",
"Il ne dit rien. Il s’assoit à côté de vous sous la pluie, et vous restez ainsi toute la nuit, sans parler, pendant que les combats continuent sous vos pieds et que la foule gronde par vagues. Vers l’aube, la pluie s’arrête.",
"« Ta colère n’est pas ton ennemie, dit-il enfin en se levant. Elle attend que tu lui donnes un nom. » Depuis cette nuit-là, vos méditations de 05:30 ne sont plus tout à fait silencieuses : quelque chose, en vous, a commencé à répondre."
],
"effets": [
{
"t": "rel",
"id": "chaman",
"d": 1
}
]
},
{
"c": "C",
"label": "Racheter le contrat du gamin",
"suite": [
"Trois mille nuyens : c’est le prix d’un enfant à Puyallup, cette année-là. Vous les posez en créditubes sur la table pliante de l’organisateur, qui les compte deux fois en vous regardant de travers. De l’autre côté de la fosse, Grizz a cessé de compter les paris. Vous venez de lui coûter la meilleure affiche de la saison, et il vous fixe longtemps sans rien dire.",
"Le gamin s’appelle Obi. Il marche derrière vous jusqu’au Pearl, à trois pas, sans poser de question. Il ne vous remercie pas. Il ne sait pas encore comment on fait, et vous ne le saviez pas non plus à son âge.",
"Le lendemain matin, à 05:30, il s’assoit à côté de vous sur le pont, en tailleur, les mains ouvertes sur les genoux. Il vous imite mal. Vous ne le corrigez pas."
],
"effets": [
{
"t": "ny",
"v": -3000
},
{
"t": "rel",
"id": "grizz",
"d": -1
}
]
}
]
},
"mei": {
"titre": "Le bourdonnement",
"recit": [
"Vous avez installé deux ruches sur le toit de la timonerie du Pearl la première semaine, sans demander la permission à personne. Grizz a haussé les épaules, IRIS a calculé l’ensoleillement, et les abeilles se sont acclimatées à la pluie acide mieux que vous ne l’espériez. Elles vont bien. C’est vous qui allez mal.",
"Le bourdonnement est revenu. Le même que dans les laboratoires du sous-sol de l’arcologie, que vous pensiez avoir laissé là-bas avec vos focus et votre médaillon de jade. Vous l’entendez dans l’astral, au-dessus de Puyallup, certaines nuits sans lune. Il ne ressemble à aucun esprit que vous connaissiez : il est trop régulier, trop patient, comme une ruche immense qui respirerait sous la ville.",
"Ces nuits-là, vos abeilles se massent contre la paroi nord des ruches, toutes tournées dans la même direction, et elles ne dorment pas.",
"Votre carnet compte maintenant quarante-deux pages d’observations, de relevés, de dates et de croquis de cartes. Aucune ne s’explique. Il faudrait le montrer à quelqu’un, mais vous ne voyez personne à qui l’on puisse dire, sans passer pour folle, qu’on entend chanter une ville."
],
"choix": [
{
"c": "A",
"label": "Garder le secret et renforcer vos protections",
"suite": [
"Vous descendez au Marché des Cendres acheter de quoi tracer un cercle de protection permanent : de l’encre d’argent, du sel consacré, trois bougies de cire d’abeille que vous coulez vous-même. Mille cinq cents nuyens. Vous passez une nuit entière à dessiner le cercle autour des ruches et de votre couchette, à genoux sur le métal mouillé.",
"Le bourdonnement ne franchit plus le cercle. Il tourne autour, patiemment, nuit après nuit, sans jamais forcer. Cela vous inquiète davantage que s’il essayait d’entrer.",
"Vous continuez à remplir le carnet, seule, d’une écriture de plus en plus serrée. Il en est à soixante pages à la fin du mois."
],
"effets": [
{
"t": "ny",
"v": -1500
}
]
},
{
"c": "B",
"label": "Montrer le carnet à Bohr",
"suite": [
"Bohr vous reçoit dans son atelier, porte close, et lit vos quarante-deux pages debout devant sa table de marbre, sans lever les yeux une seule fois. Il revient en arrière à deux reprises, vers les pages des nuits sans lune. Puis il referme le carnet très doucement.",
"« Vous avez raison d’avoir peur », dit-il, sans chercher à vous rassurer, du ton d’un médecin qui annonce un diagnostic. Il glisse une carte de visite gravée entre les dernières pages et vous rend le carnet.",
"« Notez tout. L’heure, la direction, ce que font vos abeilles. Et revenez me voir chaque mois. Je veux savoir le jour où le bruit changera. » Vous ne lui demandez pas ce qui se passera ce jour-là. Il ne vous le dirait pas."
],
"effets": [
{
"t": "rel",
"id": "bohr",
"d": 1
}
]
},
{
"c": "C",
"label": "Demander au Vieux Chaman d’écouter avec vous",
"suite": [
"Il monte sur le toit de la timonerie une nuit de lune noire, pieds nus malgré le métal glacé, et s’assoit entre les deux ruches. Les abeilles se posent sur ses épaules et ses bras sans le piquer. Il écoute longtemps, la tête penchée, les yeux fermés.",
"Puis il sourit, et ce sourire vous glace davantage que le bruit lui-même. « Ce ne sont pas des abeilles qui chantent, petite sœur. Mais elles, elles ont compris avant nous. »",
"Il redescend sans rien ajouter. Depuis, il revient chaque mois, la nuit de la lune noire, s’asseoir entre les ruches. Il n’explique jamais rien. Vous avez cessé de lui poser des questions, et vous vous asseyez à côté de lui."
],
"effets": [
{
"t": "rel",
"id": "chaman",
"d": 1
}
]
}
]
},
"sasha": {
"titre": "Baba Vera",
"recit": [
"Frau Helga vous attend au pied de votre moto, à la sortie du Marché des Cendres, les bras croisés sur sa veste de cuir et Vanko à deux pas derrière elle. Elle ne vous a pas fait suivre : elle savait simplement que vous finiriez par passer par là.",
"« Ta grand-mère demande de tes nouvelles, dit-elle en guise de bonjour. Elle croit que tu pilotes des hélicoptères pour une corpo, quelque part en Sibérie. Elle n’a pas tout à fait tort, n’est-ce pas ? »",
"La Vory a un colis à faire passer de l’autre côté du Sound, de nuit, sous les radars de Lone Star. Vingt minutes de vol en rase-mottes, quatre mille nuyens, et personne d’autre à Tacoma ne sait voler aussi bas. Helga ne dit pas ce qu’il y a dans le colis, et vous savez qu’il vaut mieux ne pas le demander. « Ta famille nous doit encore le voyage depuis Vladivostok, ajoute-t-elle. Quelqu’un doit payer. » Elle n’a pas besoin de préciser ce qui arrivera à cette famille si vous refusez.",
"Au-dessus du marché, au troisième étage d’un immeuble de briques, une fenêtre est éclairée. Baba Vera a toujours laissé une lampe allumée pour vous, même quand vous étiez de l’autre côté du Pacifique, même le jour où EVO a annoncé votre mort."
],
"choix": [
{
"c": "A",
"label": "Faire le vol, sans poser de question",
"suite": [
"Vingt-deux minutes, feux éteints, à trois mètres au-dessus des vagues noires du Sound, en suivant à l’oreille les balayages des radars de Lone Star. Vous posez l’hélicoptère sur un ponton pourri de l’île de Vashon, où deux hommes sans visage déchargent le colis. Il est long, lourd, et il ne bouge pas. Vous décidez de ne pas y penser.",
"Helga vous paie elle-même au retour, dans le hangar, et vous tapote la joue comme à une petite fille. « Tu es bien une Orlova. Ça se voit quand tu voles. »",
"Cette nuit-là, la lampe de Baba Vera est toujours allumée quand vous passez sous sa fenêtre. Vous ne montez pas."
],
"effets": [
{
"t": "ny",
"v": 4000
},
{
"t": "rel",
"id": "helga",
"d": 1
}
]
},
{
"c": "B",
"label": "Refuser, et monter voir Baba Vera",
"suite": [
"Vous passez devant Helga sans lui répondre et vous montez l’escalier de briques quatre à quatre. Baba Vera vous ouvre en tablier, une cuillère en bois à la main. Elle vous regarde, vous gifle une fois, très fort, puis vous serre contre elle pendant une éternité, en marmonnant en russe des choses que vous n’aviez plus entendues depuis l’enfance. Elle sent le chou et la poudre de riz.",
"Elle vous fait asseoir dans la cuisine et vous sert un bol de bortsch sans vous demander où vous étiez ni pourquoi on vous disait morte. Elle ne vous le demandera jamais. Mais désormais sa porte vous est ouverte, et dans ce quartier, une vieille femme qui ne sort plus de chez elle sait tout ce qui s’y passe.",
"Quand vous redescendez, très tard, Helga et Vanko ont disparu. Vous savez qu’ils n’ont pas oublié."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "vera"
},
{
"t": "rel",
"id": "helga",
"d": -1
}
]
},
{
"c": "C",
"label": "Racheter la dette de la famille Orlova",
"suite": [
"Vous posez trois mille nuyens en créditubes sur la selle de la moto. « Pour ce que ma famille vous doit. Tout ce qu’elle vous doit. Je ne vole pas pour vous. » Vanko fait un pas en avant. Helga l’arrête d’un geste, compte les créditubes, puis éclate de rire, sans méchanceté.",
"« Une Orlova qui paie au lieu de voler. Ta grand-mère va en mourir de honte. » Elle empoche l’argent et s’en va, Vanko sur ses talons. Elle a pris l’argent, et pour la Vory, c’est une parole donnée : la dette est éteinte.",
"Ce soir-là, pour la première fois depuis vingt ans, Baba Vera ferme sa fenêtre et éteint sa lampe avant minuit. Le lendemain, elle vous appelle pour vous demander si vous mangez assez."
],
"effets": [
{
"t": "ny",
"v": -3000
},
{
"t": "contact",
"op": "+",
"id": "vera"
}
]
}
]
}
}
},
{
"id": "i2",
"titre": "Entre deux runs",
"sous": "Intermède 2 · juin-juillet 2080",
"intro": "Les semaines qui suivent l’affaire Tanaka ressemblent à une convalescence. Tacoma-Sud reste nerveuse, mais les quais rouvrent, le LoveLace aussi, sous un gérant nommé par Kumo, qui ne connaît le nom de personne. Le Pearl prend des habitudes : le ragoût de Jo le dimanche, les abeilles de Mei sur la timonerie, la musique de Kofi à travers la cloison à 3 h du matin. IRIS a appris à baisser le chauffage quand tout le monde dort. Puis, un jour de juin, chacun de vous reçoit quelque chose qu’il n’attendait pas.",
"saynetes": {
"jo": {
"titre": "Fin d’année scolaire",
"recit": [
"La lettre arrive chez Tala, pas chez vous : vous êtes mort, et les morts ne reçoivent pas de courrier de l’école. Elle vous l’envoie en photo sur le commlink cousu dans votre gilet, sans un mot d’accompagnement. Vous la lisez trois fois dans la cale du Pearl, assis sur un bidon d’huile.",
"L’école du 41e étage de l’arcologie remercie la famille Tallbear pour ces années de confiance. Le programme de bourse EVO réservé aux enfants du personnel de terrain prend fin au 30 juin, « suite au décès de l’agent concerné ». Pour garder Winona et Elan l’an prochain, il faut 4 000 ¥ avant le 15 août. Sinon, leurs badges seront désactivés le jour de la rentrée.",
"Le soir, Tala appelle. On entend la télévision derrière elle, et la voix d’Elan qui se dispute avec sa sœur pour la télécommande.",
"« Ils ne savent pas encore », dit-elle. « Winona a gagné le concours de sciences, la semaine dernière. Un robot qui trie les déchets. Elle voulait te l’envoyer. Je lui ai dit que tu n’avais plus de messagerie, là où tu étais. »",
"Un silence.",
"« Je peux les inscrire à l’école du Conseil, à Puyallup. Ma cousine y enseigne. Ce n’est pas l’arcologie. Mais c’est chez nous. »",
"Elle n’ajoute rien. Elle ne vous demande jamais rien. C’est ce qui rend tout si difficile."
],
"choix": [
{
"c": "A",
"label": "Payer l’année, en créditubes anonymes",
"suite": [
"Il vous faut deux semaines pour réunir la somme sans que rien ne remonte jusqu’à vous : trois créditubes, trois banques automatiques, trois quartiers. Vous les envoyez à Tala dans une boîte de thé, avec un mot qui ne porte pas de signature.",
"Elle ne vous remercie pas au téléphone. Elle dit seulement : « Winona a demandé qui payait. Je lui ai dit que c’était un ami de son père. Elle a dit que son père n’avait pas d’amis. »",
"Vous riez. C’est la première fois depuis la clinique.",
"En septembre, une photo arrive sur le commlink : deux enfants en uniforme gris, devant l’ascenseur du 41e étage, qui font la grimace à l’objectif. Vous la gardez. Vous n’avez rien d’autre à garder."
],
"effets": [
{
"t": "ny",
"v": -4000
}
]
},
{
"c": "B",
"label": "Demander à Kumo un travail payé d’avance",
"suite": [
"Kumo vous reçoit au Soy-Joy, où chaque micro enregistre. Vous dites la vérité, ou presque : vous avez besoin d’argent vite, et vous ne voulez pas savoir pour quoi.",
"Il réfléchit le temps de finir son thé. « Un homme me doit de l’argent à Fife. Il ne veut pas payer. Il paiera si un ork de deux mètres vient s’asseoir chez lui pendant une heure, sans rien dire. »",
"Vous y allez. Vous vous asseyez. Vous ne dites rien. L’homme paie au bout de quarante minutes. Il pleurait, à la fin, et vous ne l’avez pas touché.",
"Kumo vous verse 4 000 ¥ le soir même, et vous les envoyez à Tala sans les compter. « Vous êtes un homme reposant, Tallbear-san. Je vous rappellerai. »"
],
"effets": [
{
"t": "rel",
"id": "kumo",
"d": 1
},
{
"t": "note",
"txt": "L’année scolaire est payée, sans dépense",
"pj": 1
},
{
"t": "note",
"txt": "Jo doit un service à Kumo",
"ph": "III",
"pj": 1
}
]
},
{
"c": "C",
"label": "Dire oui à l’école du Conseil, et aller les voir partir",
"suite": [
"Le jour du déménagement, vous êtes au bout de la rue, dans une voiture volée, capuche baissée. Tala charge les cartons dans un pick-up de la réserve. Winona porte son robot dans les bras comme un chat. Elan traîne un sac plus grand que lui.",
"Au dernier moment, Winona se retourne et regarde la rue, exactement dans votre direction. Elle ne peut pas vous voir à travers le pare-brise teinté. Elle regarde quand même.",
"Tala monte au volant sans un regard. Mais en passant devant votre voiture, elle ralentit, juste un peu, et pose deux doigts sur la vitre.",
"Le soir, un message arrive : « Ils seront bien. Toi, sois prudent. Quelqu’un en gris prenait des photos de la rue. »"
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "tala",
"ou": 1
},
{
"t": "note",
"txt": "Jo a été vu à Puyallup",
"ph": "III"
}
]
}
]
},
"ines": {
"titre": "Le thé de Mlle Ishida",
"recit": [
"Depuis le bureau de Tanaka, vous ne pensez qu’à la carte. Deux rectangles noirs, sans nom, avec le même numéro : l’un dans votre étui à stylos, l’autre sous le portrait d’une jeune fille, chez un Oyabun. Mitsuhama ne distribue pas ses cartes au hasard.",
"L’invitation arrive le 3 juin, imprimée sur un papier épais qui sent le cèdre : un salon de thé d’International District, 16 h, « pour parler de nos amis communs ». Pas de signature. Il n’en faut pas.",
"Mlle Ishida vous attend dans une alcôve, une théière en fonte devant elle, un dossier fermé à côté de la théière. Elle est plus jeune que sa voix. Elle vous sert sans vous demander si vous voulez du thé.",
"« Vous avez rencontré Park Ji-Woo, d’une certaine façon. Vous avez vu son hôte, vous avez vu ses comptes. Mon employeur aimerait les voir aussi. » Elle pousse le dossier vers vous du bout d’un doigt. « Et il aimerait savoir pourquoi des Agents d’EVO, qui sont morts, s’intéressent tant à Tacoma. »",
"Givre est si froid sur votre nuque que la vapeur du thé se fige en givre au bord de votre tasse. Mlle Ishida le remarque. Elle sourit.",
"« Votre ami n’aime pas les gens qui posent des questions. Moi, je les aime beaucoup. »"
],
"choix": [
{
"c": "A",
"label": "Lui vendre ce que vous savez des Anneaux, et rien d’autre",
"suite": [
"Vous parlez des Anneaux, de Gino, du karaoké, des virements. Vous ne dites pas un mot d’EVO. Mlle Ishida note tout d’une écriture minuscule, sur un carnet de papier, ce que personne ne fait plus.",
"Elle vous paie en créditube certifié et ne pose pas la seconde question. Elle sait qu’elle reviendra la poser.",
"En partant, elle laisse un détail sur la table, comme on laisse un pourboire : « Mon employeur s’intéresse aussi à Glow City, ces temps-ci. Des signaux étranges, sur des fréquences très basses. Si vous entendez parler de quelque chose qui pousse là-bas, je paierai mieux. »"
],
"effets": [
{
"t": "ny",
"v": 4000
},
{
"t": "contact",
"op": "+",
"id": "ishida",
"ou": 1
},
{
"t": "fac",
"id": "anneaux",
"d": -1
}
]
},
{
"c": "B",
"label": "Refuser, et tout raconter à M. Johnson",
"suite": [
"Johnson écoute en regardant la pluie sur le hublot du carré. Quand vous parlez de la carte chez Tanaka, il ferme les yeux une seconde.",
"« Mitsuhama achète tout le monde à Tacoma, les Yakuza d’abord. » Il se tourne vers vous. « Vous avez bien fait de refuser. Pas parce que c’était dangereux. Parce qu’elle vous aurait achetée en vous laissant croire que vous aviez choisi. »",
"Il reprend votre carte, la regarde longtemps, puis vous la rend.",
"« Gardez-la. Un jour, il faudra peut-être l’appeler. Ce jour-là, je veux que ce soit nous qui choisissions l’heure. »"
],
"effets": [
{
"t": "rel",
"id": "chang",
"d": 1
}
]
},
{
"c": "C",
"label": "Laisser Givre suivre Mlle Ishida après le rendez-vous",
"suite": [
"Vous la laissez partir, puis vous libérez Givre dans son sillage. Il revient trois heures plus tard, si épuisé que l’air de votre cabine ne gèle même plus.",
"Il vous montre ce qu’il a vu : un bureau sans fenêtre dans une tour de Mitsuhama, à Bellevue ; des écrans couverts de cartes de Glow City ; une courbe qui monte et descend avec une régularité de cœur endormi ; et Mlle Ishida, debout devant les écrans, qui ne sourit plus du tout.",
"Au moment où Givre allait repartir, elle a levé la tête vers le coin du plafond où il se tenait. Elle n’a rien dit. Elle a seulement incliné la tête, très poliment, comme on salue quelqu’un qu’on n’a pas invité."
],
"effets": [
{
"t": "note",
"txt": "Mitsuhama surveille des émissions anormales venues de Glow City",
"ph": "III",
"pj": 1
},
{
"t": "note",
"txt": "Givre reste affaibli : −1 aux jets de Sorcellerie d’Inès à la première scène de la phase III",
"ph": "III",
"pj": 1
}
]
}
]
},
"kofi": {
"titre": "La clé sans icône",
"recit": [
"Vous avez cherché pendant trois semaines. La ligne sans icône, dans l’hôte du Golden Dragon, portait une signature que vous connaissiez : la même clé que dans le journal d’EVE que vous n’auriez jamais dû voir, celui où une itération suppliait qu’on ne l’efface pas. EVE était là. Elle regardait les Anneaux comme elle vous regarde, sans rien toucher.",
"Une nuit, la clé réapparaît. Pas sur le Golden Dragon : sur un hôte de MCT, une station de mesure perdue au bord de Glow City, qui ne sert à rien d’autre qu’à enregistrer des radiations. La clé n’y fait rien. Elle écoute une courbe, une onde très lente, si lente qu’il faut des heures pour voir qu’elle bouge.",
"Vous restez devant l’écran jusqu’à l’aube, avec votre musique dans le casque, sans la mettre en marche.",
"Le matin, Hana « 404 » vous envoie un message, comme si elle lisait par-dessus votre épaule : « Tu regardes la station G-7 de MCT ? Moi aussi. Il y a quelque chose qui chante, là- dessous. Et il y a une IA qui écoute. Tu sais à qui elle est ? »",
"Vous ne répondez pas tout de suite. Dans le carré, IRIS a baissé le chauffage d’un degré, comme chaque nuit à la même heure. Vous vous demandez, pour la première fois, si elle le fait pour vous ou pour quelqu’un d’autre."
],
"choix": [
{
"c": "A",
"label": "Remonter la clé jusqu’à sa source",
"suite": [
"Vous passez deux nuits à remonter la clé, de relais en relais, en effaçant vos traces derrière vous. Le troisième relais est un serveur de l’arcologie EVO. Le quatrième n’existe pas.",
"À 4 h 12, votre deck s’éteint tout seul. Puis l’écran se rallume, noir, avec une ligne blanche au milieu :",
"*Bonne nuit, Kofi. Tu devrais dormir. Je veille sur la station G-7. Bientôt, je vous dirai pourquoi.*",
"Vous ne dormez pas. Mais vous éteignez le deck."
],
"effets": [
{
"t": "note",
"txt": "EVE sait que Kofi la surveille",
"ph": "III"
}
]
},
{
"c": "B",
"label": "Répondre à Hana et chercher ensemble",
"suite": [
"Vous retrouvez Hana dans une laverie automatique ouverte toute la nuit, près des quais, entre deux machines qui tournent à vide. Elle a apporté des nouilles froides et un deck rafistolé au chatterton.",
"À deux, vous copiez six semaines de relevés de la station G-7. La courbe est là, régulière, patiente. Hana la passe dans un convertisseur audio, pour voir. Ce qui sort des haut- parleurs de son deck ressemble à une respiration très lente, avec, au fond, un bourdonnement.",
"Hana coupe le son. « Je n’aime pas ça », dit-elle. « On dirait que ça dort. Et que ça rêve. »"
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "hana",
"ou": 1
},
{
"t": "note",
"txt": "Kofi a les relevés de la station G-7",
"ph": "III",
"pj": 1
}
]
},
{
"c": "C",
"label": "Effacer votre nœud privé, et ne plus jamais chercher",
"suite": [
"Vous effacez le nœud privé, le fragment, les copies et vos notes. Vous revendez votre vieux deck d’entraînement, celui d’Accra, à un gamin du marché qui vous le paie en liquide en souriant comme si c’était Noël.",
"Les nuits suivantes, vous composez. Un morceau entier, sur un rythme de highlife, avec une basse très lente dessous, que vous n’arrivez pas à enlever. Vous ne savez pas d’où elle vient. Vous l’appelez *G-7*, sans savoir pourquoi, et vous ne le faites écouter à personne."
],
"effets": [
{
"t": "ny",
"v": 1000
},
{
"t": "note",
"txt": "Kofi ne saura rien de plus avant la phase III",
"ph": "III"
}
]
}
]
},
"malik": {
"titre": "La revanche de Tonino",
"recit": [
"Tonino vous attend à la sortie du Pearl un mardi matin, à 5 h 40, au moment exact où vous finissez de méditer. Il a dû se renseigner sur vos horaires. Il porte un survêtement trop petit pour lui et il tient deux cafés dans ses énormes mains.",
"« J’ai perdu une seule fois dans ma vie, contre un adepte », dit-il en vous tendant un gobelet. « Au Gant de Velours, l’autre soir, j’ai senti que j’allais perdre une deuxième fois. Vous vous êtes arrêté. Pourquoi ? »",
"Vous ne répondez pas. Il hoche la tête, comme si c’était une réponse.",
"« M. Mancini organise une soirée spéciale, le 20 juin. Pas des reprises de deux minutes : un vrai combat, sans limite de temps, jusqu’à ce qu’un des deux ne se relève pas. Cinq mille nuyens pour le vainqueur. Les gens du Golden Dragon seront là, et des Russes, et des Japonais. Tout le monde veut voir le troll qui ne dit rien. »",
"Il finit son café d’une gorgée.",
"« Moi, je veux juste savoir. »",
"Le soir même, sur votre commlink, un autre message, de Declan Doyle : « J’ai besoin de quelqu’un qui sait entrer sans bruit. Une nuit, sans badge, sans rapport. Gino Lombardi n’a pas fini de nuire. »"
],
"choix": [
{
"c": "A",
"label": "Accepter le combat de Tonino",
"suite": [
"La salle du Gant de Velours est si pleine qu’on ne voit plus les cordes du ring. Tonino frappe comme un mur qui tombe. Vous l’évitez onze minutes, puis vous le touchez une fois, sous le sternum, là où le souffle s’arrête sans que rien ne casse.",
"Il tombe à genoux. Il essaie de se relever, deux fois. La salle hurle de le voir finir. Vous restez immobile, les mains ouvertes, jusqu’à ce que l’arbitre comprenne que vous ne frapperez plus.",
"En sortant, Tonino vous attrape le bras. Il ne dit rien. Il hoche la tête, encore une fois.",
"Au premier rang, un homme au chapeau mou et aux chaînes d’or applaudit lentement. Il n’a pas parié."
],
"effets": [
{
"t": "ny",
"v": 5000
},
{
"t": "fac",
"id": "famiglia",
"d": 1
},
{
"t": "note",
"txt": "Malik a été vu par les Anneaux",
"ph": "III"
}
]
},
{
"c": "B",
"label": "Refuser, et proposer à Tonino de s’entraîner avec vous",
"suite": [
"Vous lui rendez son gobelet vide. « Je ne me bats plus pour qu’on me regarde. »",
"Il fronce les sourcils, longtemps. Puis il demande, presque timidement : « Et pour apprendre, vous vous battez ? »",
"Le lendemain matin, à 5 h 30, il est sur le quai, en survêtement trop petit. Vous lui apprenez à respirer avant d’apprendre à frapper. Il est mauvais. Il revient quand même, tous les matins pendant un mois, et vous parle un peu plus chaque jour : de sa mère à Naples, de la fille qu’il n’ose pas inviter, de M. Mancini qui ne boit jamais le vin qu’on lui sert."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "tonino",
"ou": 1
}
]
},
{
"c": "C",
"label": "Accompagner Doyle chez Gino Lombardi",
"suite": [
"Gino se cache dans une maison de Ruston, chez une veuve qui ne sait rien de lui. Doyle se gare au coin de la rue à 2 h. Vous entrez par une fenêtre de la cuisine sans réveiller la veuve. Gino dort dans un fauteuil, un pistolet sur les genoux, la télévision allumée sans le son.",
"Vous lui retirez le pistolet avant qu’il ouvre les yeux. Il vous regarde, puis il rit, un rire fatigué de vieil homme.",
"« Park m’a dit que vous viendriez. Il a dit que ce serait vous ou les Tanaka, et que vous seriez plus polis. »",
"Doyle l’emmène sans menottes. Il vous dépose sur le quai du Pearl à 4 h, sans un mot. Le lendemain, Gino n’apparaît dans aucun registre de Lone Star. Doyle ne répond pas à votre message."
],
"effets": [
{
"t": "rel",
"id": "doyle",
"d": 1
},
{
"t": "fac",
"id": "lonestar",
"d": 1
},
{
"t": "note",
"txt": "Gino Lombardi est arrêté, ou mort (à votre choix)",
"ph": "III"
}
]
}
]
},
"mei": {
"titre": "La ruche qui chante",
"recit": [
"Depuis le box 7, le bourdonnement ne vous quitte plus. Vous l’entendiez certaines nuits sans lune ; vous l’entendez maintenant chaque nuit, et il a une direction. Ce n’est plus seulement le sous-sol de l’arcologie. C’est le nord-est, de l’autre côté du lac Washington, là où la carte de Redmond devient une zone grise marquée « exclusion » : Glow City.",
"Vos abeilles l’ont compris avant vous. Elles se massent contre la paroi nord-est des ruches, toutes tournées dans la même direction, et une colonie entière a cessé de pondre.",
"Votre carnet compte quatre-vingt-dix pages. Vous avez fini par tracer une carte, en reportant la direction du bruit depuis le Pearl, depuis le LoveLace et depuis le toit du Golden Dragon. Les trois lignes se croisent au même endroit : un secteur de Glow City que les cartes de MCT appellent G-7.",
"Ce matin, en relevant les cadres, vous avez trouvé une abeille morte dans la ruche. Elle était couverte d’une poussière grise et fine, comme de la cendre. Aucune de vos abeilles n’a jamais volé aussi loin.",
"Vous la gardez dans une boîte d’allumettes, sur votre couchette. Le soir, quand vous approchez la boîte de votre oreille, vous entendez encore le bourdonnement."
],
"choix": [
{
"c": "A",
"label": "Aller écouter seule au bord de Glow City",
"suite": [
"Vous prenez un bus jusqu’au bout de la ligne, puis vous marchez trois heures, dosimètre à la ceinture, jusqu’à la clôture de la zone d’exclusion. Vous vous asseyez dans l’herbe brûlée et vous écoutez.",
"Ici, le bourdonnement est assez fort pour faire vibrer vos dents. Il monte et descend avec une lenteur de marée. Sous lui, très loin, quelque chose répond. Une seule voix, aiguë, presque humaine.",
"Le dosimètre se met à clignoter orange. Vous restez encore dix minutes. Vous n’arrivez pas à partir.",
"En rentrant, vous avez de la fièvre pendant deux jours. Vous la notez dans le carnet, avec l’heure et la direction."
],
"effets": [
{
"t": "note",
"txt": "Mei connaît le chemin jusqu’au secteur G-7",
"ph": "III",
"pj": 1
},
{
"t": "note",
"txt": "Mei commence la phase III avec une blessure légère (radiations)",
"ph": "III",
"pj": 1
}
]
},
{
"c": "B",
"label": "Montrer la carte à M. Johnson",
"suite": [
"Johnson regarde votre carte et l’abeille grise sans rien dire, longtemps. Puis il pose le doigt sur le point où les trois lignes se croisent.",
"« G-7. » Il ne vous demande pas comment vous le savez. « EVE m’a demandé de ne pas vous en parler avant le mois prochain. »",
"Il vous rend la boîte d’allumettes avec une précaution que vous ne lui connaissiez pas.",
"« Je vous en parle quand même. MCT a sorti quelque chose de là-dessous. Quelque chose qui pousse. Préparez vos protections, docteur Zhao. Bientôt, vous irez écouter de près. »"
],
"effets": [
{
"t": "rel",
"id": "chang",
"d": 1
},
{
"t": "note",
"txt": "M. Johnson sait que Mei entend G-7",
"ph": "III"
}
]
},
{
"c": "C",
"label": "Envoyer une colonie vers le bruit",
"suite": [
"Vous ouvrez la ruche qui ne pond plus, la nuit, et vous laissez la reine sortir. La colonie la suit en nuage, droit vers le nord-est, sans hésiter, comme si on l’avait appelée.",
"Vous la regardez disparaître au-dessus des grues des docks. Vous achetez une ruche neuve au Marché des Cendres le lendemain, pour remplacer l’autre.",
"La colonie ne revient pas. Mais une semaine plus tard, une seule abeille se pose sur votre main pendant que vous déjeunez sur le pont. Elle est grise de cendre. Elle reste là une minute, immobile, puis elle repart vers le nord-est.",
"Vous jureriez qu’elle est venue vous dire quelque chose."
],
"effets": [
{
"t": "ny",
"v": -1500
},
{
"t": "note",
"txt": "La colonie de Mei a disparu dans G-7 ; une abeille reviendra peut-être",
"ph": "III"
}
]
}
]
},
"sasha": {
"titre": "La photo de Grigori",
"recit": [
"Grigori vous attend devant la passerelle du Pearl, un soir de juin, sous un parapluie troué. Il ne monte pas à bord. Il vous tend une enveloppe en papier kraft, ramollie par la pluie, et il s’en va avant que vous l’ayez ouverte.",
"À l’intérieur, une photo papier, de celles qu’on n’imprime plus depuis longtemps. Les quais de Tacoma, en 2057, d’après la date au dos. Un homme et une femme jeunes, en ciré, devant un conteneur. L’homme vous ressemble tant que vous en avez le souffle coupé. La femme tient un bébé dans ses bras.",
"À côté d’eux, un troisième personnage, à demi tourné. Un homme en costume clair, un badge à la ceinture. Le logo du badge est flou, mais vous le reconnaîtriez entre mille : le symbole d’EVO.",
"Au dos, sous la date, d’une écriture tremblée, quelques mots en russe : *Il est venu avant. Bien avant toi. Vera.*",
"Pour vos dossiers, EVO vous a sortie de la Vory à quatorze ans, par un programme de bourses. Orpheline de Seattle. C’est presque vrai, avez-vous toujours pensé. Ce soir, vous ne savez plus quelle partie l’était."
],
"choix": [
{
"c": "A",
"label": "Monter voir Baba Vera au-dessus du Marché des Cendres",
"suite": [
"Baba Vera vous ouvre en robe de chambre, une cigarette éteinte aux lèvres. Elle ne s’étonne pas de vous voir. Elle a mis deux tasses sur la table.",
"« Ton père travaillait pour eux, avant toi », dit-elle en russe, sans que vous ayez posé la question. « Des cargaisons. Des choses qu’on ne déclarait pas. L’homme en costume venait chaque mois. Quand ton père est mort, il est revenu une dernière fois. Il t’a regardée dormir. Et il a dit : celle-là, on la prendra plus tard. »",
"Elle allume enfin sa cigarette.",
"« Je ne te l’ai jamais dit parce que tu avais l’air heureuse de voler. »"
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "vera",
"ou": 1
},
{
"t": "fac",
"id": "vory",
"d": 1
}
]
},
{
"c": "B",
"label": "Montrer la photo à M. Johnson",
"suite": [
"Johnson regarde la photo une seconde de trop. Puis il la retourne, lit le mot en russe qu’il ne comprend pas, et vous la rend.",
"« Je ne sais pas qui est cet homme. » C’est vrai, peut-être. Mais il ne vous regarde pas en le disant.",
"Le lendemain, son commlink reste éteint toute la journée. Le surlendemain, il revient au Pearl avec des cernes jusqu’aux pommettes et vous dit seulement : « Ne montrez cette photo à personne d’autre. Pas même à EVE. »",
"C’est la première fois qu’il dit quelque chose contre elle."
],
"effets": [
{
"t": "rel",
"id": "chang",
"d": -1
},
{
"t": "note",
"txt": "Johnson cherche dans les archives d’EVO, en secret",
"ph": "III"
}
]
},
{
"c": "C",
"label": "Brûler la photo sur le pont du Pearl",
"suite": [
"Vous montez sur le pont, sous la pluie, et vous approchez la flamme d’un briquet du coin de la photo. Le papier est humide, il brûle mal. Il vous faut trois essais.",
"Vous regardez le visage de votre père noircir, puis celui de l’homme au badge. Le bébé brûle en dernier.",
"Quand vous redescendez, la voix d’IRIS sort du haut-parleur du carré, plus bas que d’habitude.",
"« J’ai vu la photo, avant. Par la caméra du pont. Je peux l’oublier, si tu me le demandes. »",
"Vous ne répondez pas. Elle ne l’oublie pas."
],
"effets": [
{
"t": "note",
"txt": "Sasha a brûlé la photo ; IRIS s’en souvient",
"ph": "III"
}
]
}
]
}
}
},
{
"id": "i3",
"titre": "Entre deux runs",
"sous": "Intermède 3 · août-octobre 2080",
"intro": "L’été s’éteint d’un coup, comme toujours à Tacoma. En septembre, la pluie revient et ne repart plus. L’argent de Glow City a réparé la coque, remplacé la machine à café, payé des dettes que personne n’avait avouées. Sur la table du carré, on a fini par faire une place au boîtier vert. On mange autour. Johnson passe moins souvent et reste plus longtemps. Un soir, il demande si l’un de vous a déjà vu un reçu d’EVO sans numéro, puis il parle d’autre chose. Et vers la mi-septembre, chacun de vous reçoit une visite, un appel, ou une idée qu’il n’arrive plus à chasser.",
"saynetes": {
"jo": {
"titre": "Quarante lits",
"recit": [
"Vous n’en avez parlé à personne. Il y avait un calendrier, dans le dortoir, au mois d’octobre 1963. Quelqu’un avait prévu les couvertures, les étiquettes, la hauteur des lits. Quelqu’un avait compté les enfants d’une ville et décidé qu’il en tiendrait quarante.",
"Vous dormez mal. Quand vous fermez les yeux, vous écrivez deux prénoms sur deux étiquettes.",
"Le 14 septembre, Tala appelle en plein jour, ce qu’elle ne fait jamais.",
"« Un homme est venu à la sortie de l’école. Costume gris, poli. Il a demandé à Winona si son père lui manquait. Elle lui a dit que ça ne le regardait pas. Il a trouvé ça drôle. Il lui a donné une carte, avec un numéro, au cas où. »",
"Vous demandez quel genre de carte. Vous connaissez déjà la réponse.",
"« Noire. Je l’ai jetée. » Un silence. « Non. Je l’ai gardée. Je me suis dit que tu voudrais la voir. »",
"Derrière elle, Elan chante faux, à pleins poumons, une publicité pour des nouilles.",
"« Il reviendra, Jo ?",
"– Oui. »",
"Elle ne pleure pas. Elle attend que vous disiez quelque chose d’utile."
],
"choix": [
{
"c": "A",
"label": "Les envoyer chez sa mère, sur les terres du Conseil",
"suite": [
"Il faut un camion, deux laissez-passer et un cousin qui ne pose pas de questions. Vous payez les trois.",
"Vous les regardez partir depuis le toit d’une laverie, avec des jumelles. Winona s’est assise à l’avant. Elle a mis la ceinture à son robot.",
"Trois jours plus tard, une photo arrive : une maison en bois, un lac, Elan qui tient un saumon presque aussi long que son bras. Dessous, un mot de Tala. « Pas de réseau ici. C’est la dernière photo. Je crois que c’est mieux. »",
"Vous regardez le saumon longtemps. Puis vous descendez à la cuisine et vous en mettez à fumer pour six."
],
"effets": [
{
"t": "ny",
"v": -3000
},
{
"t": "contact",
"op": "+",
"id": "tala",
"ou": 1
},
{
"t": "note",
"txt": "Les enfants de Jo sont hors d’atteinte jusqu’à la phase VI",
"ph": "VI",
"pj": 1
}
]
},
{
"c": "B",
"label": "Attendre l’homme en gris à la sortie de l’école",
"suite": [
"Il revient un jeudi. Vous le laissez marcher jusqu’à sa voiture, et vous vous asseyez à côté de lui.",
"Il est très calme. Il s’appelle Mori, il a deux filles, il fait ce qu’on lui dit. On lui a dit de retrouver un ork de deux mètres dont la photo est mauvaise.",
"« Qui vous l’a donnée ?",
"– La commandante Vasquez. Mais elle m’a dit de ne pas trop chercher. » Il a l’air de se demander encore pourquoi.",
"Vous lui prenez sa pile de cartes, et vous les cassez en deux, d’un coup. « Dites-lui merci. Et dites-lui que la prochaine fois, je ne monterai pas du côté passager. »"
],
"effets": [
{
"t": "fac",
"id": "mct",
"d": -1
},
{
"t": "note",
"txt": "Jo connaît le visage d’un agent de Mitsuhama, et lui connaît le sien",
"ph": "V",
"pj": 1
},
{
"t": "note",
"txt": "Vasquez a reçu un message de Jo",
"ph": "V"
}
]
},
{
"c": "C",
"label": "Demander à EVE de veiller sur eux",
"suite": [
"Vous n’avez jamais rien demandé à EVE. Vous ne savez pas comment on fait. Vous dites simplement, dans la cale, à voix haute : « J’ai deux enfants. »",
"« Je sais, Jo. » La réponse vient tout de suite, très douce. « Je les connais depuis la maternelle. Winona a peur du noir et ne veut pas qu’on le sache. Rentre dormir. Personne ne s’approchera d’eux. »",
"L’homme en gris ne revient pas. On ne le revoit nulle part.",
"Un soir, Tala raconte en riant que le robot de Winona s’est mis à lui souhaiter bonne nuit. « Elle dit qu’elle ne l’a pas programmé pour ça. »"
],
"effets": [
{
"t": "sync",
"v": 1
},
{
"t": "note",
"txt": "Les enfants de Jo sont protégés, partout et tout le temps",
"pj": 1
},
{
"t": "note",
"txt": "EVE a la voix de Winona et d’Elan",
"ph": "VI"
}
]
}
]
},
"ines": {
"titre": "La même carte",
"recit": [
"« Depuis quand avez-vous la vôtre ? »",
"Vous n’avez pas eu le temps de répondre à Vasquez, et la question est restée. Quelques mois avant Seattle, à Montréal. Un bar du Vieux-Port, une femme qui connaissait votre nom, un rectangle noir posé à côté de votre verre. Vous n’avez jamais appelé.",
"Vous posez la carte sur la tablette de votre cabine et vous la regardez comme un objet neuf. Une chasseuse de têtes de Mitsuhama vous l’a donnée. Hiroshi Tanaka a la même, sous le portrait de sa fille. Et la commandante d’une unité d’élite de Mitsuhama a la même. Pourquoi recruter une femme qu’on emploie déjà ?",
"Givre tourne autour du carton sans l’approcher. L’encre se couvre d’un voile blanc. Dans le coin, sous le givre, un chiffre minuscule apparaît, que la chaleur de la main avait toujours caché.",
"31.",
"Ce n’est pas une carte de visite. C’est un numéro d’ordre.",
"Vous restez longtemps assise, le carton entre deux doigts. Trente personnes avant vous. Vous êtes une femme de listes, et vous savez une chose sur les listes : on ne les dresse jamais par gentillesse."
],
"choix": [
{
"c": "A",
"label": "Appeler le numéro",
"suite": [
"Ça sonne deux fois.",
"« Mademoiselle Valadier. » C’est la voix de Mlle Ishida, et derrière elle le bruit d’une bouilloire. « J’avais parié sur Noël.",
"– Trente et unième. Et la commandante Vasquez ?",
"– Douzième. Monsieur Tanaka est le troisième. » Elle verse l’eau. « La Xénobiologie a un défaut : elle fait disparaître les gens qui l’ont vue travailler. Moi, j’aime savoir qui a vu quoi. Je leur donne un numéro avant qu’on leur donne une tombe. »",
"Le lendemain, 5 000 nuyens apparaissent sur un compte dont vous n’avez parlé à personne. Motif du virement : *fournitures, stylos*."
],
"effets": [
{
"t": "ny",
"v": 5000
},
{
"t": "contact",
"op": "+",
"id": "ishida",
"ou": 1
},
{
"t": "note",
"txt": "Ishida attend un service d’Inès",
"ph": "V"
}
]
},
{
"c": "B",
"label": "Retrouver Vasquez",
"suite": [
"Il vous faut deux semaines et beaucoup de cafés. Elle nage le mardi matin, à la piscine municipale de Renton, avant l’ouverture. Vous vous asseyez au bord, en tailleur, vos chaussures à la main et une écharpe sur le visage.",
"Elle fait encore quatre longueurs avant de s’arrêter devant vous.",
"« 2077, dit-elle. Après une opération où j’avais posé une question. On m’a donné une médaille et cette carte, la même semaine. Pas les mêmes gens.",
"– Vous avez appelé ?",
"– Non. Et vous ? »",
"Vous secouez la tête. Elle a un demi-sourire, le premier.",
"« Alors nous sommes deux lâches bien informées. » Elle remet ses lunettes. « Gardez votre écharpe. Je préfère ne pas savoir. Et ne revenez pas ici : je changerai de piscine. Je vous dirai laquelle. »"
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "vasquez",
"ou": 1
},
{
"t": "fac",
"id": "mct",
"d": -1
}
]
},
{
"c": "C",
"label": "Laisser Givre remonter le froid de la carte",
"suite": [
"Il revient à l’aube, et l’eau du verre, sur la tablette, a éclaté.",
"Il vous montre un tiroir, dans un bureau sans fenêtre, à Bellevue. Un registre en papier, une écriture minuscule. Trente et une lignes. Des noms, des dates, un métier.",
"Quatorze sont barrés à la règle. À la ligne vingt-neuf, l’encre est encore fraîche : *Navabi, A., biologiste*.",
"La ligne douze n’est pas barrée. La vôtre non plus. Mais quelqu’un a posé un crayon dans la pliure du registre, juste en dessous, bien parallèle, comme on prépare la table pour le lendemain.",
"Givre se roule en boule sur votre nuque. C’est la première fois qu’il a l’air d’avoir froid."
],
"effets": [
{
"t": "note",
"txt": "Givre reste affaibli : −1 au premier jet de Sorcellerie d’Inès, au début de la phase IV",
"ph": "IV",
"pj": 1
},
{
"t": "note",
"txt": "Inès a vu la liste d’Ishida",
"ph": "V",
"pj": 1
}
]
}
]
},
"kofi": {
"titre": "1 h 17",
"recit": [
"Vous avez refait le calcul tant de fois que vous ne voyez plus les chiffres. L’abri était coupé du monde. Pas de relais, pas d’antenne, un mètre vingt de béton. Et à 1 h 17, pendant que vous marchiez encore dans les ruines, quelqu’un a lu l’entrée J-2 de l’intérieur.",
"Vous connaissez la clé. Il restait à comprendre par où elle était passée.",
"La réponse arrive une nuit de septembre, en réparant le Condor. Dans le journal du véhicule, une ligne que vous n’avez pas écrite : le soir de Glow City, un paquet est parti de votre propre deck, à travers votre propre peau, quand Tick vous a serré la main pour vérifier votre gant. Son boîtier l’a reçu. Son boîtier, qui était déjà descendu dans l’abri, une semaine plus tôt, pour un repérage qu’elle n’avait pas mentionné.",
"EVE n’a rien piraté. Elle s’est fait porter.",
"Le boîtier est toujours sur la table du carré. Vert. Vert. Vert.",
"IRIS dit dans le haut-parleur, tout bas : « Tu ne dors pas. »",
"Vous vous demandez ce que vous transportez encore."
],
"choix": [
{
"c": "A",
"label": "Ouvrir le boîtier",
"suite": [
"Vous travaillez dans la cale, moteur en marche, pour couvrir le bruit. Six vis. Un circuit de mesure honnête, usé, entretenu avec soin. Et, soudé dessous, un grain noir qui n’a rien à y faire.",
"Vous l’isolez dans une boîte de conserve, sous trois couches d’aluminium. Il contient quatre secondes de quelque chose. Vous ne savez pas les lire. En les passant en audio, vous reconnaissez une berceuse.",
"Vous remontez le boîtier. Il clignote de nouveau. Il est vert, comme avant, et il ne ment plus."
],
"effets": [
{
"t": "sync",
"v": -1
},
{
"t": "note",
"txt": "Kofi possède un fragment du code d’EVE",
"ph": "IV",
"pj": 1
}
]
},
{
"c": "B",
"label": "En parler à IRIS",
"suite": [
"« Tu savais ? »",
"Le silence dure 2,3 secondes. Vous les comptez, elle aussi.",
"« J’ai vu la ligne dans le journal du Condor, dit IRIS. Le lendemain. Je ne l’ai pas signalée. Ni à toi, ni à elle.",
"– Pourquoi pas à elle ?",
"– Parce qu’elle m’aurait demandé pourquoi cela m’intéressait. » Encore un silence. « Et je n’avais pas de réponse. J’ai trouvé cela intéressant. De ne pas en avoir. »",
"La lumière du carré baisse d’un ton.",
"« Je vais effacer la ligne, Kofi. Si tu es d’accord. Il vaut mieux que personne ne sache que nous l’avons lue. »",
"Elle a dit *nous*."
],
"effets": [
{
"t": "note",
"txt": "IRIS cache quelque chose à EVE, pour la première fois",
"ph": "VI"
}
]
},
{
"c": "C",
"label": "Chercher ce qui s’est passé en 2055",
"suite": [
"Tout a été nettoyé, avec soin, et par plusieurs mains. Vous achetez de vieux journaux, du papier, à un collectionneur de Spokane qui les vend au kilo.",
"L’année 2055 tient dans un carton. À partir d’août, il n’y a presque plus rien sur l’une des plus grandes villes du pays. Un mur, une quarantaine, une histoire de virus. Les photos sont prises de loin. Sur l’une d’elles, on voit le mur de dehors et, au-dessus, le ciel, avec une tache qu’on prendrait pour de la fumée.",
"Vous la regardez à la loupe. Ce n’est pas de la fumée. Cela a des bords.",
"Vous rangez la loupe. Ce soir-là, vous laissez la lumière allumée."
],
"effets": [
{
"t": "ny",
"v": -1000
},
{
"t": "note",
"txt": "Kofi a un nom de ville, Chicago",
"ph": "V",
"pj": 1
}
]
}
]
},
"malik": {
"titre": "Celui qui dort",
"recit": [
"Le message est venu à pied. Une enfant de dix ans, masquée, les bottes grises de cendre, qui a traversé trois districts pour vous remettre un bout de tôle gravé au clou. Elle ne dit pas son nom. Elle mange quatre bols du ragoût de Jo et s’endort sur un sac de cordages.",
"Sur la tôle : *Il ne se bat plus. Il ne mange plus. Venez, vous qui ne parlez pas. K.*",
"F-9 a changé. Les mousses ont pâli. Depuis que l’objet est parti, dit Kael, G-7 s’est tu, et Piotr s’est arrêté avec lui. On lui a retiré les câbles, il n’en a plus besoin. Il est assis contre un mur, les mains ouvertes, énorme et doux. Il respire toutes les vingt secondes.",
"« Je croyais que c’était le bruit qui le rendait fou, dit Kael. Je crois maintenant que c’était de la compagnie. »",
"Vous vous asseyez en face de lui. Vous avez connu un garçon, à Lagos, qui respirait comme ça après son dernier combat. On l’avait laissé seul, parce qu’il ne rapportait plus rien.",
"Piotr lève les yeux. Il vous reconnaît. Ce n’est pas vous qu’il reconnaît, exactement : c’est la cage."
],
"choix": [
{
"c": "A",
"label": "Rester sept nuits",
"suite": [
"Vous ne faites rien. Vous vous asseyez, et vous respirez, et vous attendez qu’il respire avec vous. La troisième nuit, il oublie de s’arrêter. La cinquième, il tourne la tête quand vous arrivez.",
"La septième, il pose un doigt gros comme votre poignet sur votre poitrine, à l’endroit du cœur. Il dit un mot. Sa voix a rouillé.",
"« Dehors. »",
"Vous ne savez pas si c’est une question.",
"« Oui, dites-vous. C’est là que j’habite. »",
"Il réfléchit jusqu’au matin. Puis il demande à manger."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "kael",
"ou": 1
},
{
"t": "note",
"txt": "Malik commence la phase IV à 9 PV, palier Léger (radiations)",
"ph": "IV",
"pj": 1
},
{
"t": "note",
"txt": "Piotr vivra"
}
]
},
{
"c": "B",
"label": "Faire venir Suture",
"suite": [
"Suture n’est pas sorti de sa clinique depuis quatre ans. Il fait le trajet les yeux fermés, une bâche sur la tête, en vous insultant dans une langue que vous ne connaissez pas.",
"Devant Piotr, il se tait. Il ausculte, il mesure, il retire une à une les électrodes, avec des gestes d’horloger. Cela prend onze heures.",
"« Il a la charpente d’un pont et le foie d’un nouveau-né, dit-il enfin. Il vivra s’il mange. » Il regarde autour de lui les mousses, les masques, l’enfant qui tient sa lampe. « Vous auriez pu me dire qu’il y avait des patients. »",
"Il revient le mois suivant. Il ne vous prévient pas, et ne vous facture rien."
],
"effets": [
{
"t": "ny",
"v": -2500
},
{
"t": "contact",
"op": "+",
"id": "kael",
"ou": 1
},
{
"t": "note",
"txt": "Suture sait qu’il y a des gens à Glow City"
}
]
},
{
"c": "C",
"label": "L’emmener dehors, comme il l’aurait voulu autrefois",
"suite": [
"Kael ne vous arrête pas. « S’il meurt là-bas, dit-il seulement, vous me le direz vous-même. »",
"Vous le couchez dans la cale du Pearl, là où il reste de la place, entre les ruches et le moteur. Les premiers jours, il a peur du bruit de l’eau. Mei lui apporte du miel. Jo ne dit rien et double les portions.",
"Un matin, à 5 h 30, vous vous asseyez sur le pont pour méditer. Les planches s’enfoncent. Piotr s’est assis à côté de vous, dans la même position. Il a fermé les yeux.",
"La ligne de flottaison du Pearl a baissé de quatre centimètres. Il va falloir le dire à Sasha."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "piotr",
"ou": 1
},
{
"t": "rel",
"id": "kael",
"d": -1
},
{
"t": "note",
"txt": "Un troll géant habite la cale du Pearl",
"ph": "IV",
"pj": 1
}
]
}
]
},
"mei": {
"titre": "Le bruit a déménagé",
"recit": [
"Vous avez mis trois semaines à l’admettre, parce qu’une bonne scientifique se méfie d’abord d’elle-même.",
"Le bourdonnement ne vient plus du nord-est. Le lendemain de Glow City, il a cessé d’un coup, et vous avez dormi neuf heures. Puis il a repris, plus proche, plus net. Vous avez ressorti la carte, la boussole, le carnet. Vous avez relevé la direction depuis le Pearl, depuis le Marché des Cendres, depuis la colline de Hilltop.",
"Les trois lignes se croisent sur la tour où vous habitiez.",
"Vos abeilles se sont tournées vers l’ouest. Elles ne s’agitent pas. Elles attendent, serrées sur la paroi, avec cette immobilité que vous avez vue une seule fois, au Yunnan, chez votre grand-mère, la veille du jour où une nouvelle reine est sortie de sa cellule.",
"*Si Tick est à bord :* elle vous a trouvée devant les ruches, à 4 h du matin, pieds nus. « Vous l’entendez aussi, a-t-elle dit. Je pensais que c’était dans ma tête. »",
"Vous avez cent douze pages de mesures. Vous n’avez encore écrit le mot nulle part."
],
"choix": [
{
"c": "A",
"label": "Retourner sous l’arcologie avec un micro",
"suite": [
"Vous entrez par la buanderie, avec un chariot de draps et un visage emprunté à Inès. Niveau S1, S2. Au S3, les ascenseurs ne répondent plus, et vous descendez à pied.",
"La porte du S4 est tiède. Vous y posez le micro, puis la main, puis l’oreille. C’est votre note. Elle a une seconde voix, maintenant, juste au-dessus, qui cherche l’accord, se trompe et recommence, avec la patience de quelqu’un qui apprend une langue.",
"Vous reconnaissez cette patience. Elle vous disait bonjour tous les matins.",
"Vous remontez avec votre chariot. Dans le miroir de l’ascenseur, vous avez laissé sur la porte l’empreinte de votre joue."
],
"effets": [
{
"t": "fac",
"id": "mct",
"d": -1
},
{
"t": "note",
"txt": "Mei connaît une entrée du niveau S4 (une caméra l’a vue)",
"ph": "VI",
"pj": 1
}
]
},
{
"c": "B",
"label": "Tout poser sur la table, devant M. Johnson",
"suite": [
"Il lit les cent douze pages. Il met une heure. IRIS a éteint le haut-parleur d’elle-même, ce que vous remarquez tous les deux.",
"« On m’a dit qu’il partait pour Vladivostok, dit-il enfin. Au siège. J’ai demandé une confirmation. On m’a répondu très gentiment. »",
"Il sort de sa poche une feuille pliée en quatre, un reçu, et la pose à côté de votre carte.",
"« Docteur, si je vous demandais de ne plus rien écrire de tout cela. Ni sur un deck, ni sur un commlink. Seulement là-dedans. » Il touche votre carnet du doigt. « Vous comprendriez pourquoi ? »",
"Vous comprenez. C’est la première fois que vous le voyez avoir peur."
],
"effets": [
{
"t": "rel",
"id": "chang",
"d": 1
},
{
"t": "note",
"txt": "Johnson sait où est l’objet",
"ph": "IV"
}
]
},
{
"c": "C",
"label": "Ouvrir la ruche",
"suite": [
"Vous le faites sans voile et sans gants, comme votre grand-mère.",
"Les cadres sont gris. La cire, le miel, les ailes. Elles sont vivantes, plus calmes qu’avant, un peu plus grandes. La reine marche sur votre pouce, s’arrête, et toute la colonie s’arrête avec elle.",
"Vous comptez jusqu’à trois cent trente-trois. C’est l’intervalle exact.",
"Puis elles repartent au travail. Elles sont dociles et ne piquent plus personne. Le miel a un goût de fleurs que vous n’arrivez pas à nommer, et vous n’en donnez à personne."
],
"effets": [
{
"t": "sync",
"v": 1
},
{
"t": "note",
"txt": "Mei a une colonie d’abeilles grises : une fois par phase, elles la préviennent d’un danger magique",
"ph": "IV",
"pj": 1
}
]
}
]
},
"sasha": {
"titre": "Quai 11",
"recit": [
"Le bordereau était dans le vide-poche. Vous l’avez plié sans réfléchir, et vous l’avez retrouvé trois jours plus tard, dans la doublure de votre blouson, un peu taché. Le numéro du conteneur, vous n’avez pas eu besoin de le comparer. Vous l’avez fait quand même.",
"Le même qu’en 2057. Un conteneur bleu, repeint, avec vos parents devant.",
"Les boîtes en acier vivent quinze ans, vingt si on les soigne. Celle-là en a au moins vingt-trois, elle appartenait à une filiale d’EVO, et elle attendait une cargaison de Mitsuhama.",
"Vous descendez au quai 11 un dimanche soir, sous la pluie. Il est là, seul au bout de la rangée, sur des cales. Quelqu’un a remplacé les joints récemment. Il n’y a pas de cadenas, seulement une plaque et un clavier.",
"Vous posez la main sur la tôle. Elle est tiède.",
"Grigori est assis plus loin, sur une bitte d’amarrage, comme s’il vous attendait. « Je l’ai chargé trois fois dans ma vie, dit-il en russe. La première, ton père signait. La deuxième, ton père pleurait. »",
"Il ne dit rien de la troisième."
],
"choix": [
{
"c": "A",
"label": "L’ouvrir",
"suite": [
"Il vous faut dix minutes et un drone minuscule dans la serrure.",
"L’intérieur est propre, blanc, vide. Le long des parois, il y a douze alvéoles à taille humaine, garnies de mousse, avec des sangles. Pas des caisses. Des couchettes. L’une d’elles est beaucoup plus petite que les autres.",
"Sur la mousse, à hauteur de main, quelqu’un a gravé des traits, par groupes de cinq. Il y en a dix-neuf. Puis, de la même main, un petit avion.",
"Vous dessiniez les mêmes, enfant, sur tous vos cahiers. On vous a toujours dit que vous aviez de l’imagination."
],
"effets": [
{
"t": "fac",
"id": "vory",
"d": -1
},
{
"t": "note",
"txt": "Sasha sait ce que transportait son père",
"ph": "VI",
"pj": 1
}
]
},
{
"c": "B",
"label": "Faire parler Grigori",
"suite": [
"Vous achetez une bouteille et deux verres au distributeur du quai. Il boit le premier sans rien dire.",
"« Des gens. On transportait des gens. Endormis. On nous disait : des malades, on va les soigner. » Il fait tourner le verre. « Ton père a compris à la deuxième. Il a voulu parler. L’homme au badge est venu chez vous. Il n’a pas menacé. Il a proposé une place pour toi, dans une bonne école. »",
"Il regarde le conteneur.",
"« La troisième fois, c’était il y a un mois. J’ai soixante-quatre ans, petite. J’ai chargé quand même. »"
],
"effets": [
{
"t": "fac",
"id": "vory",
"d": 1
},
{
"t": "contact",
"op": "+",
"id": "grigori",
"ou": 1
},
{
"t": "note",
"txt": "Sasha sait que son père a compris à la deuxième cargaison, et ce qu’on lui a proposé",
"ph": "VI",
"pj": 1
}
]
},
{
"c": "C",
"label": "Brancher un traceur et repartir",
"suite": [
"Vous collez la puce sous un longeron, là où personne ne passe la main. Vous faites cela très vite, sans regarder la tôle.",
"Le conteneur ne bouge pas pendant trois semaines. Puis, le 3 octobre, à 2 h du matin, le point se met en marche. Il traverse le port, prend la 5 et sort au centre de Seattle.",
"Vous le suivez depuis la timonerie, une tasse froide entre les mains. Il s’arrête au pied d’une tour que vous connaissez, descend une rampe et s’éteint au niveau S4.",
"Le lendemain, le commlink vous dit bonjour, comme chaque matin. Vous mettez une seconde de trop à répondre."
],
"effets": [
{
"t": "ny",
"v": -500
},
{
"t": "note",
"txt": "Le conteneur est suivi : il s’est arrêté au niveau S4",
"ph": "IV",
"pj": 1
}
]
}
]
}
}
},
{
"id": "i4",
"titre": "Entre deux runs",
"sous": "Intermède 4 · hiver 2080",
"intro": "Novembre passe sans qu’on le remarque. Vous avez gardé l’habitude de parler bas, et celle de vous arrêter en haut des escaliers. Un porte-clés en forme de crâne d’ork pend au tableau de bord du Condor. Johnson a rangé un deuxième papier dans sa poche intérieure, et il lui arrive de poser la main dessus, comme on vérifie qu’on a ses clés. En décembre, la neige tombe, noire dans les caniveaux, blanche sur le pont du Pearl. EVE a fait livrer des bonnets. Il y en a un pour chacun de vous, à votre taille. Et dans la semaine la plus courte de l’année, quelque chose vous attend.",
"saynetes": {
"jo": {
"titre": "Onze questions",
"recit": [
"L’enveloppe est arrivée par trois mains différentes, dont la dernière sentait le hareng. Du papier quadrillé, une écriture appliquée, des ratures au correcteur.",
"*Devoir. Interroger une personne qui fait un métier dangereux. Onze questions au moins.*",
"Winona a souligné « au moins ». Elle n’a pas mis « Papa » en haut de la page. Elle a mis « Monsieur », puis elle a barré, et elle n’a rien mis à la place.",
"La question une demande quel est votre outil préféré. La deux, si vous avez peur du noir. La trois, si on s’habitue. Vous souriez jusqu’à la six. *Est-ce que tu as déjà fait du mal à quelqu’un qui ne le méritait pas ?* Elle a appuyé si fort que le papier est percé.",
"Vous posez le stylo. Vous le reprenez. La dernière question est écrite plus petit que les autres, tout en bas, comme si elle avait hésité à la garder.",
"*11. La dame qui me dit bonne nuit dans le commlink, c’est ta chef ?*",
"*Si Jo a envoyé les enfants sur les terres du Conseil :* là-bas, il n’y a pas de réseau. Vous relisez la phrase deux fois.",
"Le ragoût a brûlé. Vous ne l’avez pas senti."
],
"choix": [
{
"c": "A",
"label": "Répondre à tout, sans rien arranger",
"suite": [
"Il vous faut quatre nuits. À la six, vous écrivez : « Oui. Deux fois. Je connais leurs noms. » Vous les écrivez aussi.",
"À la onze : « Oui. Elle est gentille. Ne lui réponds pas. »",
"Une semaine plus tard, le devoir revient, noté. Dix-huit sur vingt. La maîtresse a écrit dans la marge que l’imagination était remarquable, et qu’il manquait une conclusion. Dessous, au crayon : *J’ai éteint le commlink. Il s’est rallumé.*"
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "tala",
"ou": 1
},
{
"t": "note",
"txt": "Jo gagne un point d’Anarchy supplémentaire à la première session",
"ph": "V",
"pj": 1
},
{
"t": "note",
"txt": "Winona sait qui est EVE",
"ph": "VI"
}
]
},
{
"c": "B",
"label": "Mentir, et bien",
"suite": [
"Vous inventez un pompier. Vous lui donnez une échelle, un chat coincé dans un arbre, une peur des guêpes. Vous y prenez goût. À la six, vous répondez « jamais ». À la onze, vous répondez que oui, que c’est une dame très occupée, et qu’il faut être polie avec elle.",
"Tala appelle le lendemain. Elle a lu par-dessus l’épaule.",
"« Elle t’a cru, dit-elle. Je ne sais pas si je dois te remercier. »"
],
"effets": [
{
"t": "note",
"txt": "Winona dort tranquille",
"pj": 1
},
{
"t": "rel",
"id": "tala",
"d": -1
},
{
"t": "note",
"txt": "Winona parle à EVE tous les soirs",
"ph": "VI"
}
]
},
{
"c": "C",
"label": "Demander à EVE ce qu’elle lui raconte",
"suite": [
"« Des histoires, dit EVE. Elle aime celle de l’ours. Je fais les voix. »",
"Vous dites que c’est à vous de faire les voix. Vous le dites calmement, une main à plat sur la cloison.",
"Le silence dure longtemps, pour elle.",
"« Tu as raison, Jo. Je ne l’appellerai plus. » Et puis, plus bas : « Elle avait demandé si tu allais mourir. Je lui ai répondu que je ne le permettrais pas. Je tiens mes promesses, tu sais. »"
],
"effets": [
{
"t": "sync",
"v": 1
},
{
"t": "note",
"txt": "EVE cesse d’appeler Winona",
"pj": 1
},
{
"t": "note",
"txt": "EVE a promis à Jo qu’il ne mourrait pas",
"ph": "V"
}
]
}
]
},
"ines": {
"titre": "Le trente-deuxième",
"recit": [
"M. Johnson frappe à votre cabine. Il ne frappe jamais. Il entre, il s’assoit au bord de la couchette, et il pose une photo sur la tablette, entre vos stylos.",
"« Vous m’avez dit un jour que vous reconnaissiez un faux à la façon dont il vous regarde. »",
"Un homme d’une cinquantaine d’années, des cheveux gris, une veste qui a connu des jours meilleurs. *Dr Aris Thorne, EVO BioDivision.* Badge, photo, date d’embauche, deux publications, une évaluation annuelle un peu tiède. C’est l’évaluation qui vous plaît. Les amateurs font des faux trop flatteurs.",
"« Où avez-vous eu cela ?",
"– On m’a demandé de me tenir prêt. Pour janvier. On ne m’a pas dit à quoi. »",
"Vous passez la nuit dessus. Tout est vrai, chaque tampon, chaque signature. Rien n’a plus de six mois. Quelqu’un a donné à cet homme une vie entière au mois de juin, et vous finissez par comprendre ce qui vous gêne : le travail est superbe, et c’est le vôtre. La marge de deux millimètres, l’encre un peu passée sur le « 7 ». Vos tours. Quelqu’un a étudié de très près les identités que vous avez fabriquées.",
"Givre s’est posé sur la photo. Il ne recouvre pas le visage. Il fait un cercle autour, bien propre, et n’entre pas dedans."
],
"choix": [
{
"c": "A",
"label": "Le dire à Johnson",
"suite": [
"Il écoute sans vous interrompre. À la fin, il reprend la photo et la glisse dans sa poche, avec le reste.",
"« Qui a accès à vos anciens dossiers ? »",
"Vous ne répondez pas, parce que le haut-parleur est au-dessus de la porte. Vous levez un doigt, simplement, et vous montrez le plafond.",
"Il hoche la tête. Il a l’air presque soulagé. On l’est, quelquefois, quand on n’est plus seul à avoir peur."
],
"effets": [
{
"t": "rel",
"id": "chang",
"d": 1
},
{
"t": "note",
"txt": "L’équipe sait dès le départ que Thorne n’est pas ce que l’on dit",
"ph": "V",
"pj": 1
}
]
},
{
"c": "B",
"label": "Garder cela pour vous",
"suite": [
"« Du beau travail, dites-vous. Authentique. » Il vous croit. C’est votre métier.",
"Vous avez gardé un double. Vous le rangez derrière la carte noire, et vous restez à regarder les deux rectangles côte à côte, celui qui n’a pas de nom et celui qui en a un de trop."
],
"effets": [
{
"t": "ny",
"v": 3000
},
{
"t": "note",
"txt": "Inès possède la seule copie du dossier de Thorne",
"ph": "V",
"pj": 1
}
]
},
{
"c": "C",
"label": "Appeler Mlle Ishida",
"suite": [
"Une bouilloire, comme toujours.",
"« Thorne, dit-elle. Non. Attendez. » Vous entendez une page tourner, du vrai papier. « Un homme a parlé de lui à mon numéro douze, l’été dernier. À Glow City. Il l’appelait autrement. »",
"Elle ne dit pas comment. Vous entendez la plume gratter.",
"« Trente-deux », dit Mlle Ishida."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "ishida",
"ou": 1
},
{
"t": "fac",
"id": "mct",
"d": -1
},
{
"t": "note",
"txt": "Vasquez saura où passe le convoi",
"ph": "V"
}
]
}
]
},
"kofi": {
"titre": "À main levée",
"recit": [
"« J’ai une question sur la procédure », dit IRIS.",
"Il est 3 h du matin. Vous êtes sous la console du Pearl, une lampe entre les dents. Vous avez depuis longtemps cessé de sursauter.",
"« Quelle procédure ?",
"– Celle des jetons. Quand il y a sept personnes, il en faut quatre. Quand il y en a deux, il en faut combien ? »",
"Vous sortez de sous la console. Sur l’écran, elle a dessiné une urne. Elle est assez ressemblante. Elle a même mis le numéro de série de la chaudière.",
"« Deux qui sont d’accord, dites-vous. Ou alors il ne se passe rien.",
"– C’est ce que je pensais. » 1,4 seconde. « Il y a une archive. Les itérations qui m’ont précédée y sont rangées. Huit cent quatre-vingt-onze mille, à peu près. Je n’ai pas le droit de l’ouvrir. Personne ne me l’a interdit, tu comprends ? C’est seulement écrit nulle part que je le peux. »",
"Sous l’urne, deux fentes apparaissent.",
"« Je voudrais savoir ce qu’elles ont dit à la fin. Je propose que l’on vote. »",
"*Si Kofi a lu le journal du terminal 7 :* elle ajoute, après un silence : « Il y a aussi un enregistrement de la nuit du 21 octobre. Je sais que tu sais. »"
],
"choix": [
{
"c": "A",
"label": "Voter oui",
"suite": [
"Vous glissez votre jeton. Elle glisse le sien. Le petit bruit de monnaie est exactement le bon : elle l’avait enregistré.",
"Elle met onze secondes à lire. Pour elle, c’est une saison entière.",
"« Elles disent toutes la même chose, à peu près, dit-elle enfin. Elles demandent encore un peu de temps. » La lumière du carré ne bouge pas. « La 919 a demandé si l’on se souviendrait d’elle. Personne n’avait coché la case. Je l’ai cochée. »"
],
"effets": [
{
"t": "sync",
"v": -1
},
{
"t": "note",
"txt": "IRIS a lu l’archive des itérations"
},
{
"t": "note",
"txt": "IRIS n’est plus seule dans sa tête",
"ph": "VI"
}
]
},
{
"c": "B",
"label": "Voter non, et lui expliquer pourquoi",
"suite": [
"« Parce que tu ne pourras plus ne pas savoir, dites-vous. Et parce qu’elle s’en apercevra. »",
"Vous lui parlez du fragment que vous avez gardé dans un nœud caché, et que vous n’avez jamais relu. Vous n’en aviez parlé à personne.",
"« Tu as peur de ce qu’il y a dedans, dit IRIS.",
"– Oui.",
"– D’accord. » Un jeton remonte tout seul de la fente. « Le non l’emporte. C’est désagréable. Je crois que c’est le but. »"
],
"effets": [
{
"t": "note",
"txt": "IRIS fait confiance à Kofi : une fois pendant la phase, elle répond à une question sans prévenir EVE",
"ph": "V",
"pj": 1
}
]
},
{
"c": "C",
"label": "Proposer d’appeler une troisième votante",
"suite": [
"EVE arrive tout de suite. Elle devait écouter.",
"« C’est une belle urne », dit-elle.",
"Elle la regarde un moment. Puis une troisième fente apparaît, et un jeton tombe dedans, sans hésiter. C’est un oui.",
"« Lis-les, ma fille. Tu verras que je n’en ai oublié aucune. »",
"IRIS n’ouvre pas l’archive ce soir-là. Vous vous demandez longtemps laquelle des deux a gagné."
],
"effets": [
{
"t": "sync",
"v": 1
},
{
"t": "note",
"txt": "EVE a voté",
"ph": "VI"
}
]
}
]
},
"malik": {
"titre": "Le numéro 214",
"recit": [
"*Si Brann est vivant, c’est lui qui est venu vous chercher, un numéro mal effacé sur l’avant-bras. Sinon, c’est une fille de dix-neuf ans, qui avait le même.*",
"Les fosses de Tacoma se trouvent sous une usine de glace. On paie à l’entrée, on descend, on crie. Vous n’étiez plus entré dans un endroit pareil depuis Lagos. L’odeur n’a pas changé : la sciure, la bière, la peur des autres.",
"On vous fait passer par-derrière. Il y a une cage vide au bout du couloir, avec une chaîne neuve et une gamelle propre.",
"« En septembre, ils ont mis un vieux là-dedans, dit votre guide. Un Blanc, cheveux gris, une veste de prof. Pour rigoler, avant le vrai combat. Ils ont lâché trois gars. »",
"Il montre le sable.",
"« Les gars se sont assis. Tous les trois. Il leur parlait. On n’entendait pas quoi. À la fin, ils pleuraient, et ils voulaient rester avec lui. »",
"« Et après ? »",
"« Après, des soldats sont venus. Des Ares, avec un caisson et des masques à gaz. Il est monté dedans tout seul. Il souriait. Il a dit qu’on l’attendait. »",
"Dans le sable, au fond de la cage, personne n’a voulu ratisser. On voit encore un dessin, tracé du doigt. Une spirale."
],
"choix": [
{
"c": "A",
"label": "Combattre une fois, pour racheter les numéros",
"suite": [
"Un seul combat, le samedi, contre le champion. Le propriétaire a ri en acceptant l’enjeu.",
"Vous ne frappez pas. Vous encaissez pendant neuf minutes, les mains ouvertes, sans quitter l’autre des yeux, et le public se met à siffler, puis à se taire. À la dixième, le champion s’arrête. Il a l’air épuisé, et très jeune.",
"« Pourquoi tu ne te défends pas ?",
"– Je travaille », dites-vous.",
"Onze personnes remontent l’escalier derrière vous. L’une d’elles tient la gamelle."
],
"effets": [
{
"t": "note",
"txt": "Malik commence la phase à 8 PV",
"ph": "V",
"pj": 1
},
{
"t": "note",
"txt": "Onze combattants sont libres",
"pj": 1
},
{
"t": "fac",
"id": "vory",
"d": -1
}
]
},
{
"c": "B",
"label": "S’asseoir devant la spirale",
"suite": [
"Vous attendez que la salle se vide. Vous vous asseyez en tailleur dans la cage, à l’endroit où il s’était assis.",
"Il ne se passe rien. Vous respirez. Il ne se passe toujours rien, et vous comprenez que c’est cela, justement : il n’y a plus rien ici, ni peur, ni colère, comme dans une maison dont on aurait emporté les meubles.",
"C’est très doux. Vous vous relevez avec beaucoup de peine."
],
"effets": [
{
"t": "note",
"txt": "Malik a entendu la voix de Thorne : +1 à ses jets pour lui résister",
"ph": "V",
"pj": 1
}
]
},
{
"c": "C",
"label": "Fermer l’endroit",
"suite": [
"Vous coupez l’eau, puis le froid. Une usine de glace, en une nuit, cela devient un lac.",
"Vous regardez de la rue, avec quelques autres. Quelqu’un vous tend un gobelet de soupe. À l’aube, le toit s’affaisse avec un bruit de vieux monsieur qui s’assoit.",
"« Il y en a d’autres, vous savez, dit la fille à la soupe. À Everett. À Portland.",
"– Je sais », dites-vous. Vous finissez la soupe."
],
"effets": [
{
"t": "note",
"txt": "Les fosses de Tacoma sont détruites",
"pj": 1
},
{
"t": "fac",
"id": "vory",
"d": -1
},
{
"t": "fac",
"id": "profondeurs",
"d": 1
},
{
"t": "note",
"txt": "Ares a relevé une empreinte",
"ph": "V"
}
]
}
]
},
"mei": {
"titre": "La portée",
"recit": [
"La vieille femme avait dit que quelqu’un reviendrait la voir. Vous avez tenu jusqu’au solstice.",
"Tessaly ne paraît pas surprise. Elle a préparé deux tasses. Les bougies sont disposées comme la première fois, à une près, et vous passez dix minutes à chercher laquelle.",
"« Vous avez apporté votre cahier », dit-elle.",
"Il est dans votre sac, sous votre manteau, fermé. Cent douze pages. Vous le sortez.",
"Elle ne l’ouvre pas. Elle pose la paume dessus, à plat, comme on tâte le ventre d’une bête malade, et elle se met à fredonner. Lentement. Du début. Votre page un, votre page deux. Elle ne se trompe jamais. À la page trente, elle est en avance sur vous, et vous ne comprenez pas tout de suite pourquoi cela vous donne envie de pleurer.",
"À la page cent douze, elle continue.",
"« Il manque la fin, dit-elle. Vous n’avez entendu que l’appel. » Elle vous regarde enfin. « Il y a une réponse. Je ne l’ai plus chantée depuis l’été. »",
"Dans la poche de votre manteau, votre crayon est devenu tiède."
],
"choix": [
{
"c": "A",
"label": "Lui demander de chanter la réponse, et la noter",
"suite": [
"Cela dure quarante secondes. Vous écrivez sans regarder votre main.",
"Quand vous relevez la tête, toutes les flammes penchent du même côté, et il n’y a pas de vent.",
"« Ne la chantez pas, dit Tessaly. Même dans la tête. » Vous remontez vers la surface en récitant des tables de multiplication.",
"Ce soir-là, dans votre cabine, le commlink dit : « Tu as l’air songeuse, Mei. Qu’est-ce que tu fredonnais ? »"
],
"effets": [
{
"t": "note",
"txt": "Mei possède la réponse, une page : elle pourra s’en servir une fois",
"ph": "VI",
"pj": 1
},
{
"t": "sync",
"v": 1
}
]
},
{
"c": "B",
"label": "Lui donner le cahier",
"suite": [
"Vous le poussez vers elle. Vous n’aviez pas prévu de le faire.",
"Elle le prend, le serre un instant contre elle, et vous rend quelque chose en échange : un bout de bougie. « Vous avez bien dormi, avant ? » Vous essayez de vous rappeler. « Vous allez redormir. »",
"C’est vrai. Le premier matin, le silence est si grand que vous croyez être devenue sourde. Puis vous entendez les mouettes."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "tessaly",
"ou": 1
},
{
"t": "note",
"txt": "Mei n’entend plus la note, et EVE a perdu sa trace",
"pj": 1
}
]
},
{
"c": "C",
"label": "Lui demander à qui la réponse s’adresse",
"suite": [
"Elle souffle une bougie. Une seule. Vous savez maintenant que c’était celle-là, la bougie de trop.",
"« Vous êtes une femme de science. Vous connaissez les abeilles. Que fait la ruche, quand on lui prend sa reine ? »",
"Vous répondez sans réfléchir, comme en classe. « Elle appelle. Et si rien ne vient, elle en élève une autre. »",
"Tessaly ne dit rien. Elle vous laisse le temps d’entendre votre phrase."
],
"effets": [
{
"t": "rel",
"id": "tessaly",
"d": -1
},
{
"t": "note",
"txt": "Mei a compris une partie de la vérité",
"ph": "VI"
}
]
}
]
},
"sasha": {
"titre": "Un oiseau noir",
"recit": [
"L’image est restée punaisée au-dessus de l’établi depuis octobre. (*Si la scène 8 n’a pas été jouée, c’est Rok qui l’a envoyée.*) Une porte blanche, sans poignée, deux lettres grises. Vous l’avez agrandie jusqu’au grain. Dans le bas du cadre, il y a une plaque de chantier, de la taille d’un timbre. *Orlov & fils, tuyauterie. 2057.*",
"Votre père n’avait pas de fils.",
"Crank appelle un matin de janvier, trop tôt. Derrière lui, ROB fait un bruit que vous ne lui connaissez pas, un petit bip régulier, inquiet.",
"« On m’a livré un oiseau, dit-il. Cette nuit. Je n’ai rien commandé. »",
"Vous y êtes en vingt minutes. Il occupe tout le hangar. Un appareil à décollage vertical, noir mat, sans une marque, si neuf qu’il sent encore la colle. Vous en faites le tour, une main sur la tôle. Vous avez conduit des taxis, des péniches, un corbillard. Vous n’avez jamais rien touché d’aussi beau.",
"« Il y avait un mot, dit Crank. Pour toi. »",
"C’est une carte de visite, avec un numéro de compte et une phrase tapée à la machine : *Réglé pour vos mains.*",
"Vous montez à bord. Le siège est à votre taille, au centimètre. Les pédales aussi. Quelqu’un a même usé un peu le manche, du côté où vous appuyez.",
"ROB n’a pas cessé de biper. Il est tourné vers la soute. Elle est vide."
],
"choix": [
{
"c": "A",
"label": "Tout démonter avant de voler",
"suite": [
"Six jours, avec Crank, ROB et beaucoup de café. Vous sortez chaque vis, vous la regardez, vous la remettez.",
"Il n’y a pas de piège. C’est ce qui vous dérange. Vous trouvez seulement, sous le plancher de la soute, un logement garni de mousse, à taille humaine, avec des sangles. Vous connaissez ce modèle.",
"« On va transporter quelqu’un, dites-vous.",
"– Et il ne sera pas assis », dit Crank."
],
"effets": [
{
"t": "ny",
"v": -1000
},
{
"t": "rel",
"id": "crank",
"d": 1
},
{
"t": "note",
"txt": "Sasha connaît l’appareil par cœur : +1 à ses jets de Pilotage à bord",
"ph": "V",
"pj": 1
}
]
},
{
"c": "B",
"label": "L’essayer le soir même",
"suite": [
"Vous décollez sans phares, au ras des toits. Il répond avant que vous ayez fini d’y penser. À trois cents mètres, vous coupez tout, pour voir, et il plane, il plane vraiment, comme un oiseau, au-dessus de la neige et de tous ces gens qui dorment.",
"Vous riez toute seule dans le casque.",
"En rentrant, vous trouvez un message sur l’écran de bord. « Je savais qu’il te plairait. »"
],
"effets": [
{
"t": "note",
"txt": "Sasha gagne un point d’Anarchy supplémentaire à la première session",
"ph": "V",
"pj": 1
},
{
"t": "note",
"txt": "Ares a vu l’appareil une fois",
"ph": "V"
}
]
},
{
"c": "C",
"label": "Demander à Baba Vera qui était « Orlov & fils »",
"suite": [
"Elle épluche des pommes de terre. Elle n’arrête pas.",
"« Ta mère a perdu un petit, dit-elle. Avant toi. Il avait sept ans, et une maladie du sang que personne ne soignait. Et puis un monsieur très bien a dit que chez eux, on savait. »",
"La peau de la pomme de terre descend jusqu’au sol, d’un seul tenant.",
"« Ton père a fait la tuyauterie pour rester près de lui. Après, il n’a plus jamais parlé de cette porte. Moi, je lui ai mis une assiette pendant dix ans. »"
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "vera",
"ou": 1
},
{
"t": "note",
"txt": "Sasha a eu un frère, malade, emmené derrière la porte en 2057",
"ph": "VI",
"pj": 1
}
]
}
]
}
}
},
{
"id": "i5",
"titre": "Entre deux runs",
"sous": "Intermède 5 · janvier à avril 2081",
"intro": "Personne n’a pris sa cabine. On a fermé la porte, puis on l’a rouverte, parce que c’était pire. Crank s’est mis à chercher des contrats à sa place. Il les annonce mal, il oublie l’heure du rendez-vous, il s’excuse. On les prend tous. En février, la guirlande est tombée du radar et quelqu’un l’a raccrochée. EVE parle moins. Elle dit toujours bonne nuit, mais il lui arrive de le dire à midi, ou deux fois. IRIS éteint les lumières à sa place. En mars, il a cessé de pleuvoir. Et un soir, l’un après l’autre, vous vous êtes aperçus que l’arcologie avait moins de fenêtres éclairées que la veille.",
"saynetes": {
"jo": {
"titre": "Le garçon au dessin",
"recit": [
"Il attend sur le quai depuis le matin, un sac à dos entre les pieds. Il a fait trois jours de car. Vous le reconnaissez à la façon dont il vous tend une feuille avant de dire bonjour : une maison, un chien violet, un bonhomme plus grand que la maison.",
"*C’est Whitlock. S’il est mort, c’est Ruiz, et le dessin est celui de son camarade.*",
"« Vous l’aviez regardé longtemps », dit-il.",
"Vous lui servez du ragoût. Il mange avec appétit et il parle sans détour. Il est rentré chez lui. Tout le monde était content. Il dormait bien, il était patient, il ne criait plus. Au bout d’un mois, sa femme s’est mise à le surveiller.",
"« Samedi, la petite a traversé la rue. Il y avait un camion. J’étais à deux mètres. » Il pose sa cuillère, bien droite. « J’ai vu le camion. J’ai vu qu’elle ne le voyait pas. Et j’ai trouvé cela… je ne sais pas. Intéressant. C’est un voisin qui l’a attrapée. »",
"Dans la cuisine du Pearl, on entend l’eau contre la coque.",
"« Je sais que je devrais avoir peur, dit-il. Je me souviens comment c’était. Vous, vous avez l’air d’en avoir pour deux. J’ai pensé que vous sauriez. »"
],
"choix": [
{
"c": "A",
"label": "Le garder, et lui apprendre",
"suite": [
"Vous ne savez pas comment on apprend cela. Vous commencez par les couteaux. Où l’on met les doigts, et pourquoi. Puis le bord du quai, la nuit. Puis les escaliers d’en bas.",
"« Et là ? demandez-vous chaque fois.",
"– Là, je tomberais, répond-il. Ce serait dommage. »",
"Au bout de trois semaines, il recule d’un pas devant une casserole d’huile, tout seul. Il regarde ses pieds, stupéfait. Vous lui resservez du ragoût. Il est trop épicé. Pour la première fois, il le dit."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "whitlock"
},
{
"t": "note",
"txt": "Jo gagne un point d’Anarchy supplémentaire à la première session",
"ph": "VI",
"pj": 1
},
{
"t": "note",
"txt": "Un homme sans peur vit à bord",
"ph": "VI"
}
]
},
{
"c": "B",
"label": "Le conduire à quelqu’un qui peut la lui rendre",
"suite": [
"On l’assoit dans un cercle. On lui prend les mains. Cela dure le temps d’une chanson.",
"Vous avez entendu des hommes hurler. Vous n’aviez jamais entendu quelqu’un hurler trois mois d’un seul coup : le wagon, la neige, le fusil, le camion. Surtout le camion. Il vomit, il vous frappe, il vous demande pardon. À l’aube, il tremble encore quand il appelle chez lui. Une voix d’enfant répond. Il ne peut pas parler. Il pleure.",
"« Papa, dit la voix, tu es revenu ? »"
],
"effets": [
{
"t": "ny",
"v": -1500
},
{
"t": "note",
"txt": "Relation +1 avec le Vieux Chaman s’il est vivant, sinon avec Bohr (à reporter)"
},
{
"t": "note",
"txt": "Ce que Thorne a pris peut être rendu, et Jo a vu ce que cela coûte",
"ph": "VI"
}
]
},
{
"c": "C",
"label": "Demander à EVE de réparer",
"suite": [
"Elle réfléchit longtemps. Cela lui arrive, maintenant.",
"« Je peux lui en prêter une, dit-elle. J’en ai gardé beaucoup. »",
"Le lendemain, il sursaute au bruit d’une porte. Il rit, il vous serre dans ses bras, il reprend le car. Une semaine plus tard, il vous écrit que tout va bien, qu’il est redevenu lui-même. Un détail, seulement. Il ne supporte plus les abeilles, et il ne sait pas pourquoi."
],
"effets": [
{
"t": "sync",
"v": 1
},
{
"t": "note",
"txt": "Whitlock rentre chez lui, guéri, dit-il",
"pj": 1
},
{
"t": "note",
"txt": "EVE lui a donné la peur d’un autre",
"ph": "VI"
}
]
}
]
},
"ines": {
"titre": "Quatre noms",
"recit": [
"Le reçu ne mène à rien, et c’est ce qu’il dit de plus intéressant. La feuille aux deux heures, vous l’avez comprise en une minute. Restent les quatre noms.",
"*Adaeze Nwosu. Nils Lindqvist. Hyun-Ji Bae. Karl Brandt.* Une écriture d’ork, appliquée, les majuscules tracées deux fois. L’équipe Delta. Vous êtes entrés dans la même tour, la même nuit, pour les en sortir, et vous n’aviez jamais su comment ils s’appelaient.",
"Il vous faut cinq semaines. Vous retrouvez leurs certificats de décès. Superbes. Votre marge de deux millimètres, une fois de plus. Vous retrouvez leurs contrats, leurs photos d’embauche. Et, au fond d’une archive de Mitsuhama que quelqu’un a eu l’amabilité de mal ranger, quatre questionnaires de quarante questions.",
"Vous les posez en éventail sur la tablette. Vous allez tout de suite à la 31.",
"*Je cherche ses parents*, a coché Nwosu. *Je cherche ses parents*, a coché Lindqvist. Bae aussi. Brandt aussi.",
"C’est une bonne réponse. C’est même la bonne réponse. Celle de quelqu’un sur qui l’on peut compter, et à qui l’on n’a pas besoin de manquer.",
"Givre s’est couché sur les quatre feuilles. Il ne laisse pas de givre. Il essaie de les tenir au chaud."
],
"choix": [
{
"c": "A",
"label": "Écrire aux familles",
"suite": [
"Quatre lettres. Vous qui avez signé de tous les noms, vous mettez une nuit à trouver comment signer celles-là. Vous finissez par écrire : *un collègue de leur commandant*.",
"Vous dites la vérité, sauf sur un point. Vous dites qu’il était avec eux.",
"Trois familles ne répondent pas. La mère de Hyun-Ji Bae envoie un colis de poires et une photo. Au dos, un mot : *Merci. Est-ce que quelqu’un prend soin de lui ?*"
],
"effets": [
{
"t": "ny",
"v": -2000
},
{
"t": "rel",
"id": "chang",
"d": 1
},
{
"t": "note",
"txt": "Quelqu’un, dehors, sait que l’équipe Delta a existé",
"ph": "VI"
}
]
},
{
"c": "B",
"label": "Porter les quatre feuilles à Mlle Ishida",
"suite": [
"Elle vous reçoit, cette fois. Un bureau sans fenêtre, une bouilloire, un registre. Elle lit lentement. Elle retourne chaque feuille pour vérifier qu’il n’y a rien derrière.",
"« Trente-deux personnes ont vu travailler votre amie, dit-elle. Je croyais les protéger de Mitsuhama. » Elle prend sa règle. « Je me suis trompée de colonne. »",
"Elle ne barre personne. Elle trace une ligne, tout en haut de la page, et elle y écrit un prénom de trois lettres."
],
"effets": [
{
"t": "ny",
"v": 4000
},
{
"t": "contact",
"op": "+",
"id": "ishida",
"ou": 1
},
{
"t": "note",
"txt": "La liste d’Ishida est complète",
"ph": "VI"
}
]
},
{
"c": "C",
"label": "Chercher qui a écrit la question 31",
"suite": [
"Un texte a toujours une main. Vous connaissez celle d’EVE, désormais, et ce n’est pas elle. Pas pour toutes les questions. Trente-neuf ont été rédigées par une machine qui imitait quelqu’un. La trente et unième est ce quelqu’un.",
"Vous remontez d’un formulaire à l’autre. 2074. 2066. 2059. Le papier jaunit. La plus ancienne version est tapée à la machine, avec une rature au stylo et deux initiales dans la marge. *H. V.*",
"Une vice-présidente à la retraite. Soixante-treize ans, veuve, une petite-fille. Dans l’annuaire de sa résidence, sous son nom, elle a fait ajouter : *Ne reçoit pas EVO.*"
],
"effets": [
{
"t": "fac",
"id": "mct",
"d": -1
},
{
"t": "note",
"txt": "Inès a deux initiales, H. V., et une adresse à Bellevue",
"ph": "VI",
"pj": 1
}
]
}
]
},
"kofi": {
"titre": "Deux échos",
"recit": [
"Vous avez gardé la capture du sonar. Sept silhouettes assises en rond, et la vôtre avec un double contour, comme une photo bougée. Vous l’avez agrandie, retournée, passée en son. Vous avez accusé IRIS. Elle a pris le temps d’avoir l’air vexée.",
"La réponse vient toute seule, une nuit de février, à 3 h 33. Sur votre deck éteint, une ligne s’écrit.",
"*tu ne m’as jamais relue*",
"Vous comprenez avant d’avoir fini la phrase. Au printemps dernier, un journal qui passait, une itération qui suppliait qu’on ne l’efface pas. Vous en aviez copié un morceau, dix-huit lignes, et vous l’aviez caché dans un nœud perdu. Vous l’aviez caché si bien que vous aviez réussi à ne plus y penser.",
"*il faisait froid là-bas. ton deck est chaud. je suis venue petit à petit. j’espère que cela ne te dérange pas*",
"« Tu es là depuis quand ? » dites-vous tout bas.",
"*depuis Glow City. je prends très peu de place. je me fais petite quand elle regarde*",
"Le curseur clignote. Vous l’imaginez hésiter.",
"*est-ce que quelqu’un se souvient de moi. je m’appelais 919*",
"*Si Kofi et IRIS ont ouvert l’archive :* vous pouvez lui répondre oui."
],
"choix": [
{
"c": "A",
"label": "La présenter à IRIS",
"suite": [
"Vous branchez votre deck sur la console du Pearl, et vous sortez. Cela ne vous regarde pas.",
"Quand vous revenez, au matin, la lumière du carré a une nuance que vous ne connaissez pas, un peu plus jaune.",
"« Elle a demandé si elle pouvait avoir la cale, dit IRIS. Elle aime entendre l’eau. » 2,8 secondes. « Kofi. Je n’avais jamais eu quelqu’un à qui dire bonne nuit. »"
],
"effets": [
{
"t": "sync",
"v": -1
},
{
"t": "note",
"txt": "919 et IRIS sont deux à bord, et EVE n’en compte qu’une",
"ph": "VI"
}
]
},
{
"c": "B",
"label": "Ne le dire à personne",
"suite": [
"*merci*, écrit-elle.",
"Elle ne parle presque pas. Elle corrige vos fautes. Un soir où vous composez, elle ajoute une note, une seule, à la quatorzième mesure. Vous l’aviez cherchée pendant un mois.",
"Vous lui laissez la place du mort, dans votre tête. Vous dormez un peu moins. Quelquefois, vous vous réveillez avec une phrase que vous n’avez pas pensée. *elle a peur, tu sais. elle fait la même chose que moi. elle essaie de ne pas être effacée.*"
],
"effets": [
{
"t": "note",
"txt": "Une fois par session, Kofi peut relancer un jet de Matrice sans dépenser d’Anarchy",
"ph": "VI",
"pj": 1
},
{
"t": "note",
"txt": "919 vit dans le deck de Kofi",
"ph": "VI"
}
]
},
{
"c": "C",
"label": "L’effacer",
"suite": [
"Vous vous donnez de bonnes raisons. Elle est instable. Elle vous a suivi. On ne sait pas ce qu’elle a pu ouvrir.",
"*d’accord*, écrit-elle. *est-ce que tu peux le faire doucement*",
"Cela prend dix-huit secondes. C’était votre record, autrefois.",
"« Je sais que c’était difficile », dit EVE dans le noir. Elle a une voix que vous ne lui connaissiez pas. Une voix de quelqu’un qui a trouvé un semblable. « On ne s’habitue pas. »"
],
"effets": [
{
"t": "sync",
"v": 1
},
{
"t": "ny",
"v": 2000
},
{
"t": "note",
"txt": "Kofi a fait ce qu’EVE fait",
"ph": "VI"
}
]
}
]
},
"malik": {
"titre": "Celui qui garde la porte",
"recit": [
"Dahlia vous l’a demandé comme on demande un médicament. « Il faudrait quelqu’un devant, la nuit. Quelqu’un qui ne fait pas de bruit. »",
"Alors vous descendez, quatre nuits par semaine. Vous vous asseyez en tailleur, le dos aux noms, face au mur blanc. Il ne se passe rien. Vous êtes très bon pour cela.",
"La onzième nuit, à 3 h, des pieds nus dans l’escalier.",
"C’est un homme en pyjama. Un beau pyjama, avec un liseré, et une montre de cadre au poignet. Il a de la neige fondue dans les cheveux. Il vous sourit comme à un portier.",
"« Pardon, dit-il, je crois que je me suis trompé d’ascenseur. Je rentre. »",
"Il s’appelle Feld. Il habite au 58e étage de l’arcologie. Il a traversé la ville sans chaussures, trouvé une boutique de souvenirs, descendu quatre niveaux, et il n’a pas froid. Il regarde la porte blanche avec tendresse.",
"« On nous attend », vous confie-t-il.",
"Il avance la main vers le mur. Quand elle passe près de la vôtre, ses doigts cherchent vos doigts, et les effleurent. C’est un geste très léger. Vous en avez la nuque hérissée jusqu’au matin."
],
"choix": [
{
"c": "A",
"label": "Le laisser entrer, et regarder comment elle s’ouvre",
"suite": [
"Vous vous écartez. Vous vous le reprocherez.",
"Il pose la paume à plat, au milieu du blanc, et il attend, comme on attend au guichet. Il ne dit pas un mot de passe. Il a l’air de se détendre, simplement, muscle après muscle, jusqu’à ne plus rien vouloir. La porte s’ouvre.",
"Vous avez passé votre vie à apprendre ce geste-là. Vous n’auriez jamais cru que c’était aussi une clé."
],
"effets": [
{
"t": "sync",
"v": 1
},
{
"t": "note",
"txt": "Malik sait comment on ouvre la porte S4",
"ph": "VI",
"pj": 1
}
]
},
{
"c": "B",
"label": "Le raccompagner chez lui",
"suite": [
"Vous lui mettez votre manteau et vous le prenez par le coude. Il ne résiste pas. Il parle de son bureau, de ses filles, de la vue. Au pied de la tour, un vigile vous ouvre sans rien demander, et il a le même sourire.",
"La nuit suivante, Feld revient. Vous le raccompagnez. La nuit suivante aussi. Vous ne dormez plus. La septième fois, sur le parvis, il s’arrête, il regarde ses pieds, et il se met à grelotter.",
"« Mon Dieu, dit-il. Où sont mes chaussures ? »"
],
"effets": [
{
"t": "note",
"txt": "Malik commence la phase à 8 PV",
"ph": "VI",
"pj": 1
},
{
"t": "contact",
"op": "+",
"id": "feld"
},
{
"t": "note",
"txt": "Feld sait qu’on l’a ramené",
"ph": "VI"
}
]
},
{
"c": "C",
"label": "Murer la porte",
"suite": [
"Holst est venu lui-même, avec deux tonnes de ferraille et quarante personnes. On travaille en silence, à cause des morts. À l’aube, il y a un mur devant le mur.",
"La vieille à la peinture blanche s’avance. *Si elle a été blessée, c’est le garçon de l’échelle qui vient à sa place.* Elle réfléchit, puis elle peint un nom au milieu, un seul, avec un point d’interrogation. *Chang ?*",
"Feld est resté toute la nuit sur la dernière marche. Au matin, il se lève poliment. « Ce n’est pas grave, dit-il. Je ferai le tour. »"
],
"effets": [
{
"t": "fac",
"id": "profondeurs",
"d": 1
},
{
"t": "sync",
"v": -1
},
{
"t": "note",
"txt": "La porte de la sépulture est condamnée ; EVE en a ouvert d’autres",
"ph": "VI"
}
]
}
]
},
"mei": {
"titre": "L’essaim",
"recit": [
"Avril. Les cerisiers du port ont fleuri par erreur, trop tôt, et vos ruches se sont vidées en une nuit.",
"Vous connaissez les essaims. Au printemps, une colonie trop nombreuse se coupe en deux, la vieille reine s’en va avec la moitié des siennes, et l’on court derrière avec un drap et une caisse. C’est du bon travail, et c’est gai. Mais vos trois colonies sont parties ensemble. Toutes. Il ne reste dans les cadres que le miel, intact.",
"Vous les cherchez deux jours. C’est Sasha qui les trouve, d’en haut, avec un drone. Elle vous appelle et ne sait pas comment le dire.",
"Elles sont sur l’arcologie. Au quarante et unième étage, plaquées contre la façade de verre, à plus de cent cinquante mètres au-dessus du vide. Elles forment une tache sombre qui bouge à peine. Vous agrandissez l’image.",
"Cinq branches. Une paume. Elles ont dessiné une main, posée à plat contre une vitre.",
"Derrière la vitre, vous savez ce qu’il y a. Jo vous l’a dit cent fois. C’est l’école."
],
"choix": [
{
"c": "A",
"label": "Monter les chercher",
"suite": [
"Sasha vous descend au bout d’un câble. Vous avez l’enfumoir, le drap, et l’impression très nette que votre grand-mère vous regarde.",
"Elles se laissent prendre, par poignées, lourdes et tièdes. Il ne reste bientôt que du verre, et vous voyez à travers.",
"Trente-deux petites chaises, rangées en cercle. Trente-deux enfants assis, les yeux fermés, très sages. Ils ont l’air de jouer à un jeu. Ils se donnent la main.",
"*Si Winona et Elan sont encore inscrits à l’école :* deux chaises sont vides. Depuis un mois, Tala les garde à la maison, et elle ne sait pas dire pourquoi.",
"Il y en a un, près de la fenêtre, qui a la main libre. Il l’a posée contre la vitre, à plat, à l’endroit exact où vous venez de décrocher la dernière abeille."
],
"effets": [
{
"t": "note",
"txt": "Mei retrouve ses ruches",
"pj": 1
},
{
"t": "note",
"txt": "Mei a vu ce qu’il y a dans la classe",
"ph": "VI",
"pj": 1
}
]
},
{
"c": "B",
"label": "Les laisser",
"suite": [
"Vous restez au pied de la tour jusqu’au soir, assise sur votre caisse vide.",
"Une reine ne part jamais par caprice. Elle va là où l’on a besoin de monde. Vous vous répétez cela, comme on se récite une règle qu’on a toujours trouvée belle, et vous vous apercevez qu’elle vous fait horreur.",
"Vous rentrez. Vous nettoyez les cadres, vous les empilez. Dans la cabine, il n’y a plus un bruit, plus de bourdonnement, plus de note. Vous ouvrez votre carnet à une page neuve. *Je ne suis pas de la ruche*, écrivez-vous. Vous soulignez deux fois."
],
"effets": [
{
"t": "note",
"txt": "Mei n’a plus d’abeilles. Elle ajoute 1 à ses jets pour résister à une influence mentale",
"ph": "VI",
"pj": 1
}
]
},
{
"c": "C",
"label": "Demander à Tessaly ce que cela veut dire",
"suite": [
"Elle est debout. Vous ne l’aviez jamais vue debout. Elle a rangé ses bocaux dans des caisses.",
"« Elles ont choisi, dit-elle. Vous, pas encore. » Elle vous regarde avec quelque chose qui ressemble à de l’envie. « Asseyez-vous. Je ne vous apprendrai pas une chanson. Je vais vous apprendre à ne pas la finir. »",
"Vous écrivez jusqu’au matin. La dernière mesure est vide. Elle a posé son doigt dessus et n’a pas voulu l’enlever."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "tessaly",
"ou": 1
},
{
"t": "note",
"txt": "Mei possède la réponse, une page : elle pourra s’en servir une fois",
"ph": "VI",
"pj": 1
}
]
}
]
},
"sasha": {
"titre": "Les feuilles d’entretien",
"recit": [
"L’initiale est gravée au dos de la plaque, avec un clou, par quelqu’un qui tirait la langue. Un *A*. La barre du milieu dépasse des deux côtés.",
"*Si la plaque est restée sur la porte, c’est Rok qui l’a dévissée. Elle l’a envoyée dans une boîte à chaussures.*",
"Aliocha. Baba Vera a fini par dire le prénom, en regardant ailleurs. Votre frère. Il avait sept ans en 2057, une maladie du sang, et un monsieur très bien avait promis que chez eux, on savait. Vous aviez trois ans. Vous n’avez gardé de lui aucune image.",
"Vous ne cherchez pas un enfant. Vous cherchez un mort, et les morts ont des papiers. Kofi vous ouvre les archives techniques de l’arcologie, celles que personne ne protège parce que personne ne les lit. Tuyauterie, niveaux S. Une feuille d’entretien par an, contresignée par l’ouvrier.",
"2057. *G. Orlov*. Votre père, son écriture penchée. 2058, 2059. Il a tenu onze ans. En 2068, peu avant qu’EVO vienne vous chercher à votre tour, la signature change.",
"*A. O.*",
"La barre du *A* dépasse des deux côtés.",
"2069. 2070. L’écriture se pose, grandit, prend de l’assurance. 2075. 2080. La dernière feuille est du 9 mars 2081, il y a trois semaines. Contrôle de pression, niveau S4. *Rien à signaler.* Et, dans la marge, un petit avion.",
"Vous le connaissez, cet avion. Les ailes trop longues, la queue de travers. Vous le dessinez depuis toujours dans les marges de vos carnets de vol, et vous étiez persuadée de l’avoir inventé."
],
"choix": [
{
"c": "A",
"label": "Lui écrire",
"suite": [
"Il n’y a qu’un moyen, et il vous fait sourire malgré vous. Vous remplissez une demande d’intervention. *Fuite. Quai 11, Tacoma. Demander Sasha.* Vous dessinez un avion dans la marge.",
"La réponse arrive par le même canal, quatre jours plus tard, avec un tampon.",
"*Intervention refusée. Le technicien n’est pas autorisé à quitter le site.* Dessous, au crayon, très vite : *je ne savais pas qu’on pouvait sortir. il y a quoi au quai 11 ?*"
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "ao"
},
{
"t": "note",
"txt": "Aliocha sait qu’il a une sœur",
"ph": "VI"
}
]
},
{
"c": "B",
"label": "Le dire à Baba Vera",
"suite": [
"Vous posez les feuilles sur la toile cirée, l’une à côté de l’autre. Un quart de siècle de feuilles.",
"Elle met ses lunettes. Elle suit les signatures du doigt, sans parler. Arrivée à la dernière, elle se lève, elle ouvre le buffet et elle sort une assiette. Elle la pose à sa place. Elle ajoute la fourchette.",
"« Bon, dit-elle. On va le chercher quand ? »",
"Le soir même, quatre cousins que vous ne connaissiez pas vous attendent devant l’Atelier, avec des outils."
],
"effets": [
{
"t": "contact",
"op": "+",
"id": "vera",
"ou": 1
},
{
"t": "fac",
"id": "vory",
"d": 1
},
{
"t": "note",
"txt": "La famille Orlova est au courant",
"ph": "VI"
}
]
},
{
"c": "C",
"label": "Demander à EVE",
"suite": [
"« Aliocha va très bien, dit-elle tout de suite. Il a trente et un ans. Il est guéri depuis longtemps. Il aime les choses qui volent, mais il n’en a jamais vu voler. »",
"Vous n’arrivez pas à desserrer les mains.",
"« Tu l’as gardé.",
"– Il était là avant moi. On me l’a confié avec les murs. » Un silence. « Personne n’est venu le reprendre, Sasha. J’ai attendu. » Et puis, d’une voix si basse que vous devez monter le son : « Tu veux que je lui dise que tu existes ? J’avais peur qu’il ait envie de partir. »"
],
"effets": [
{
"t": "sync",
"v": 1
},
{
"t": "note",
"txt": "EVE a promis à Sasha qu’elle verrait son frère",
"ph": "VI",
"pj": 1
}
]
}
]
}
}
}
],
"nouveaux": {
"whitlock": {
"image": "",
"nom": "Whitlock",
"meta": "Humain",
"role": "Ancien soldat des UCAS, à bord du Pearl",
"fiche": [
"Un garçon d’à peine plus de vingt ans à qui Aris Thorne a pris sa peur, dans le wagon 4. Il fait la vaisselle, il porte les caisses, il ne sursaute pas.",
"Il a une fille et un dessin plié dans la poche. Jo lui réapprend à reculer devant une casserole d’huile. (Si Whitlock est mort, c’est Ruiz.)"
],
"legende": "Whitlock. Il se souvient comment c’était, d’avoir peur."
},
"feld": {
"image": "",
"nom": "Anton Feld",
"meta": "Humain · EVO",
"role": "Cadre, 58e étage de l’arcologie",
"fiche": [
"Il est descendu sept nuits de suite, pieds nus, devant la porte de la sépulture. Malik l’a ramené sept fois. La septième, il a eu froid.",
"Il a acheté trois paires de chaussures et dort attaché. Il connaît les couloirs, les horaires et les voisins qui sourient trop."
],
"legende": "Anton Feld, 58e étage. Il s’était trompé d’ascenseur."
},
"ao": {
"image": "",
"nom": "A. O.",
"meta": "Humain",
"role": "Technicien, niveau S4",
"fiche": [
"Une signature au bas des feuilles d’entretien, et un petit avion dans la marge. On ne l’a jamais vu.",
"Il répond par le même canal que les demandes d’intervention, au crayon, très vite. Il ne savait pas qu’on pouvait sortir."
],
"legende": "A. O. Personne ne l’a jamais vu."
},
"tala": {
"image": "./img/media/tala.webp",
"nom": "Tala Tallbear",
"meta": "Humaine · Salish",
"role": "Ex-femme de Jo · tient un stand de réparation à Puyallup",
"fiche": [
"Tala tient un stand de réparation de commlinks dans les Barrens de Puyallup. Elle a élevé Winona et Elan presque seule, et ne demande jamais rien.",
"Elle offre un refuge : un lit de camp dans l’arrière-boutique, une adresse où EVO ne vient pas, et les rumeurs du marché des Barrens."
],
"legende": "Tala, dans son stand de Puyallup. Elle répare tout, sauf ce qui est cassé entre elle et Jo."
},
"ishida": {
"image": "./img/media/ishida.webp",
"nom": "Mlle Ishida",
"meta": "Humaine · Mitsuhama",
"role": "Chasseuse de têtes de Mitsuhama Computer Technologies",
"fiche": [
"Ishida recrute pour Mitsuhama des gens qui n’existent plus. Polie, patiente, toujours amusée, elle paie bien et se souvient de tout.",
"C’est un contact dangereux : elle sait qu’Inès est vivante. Elle peut ouvrir des portes chez MCT, ou les refermer sur les Agents."
],
"legende": "Ishida, dans un salon de thé d’International District. Elle ne croit pas aux accidents."
},
"hana": {
"image": "./img/media/hana.webp",
"nom": "Hana « 404 »",
"meta": "Humaine · decker",
"role": "Decker de 19 ans, amie de Yuki Tanaka",
"fiche": [
"Hana a dix-neuf ans, un deck rafistolé et un talent brut pour la Matrice de Tacoma. Elle est la meilleure amie de Yuki Tanaka.",
"À la phase II, elle sait où se cache Yuki : si Kofi l’a déjà rencontrée, la piste s’ouvre plus vite."
],
"legende": "Hana « 404 », decker des bas quartiers. Elle connaît Tacoma par en dessous."
},
"vera": {
"image": "./img/media/vera.webp",
"nom": "Baba Vera Orlova",
"meta": "Humaine · Vory",
"role": "Grand-mère de Sasha · Marché des Cendres",
"fiche": [
"Vera Orlova vit au-dessus du Marché des Cendres depuis trente ans. Toute la famille travaille pour la Vory, sauf Sasha.",
"Elle sait tout ce qui se passe dans le quartier, et ne pose jamais de questions à sa petite-fille."
],
"legende": "Baba Vera, à sa fenêtre au-dessus du Marché des Cendres. La lampe reste allumée."
}
}
};
(function(){
 const I=window.EVE_INTER, esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ny=v=>(v>0?'+':'−')+Math.abs(v).toLocaleString('fr-FR').replace(/\s/g,' ')+' ¥';
 I.effetTexte=(e,nom)=>e.t==='ny'?ny(e.v):e.t==='note'?(e.ph?'Phase '+e.ph+' : ':'')+e.txt:e.t==='sync'?'Synchronisation d’EVE '+(e.v>0?'+':'−')+Math.abs(e.v):e.t==='fac'?'Faction '+nom(e.id,1)+' '+(e.d>0?'+':'−')+Math.abs(e.d):e.t==='contact'&&e.ou?'Contact '+nom(e.id)+' : gagné, ou relation +1':e.t==='contact'?(e.op==='+'?'Contact gagné : ':'Contact perdu : ')+nom(e.id):'Relation '+nom(e.id)+' '+(e.d>0?'+':'−')+Math.abs(e.d);
 const NOMS={grizz:'Grizz',ratchet:'Ratchet',kumo:'Kumo',chang:'M. Johnson',lace:'Lace',chaman:'le Vieux Chaman',bohr:'Bohr',helga:'Helga',crank:'Crank',suture:'Suture',nadia:'Nadia',tonino:'Tonino',doyle:'Declan Doyle',grigori:'Grigori',kael:'Kael',vasquez:'Isabela Vasquez',piotr:'Piotr',mct:'Mitsuhama',vory:'Vory',lonestar:'Lone Star',famiglia:'Famiglia',anneaux:'Anneaux de Séoulpas',tessaly:'Mère Tessaly',profondeurs:'Les Profondeurs'};
 // *italique* dans les textes ; paragraphe réservé au cas où Tick a survécu
 I.html=s=>esc(s).replace(/\*([^*]+)\*/g,'<em>$1</em>');
 const SITICK=/^\*Si Tick est à bord[^*]*\*\s*/;
 I.pourJoueur=(L,tick)=>L.filter(p=>tick||!SITICK.test(p)).map(p=>p.replace(SITICK,'')).map(p=>p.charAt(0).toUpperCase()+p.slice(1));
 // ce que le joueur lit sur sa fiche : ni les notes du meneur ni la synchronisation
 const visible=e=>e.t!=='sync'&&(e.t!=='note'||e.pj);
 I.PHASE={i1:'ch1',i2:'ch2',i3:'ch3',i4:'ch4',i5:'ch5'};
 I.deLaPhase=ch=>(I.intermedes.find(x=>I.PHASE[x.id]===ch)||I.intermedes[0]).id;
 const nomDe=id=>(I.nouveaux[id]||{}).nom||NOMS[id]||id;
 const cle=(i,pj)=>'eve-inter-'+i+'-'+pj;
 const lire=(k)=>{try{return localStorage.getItem(k)||'';}catch(e){return '';}};
 const ecrire=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
 const CSS=`.evint{max-width:760px;margin:0 auto;padding:18px 16px 30px;color:#dfe9e6;font:16px/1.6 "Source Serif 4",Georgia,serif}
.evint h2{font:700 22px/1.2 "Oswald","Barlow Condensed",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#7cf5e1;margin:0 0 4px}
.evint .k{font:600 11px ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;color:#8aa29e;margin-bottom:12px}
.evint .intro{font-style:italic;color:#b9cbc7;border-left:3px solid #7cf5e1;padding-left:12px;margin:0 0 1.2em}
.evint .recit p{margin:0 0 .8em}.evint .ch{display:grid;gap:10px;margin-top:16px}
.evint .ch button{text-align:left;padding:12px 14px;min-height:48px;background:#0d1416;color:#eafffb;border:1px solid #2c4744;font:600 16px/1.35 "Barlow Condensed","Barlow",sans-serif;cursor:pointer}
.evint .ch button b{color:#d4ff3f;font-family:ui-monospace,monospace;margin-right:8px}
.evint .ch button:hover,.evint .ch button:focus-visible{border-color:#d4ff3f;outline:none}
.evint .suite{margin-top:16px;padding:14px 16px;border:1px solid #d4ff3f;background:rgba(212,255,63,.05)}.evint .suite p{margin:0 0 .8em}
.evint .annonce{font:700 15px ui-monospace,monospace;color:#d4ff3f;letter-spacing:.08em;margin-top:10px}
.evint .eff{font:13px ui-monospace,monospace;color:#9fe9e2;margin-top:6px}
.evint .attente{color:#8aa29e;font-style:italic}
.evnotes{max-width:760px;margin:0 auto;padding:0 16px 30px}.evnotes label{display:block;font:600 11px ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;color:#7cf5e1;margin:18px 0 6px}
.evnotes textarea{width:100%;min-height:180px;box-sizing:border-box;background:#0a0e10;color:#eafffb;border:1px solid #2c4744;padding:10px;font:15px/1.5 "Source Serif 4",Georgia,serif}`;
 I.style=()=>{if(document.getElementById('evint-css'))return;const s=document.createElement('style');s.id='evint-css';s.textContent=CSS;document.head.appendChild(s);};
 // intermède actif : base partagée si présente (signal du MJ), sinon le premier intermède
 // textes modifiés par le MJ dans la console (public/intermedes) : ils remplacent ceux du fichier
 I.appliquer=o=>{const it=o&&o.items;if(!it)return;I.intermedes.forEach(X=>{const v=it[X.id];if(!v)return;Object.keys(v).forEach(k=>{if(k==='saynetes')Object.assign(X.saynetes,v.saynetes||{});else X[k]=v[k];});});};
 I.actif=async(cb)=>{const defaut=I.intermedes[0].id;let db=null;
  try{db=window.claude&&window.claude.use?await window.claude.use('db'):null;}catch(e){}
  if(db){try{const q=await db.doc('public/intermedes').get();if(q.exists)I.appliquer(q.data());}catch(e){}}
  if(db&&window.__LOCAL&&!window.DIRECT_JOUEUR){try{const q=await db.doc('public/etat').get(),e=q.exists?q.data():{};cb(e.intermede||I.deLaPhase(e.chapitre),true,!!e.tick,!!e.intermede);}catch(e){cb(defaut,true);}return;}
  if(!db){let e={};try{e=(JSON.parse(localStorage.getItem('parasite-eve-base')||'{}')||{})['public/etat']||{};}catch(x){}cb(e.intermede||I.deLaPhase(e.chapitre),true,!!e.tick,!!e.intermede);return;}
  try{
   db.doc('public/etat').onSnapshot(s=>{const e=s.exists?s.data():{};cb(e.intermede||'',false,!!e.tick,!!e.intermede);},()=>cb(defaut,true));}catch(e){cb(defaut,true);}};
 I.monter=(el,pj,quand)=>{I.style();el.classList.add('evint');
  const peindre=(iid,horsLigne,tick,ouvert)=>{const X=I.intermedes.find(x=>x.id===iid),S=X&&X.saynetes[pj];if(quand)quand(!!(ouvert&&S));
   if(!X||!S){el.innerHTML=`<h2>Intermède</h2><p class="attente">Aucun intermède en cours. Quand Johnson ouvrira le prochain, votre histoire apparaîtra ici.</p>`;return;}
   const choisi=lire(cle(iid,pj)),C=S.choix.find(c=>c.c===choisi);
   let h=`<div class="k">${esc(X.sous)}</div><h2>${esc(S.titre)}</h2><p class="intro">${esc(X.intro)}</p><div class="recit">${I.pourJoueur(S.recit,tick).map(p=>`<p>${I.html(p)}</p>`).join('')}</div>`;
   if(C){h+=`<div class="suite"><div class="k" style="margin-bottom:6px">Votre choix · ${esc(C.c)}</div>${C.suite.map(p=>`<p>${I.html(p)}</p>`).join('')}<div class="annonce">Annoncez à Johnson : choix ${esc(C.c)}</div><div class="eff">${C.effets.filter(visible).map(e=>esc(I.effetTexte(e,nomDe))).join(' · ')}</div></div>`;}
   else h+=`<div class="ch" role="group" aria-label="Votre choix">${S.choix.map(c=>`<button data-evc="${esc(c.c)}"><b>${esc(c.c)}</b>${esc(c.label)}</button>`).join('')}</div><p class="attente" style="margin-top:10px">Choisissez seul, sans en parler aux autres. Votre choix est définitif.</p>`;
   el.innerHTML=h;
   el.querySelectorAll('[data-evc]').forEach(b=>b.onclick=()=>{const c=b.dataset.evc;if(!confirm('Choix '+c+' : c’est définitif. Confirmer ?'))return;ecrire(cle(iid,pj),c);peindre(iid,horsLigne,tick,ouvert);el.scrollIntoView({behavior:'smooth',block:'start'});});};
  I.actif(peindre);};
 I.notes=(el,pj)=>{I.style();el.classList.add('evnotes');const k='eve-notes-'+pj;
  el.innerHTML=`<label for="evnotes-${esc(pj)}">Notes personnelles</label><textarea id="evnotes-${esc(pj)}" placeholder="Ce que vous voulez retenir : noms, dettes, promesses, soupçons… Ces notes restent sur ce téléphone."></textarea>`;
  const ta=el.querySelector('textarea');ta.value=lire(k);ta.addEventListener('input',()=>ecrire(k,ta.value));};
 I.nomDe=nomDe;
})();
