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
}
],
"nouveaux": {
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
 I.effetTexte=(e,nom)=>e.t==='ny'?ny(e.v):e.t==='contact'?(e.op==='+'?'Contact gagné : ':'Contact perdu : ')+nom(e.id):'Relation '+nom(e.id)+' '+(e.d>0?'+':'−')+Math.abs(e.d);
 const NOMS={grizz:'Grizz',ratchet:'Ratchet',kumo:'Kumo',chang:'M. Johnson',lace:'Lace',chaman:'le Vieux Chaman',bohr:'Bohr',helga:'Helga',crank:'Crank',suture:'Suture',nadia:'Nadia'};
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
  if(!db||(window.__LOCAL&&!window.DIRECT_JOUEUR)){cb(defaut,true);return;}
  try{
   db.doc('public/etat').onSnapshot(s=>{const e=s.exists?s.data():{};cb(e.intermede||'',false);},()=>cb(defaut,true));}catch(e){cb(defaut,true);}};
 I.monter=(el,pj)=>{I.style();el.classList.add('evint');
  const peindre=(iid,horsLigne)=>{const X=I.intermedes.find(x=>x.id===iid),S=X&&X.saynetes[pj];
   if(!X||!S){el.innerHTML=`<h2>Intermède</h2><p class="attente">Aucun intermède en cours. Quand Johnson ouvrira le prochain, votre histoire apparaîtra ici.</p>`;return;}
   const choisi=lire(cle(iid,pj)),C=S.choix.find(c=>c.c===choisi);
   let h=`<div class="k">${esc(X.sous)}</div><h2>${esc(S.titre)}</h2><p class="intro">${esc(X.intro)}</p><div class="recit">${S.recit.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`;
   if(C){h+=`<div class="suite"><div class="k" style="margin-bottom:6px">Votre choix · ${esc(C.c)}</div>${C.suite.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="annonce">Annoncez à Johnson : choix ${esc(C.c)}</div><div class="eff">${C.effets.map(e=>esc(I.effetTexte(e,nomDe))).join(' · ')}</div></div>`;}
   else h+=`<div class="ch" role="group" aria-label="Votre choix">${S.choix.map(c=>`<button data-evc="${esc(c.c)}"><b>${esc(c.c)}</b>${esc(c.label)}</button>`).join('')}</div><p class="attente" style="margin-top:10px">Choisissez seul, sans en parler aux autres. Votre choix est définitif.</p>`;
   el.innerHTML=h;
   el.querySelectorAll('[data-evc]').forEach(b=>b.onclick=()=>{const c=b.dataset.evc;if(!confirm('Choix '+c+' : c’est définitif. Confirmer ?'))return;ecrire(cle(iid,pj),c);peindre(iid,horsLigne);el.scrollIntoView({behavior:'smooth',block:'start'});});};
  I.actif(peindre);};
 I.notes=(el,pj)=>{I.style();el.classList.add('evnotes');const k='eve-notes-'+pj;
  el.innerHTML=`<label for="evnotes-${esc(pj)}">Notes personnelles</label><textarea id="evnotes-${esc(pj)}" placeholder="Ce que vous voulez retenir : noms, dettes, promesses, soupçons… Ces notes restent sur ce téléphone."></textarea>`;
  const ta=el.querySelector('textarea');ta.value=lire(k);ta.addEventListener('input',()=>ecrire(k,ta.value));};
 I.nomDe=nomDe;
})();
