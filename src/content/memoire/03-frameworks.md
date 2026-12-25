---
title: "2. Frameworks"
order: 3
description: "CodeIgniter face à Symfony : la place du framework dans la dette technique."
---

Dans le développement informatique, dès qu'une technologie atteint un certain seuil de popularité, des «bibliothèques» apparaissent. À une certaine maturité, ce sont les «frameworks» qui émergent. PHP ne fait pas exception. Les premières bibliothèques PEAR apparaissent en 2000[PMJ-HPF]. Mais ce n'est pas avant l'arrivée de PHP5 et de son implémentation de la POO en 2004 que les frameworks vont prendre de l'ampleur.

Les bibliothèques sont des composants réutilisables d'un projet à un autre, offrant une collection de fonctions spécialisées sur un sujet particulier, comme par exemple le traitement de requêtes HTTP, la sécurité, la manipulation de fichiers … Aujourd'hui développées pour la plupart en open-source par des communautés de développeurs expérimentés, leur code est majoritairement testé et robuste, pour peu qu'elles fassent partie des bibliothèques les plus populaires.

Les frameworks quant à eux sont des ensembles cohérents de composants logiciels, entre autres de bibliothèques. Ils permettent de créer les fondations et les grandes fonctionnalités d'un logiciel (routing, authentification, communication avec la base de données…). À la différence des bibliothèques, ils sont faiblement spécialisés. Comme leur nom l'indique, «cadre applicatif» ou «cadriciel» en français, ils imposent un cadre de travail, guidant dans les choix d'architecture du logiciel, par leur construction, leur philosophie.

Les avantages de l'utilisation de ces composants sont importants, tant pour l'entreprise que pour les développeurs :

- Raccourcissement des temps de développement par l'utilisation des composants du framework ou de bibliothèques tierces, faisant office de «briques» toutes prêtes dans la construction de l'application. Ces composants factorisent naturellement le code de par les fonctions qu'ils offrent.
- Concentration des efforts de développement sur la logique propre au métier servi et non celle propre à la technologie employée. Par exemple, plutôt que de développer une classe faisant une requête à un webservice, le développeur utilisant une bibliothèque comme Guzzle pourra se concentrer sur la validation des données transmises, le traitement des réponses, l'intégration de l'appel dans la logique globale du métier (quoi, quand, pourquoi).
- Augmentation de la sécurité et de la robustesse de l'application développée grâce aux mises à jour régulières des composants par la communauté de développeurs. C'est aussi là un avantage de l'open-source sur le closed-source. Là où une bibliothèque développée en interne bénéficierait peut-être d'une couverture de code de 40 % et d'une revue par trois développeurs, on peut espérer d'un composant populaire une couverture supérieure à 80 % et une revue approfondie par une dizaine de développeurs très expérimentés et une plus générale par plusieurs dizaines de développeurs suivant le développement de très près (la communauté). Les failles de sécurité, les défauts de conception, les problèmes de performances, sont ainsi bien moins probables en comparaison d'un développement en interne.
- Homogénéisation de la base de code, de la logique architecturale : ce n'est plus la logique de tel ou tel développeur qui émerge mais celle du framework employé, si tant est que celui-ci ne soit pas trop permissif et ait pour philosophie d'imposer un cadre strict et entre autres, compatible avec les lignes directrices du SIG détaillées précédemment.
- Réduction du prix du ticket d'entrée pour de nouveaux développeurs, de par le point précédent, qui retrouveront la même organisation du code et la même syntaxe d'un projet à un autre et pourront être rapidement opérationnels et productifs.

En amont, cela est aussi profitable aux ressources humaines dont la tâche de recrutement sera grandement simplifiée. Au lieu de rechercher un développeur doté d'un portefeuille de compétences suffisantes pour travailler sur un framework maison (POO, patrons de conception, architecture, système de gestion de base de données (SGBD x ou y), la recherche se portera vers un développeur avec un niveau donné sur un framework, assurant qu'il sera opérationnel rapidement et avec un minimum de formation. Des frameworks comme Zend ou Symfony proposent même des certifications attestant de ce niveau.

Une entreprise a donc tout intérêt aujourd'hui à baser ses applications sur des frameworks lorsque ceux-ci sont disponibles. Cependant, tous les frameworks ne sont pas égaux et en tant qu'outils, il convient comme à chaque fois, de choisir un outil adapté au projet envisagé. À travers deux exemples de frameworks populaires, nous allons maintenant illustrer les effets possibles de ce choix afin de valider la place du framework dans la dette technique. Ceci toujours dans le but d'apporter des éléments tangibles pour la prise de décision quant à une éventuelle modernisation.

### 2.1 CodeIgniter

La première version de ce framework a vu le jour en 2006, une année après CakePHP et Symfony pour les plus notables, et reste encore très populaire en 2015, tant en entreprise que pour les projets personnels (cf annexe). Un sondage du site SitePoint le place dans le Top 5 des frameworks utilisés en entreprise et dans les projets personnels, un top toujours mené par Laravel suivi de près par Symfony. Il recueille cette année-là près de 15 % des votes sur la plateforme de social coding Github, à égalité avec Symfony et juste derrière Laravel qui mène avec près de 23 % des votes.

<aside class="note-2026">

**Note 2026.** Ce sondage SitePoint de 2015 n'avait rien à voir avec GitHub. Laravel y arrivait premier et Symfony2 deuxième ; CodeIgniter était quatrième au travail et cinquième en projets personnels, selon les comptes rendus de l'époque.

</aside>

*Illustration 4 : Top 15 PHP Frameworks 2015 — voir les [résultats du sondage SitePoint 2015](https://www.sitepoint.com/best-php-framework-2015-sitepoint-survey-results/) ([copie archivée](https://web.archive.org/web/20261105104608/https://www.sitepoint.com/best-php-framework-2015-sitepoint-survey-results/))*

La popularité indéniable de CodeIgniter n'est pas usurpée et repose sur un certain nombre d'avantages du framework que nous allons détailler ci-après.

#### 2.1.1 Avantages

##### 2.1.1.1 Performance et frugalité

Très léger, CodeIgniter offre des performances intéressantes sur une infrastructure minimaliste pour un site au trafic faible à moyen. Des benchmarks[RL-PFB] montrent une utilisation de la mémoire près de deux fois et demi moins importante que Symfony et un temps de réponse moyen des requêtes plus rapide de 56 %. Le nombre de fonctions appelées sur un «Hello World» est moindre de 62 % par rapport à Symfony.

Il convient de noter que ces benchmarks datent de 2011 et que leurs résultats dépendent beaucoup de l'infrastructure, performance de la machine hôte et des réglages de PHP entre autres. Autre point intéressant, Laravel était déjà en 2011 une alternative performante.

Dans le cas d'une infrastructure dimensionnée pour des sollicitations plus fortes, cet avantage prendra moins d'importance. Ne serait-ce qu'un système de cache via un reverse proxy comme Varnish permettrait à ses concurrents, tels Symfony ou Zend, réputé le plus lent, de servir les pages bien plus rapidement que CodeIgniter sans cache. La performance est donc toute relative et doit être considérée de façon globale, en prenant en compte les possibilités au niveau de l'infrastructure. Il n'y a que peu d'avantages à utiliser un framework léger lorsque l'on peut avoir accès à des serveurs dédiés et une architecture distribuée.

##### 2.1.1.2 Légèreté et simplicité

La performance de CodeIgniter est grandement liée à sa légèreté et à sa simplicité d'architecture. Sa version 3 ne pèse que 2Mo, contre 46Mo pour Symfony. Le nombre d'objets instanciés et de méthodes appelées est moindre, comme le montrent les benchmarks.

Son architecture Modèle-Vue-Controller (MVC) minimaliste permet un découpage de l'application en trois couches :

- le Modèle, cœur de l'application, c'est la couche métier qui va contenir la persistance des données, via des requêtes SQL.
- la Vue, en charge de l'affichage de l'interface homme-machine (IHM), c'est la couche présentation.
- le Contrôleur, chef d'orchestre en charge du traitement des requêtes, de l'appel du modèle concerné par la requête et du renvoi des données récupérées via ce dernier dans une vue. C'est la couche application.

![Architecture MVC d'une application web](/memoire/architecture-mvc.svg)

*Illustration 5 : Architecture MVC d'une application web*


En plus de ces trois couches, CodeIgniter offre en plus :

- des helpers pour factoriser la présentation
- des bibliothèques pour factoriser les traitements

Le framework est livré nativement avec des bibliothèques et des helpers couramment utilisés, permettant entre autres de valider les formulaires (form_validation) et générer ces derniers tout en PHP (form_helpers), de créer des requêtes SQL simplement grâce à une syntaxe orientée objet (Active Record), de paginer des résultats, envoyer des emails … De ce fait, CodeIgniter n'est pas un micro-framework mais bien un framework qui se veut «fullstack» en fournissant tous les outils tant frontend que backend.

<aside class="note-2026">

**Note 2026.** Ce que CodeIgniter appelait « Active Record » est un *query builder* ; la version 3 l'a d'ailleurs renommé ainsi. L'Active Record est un autre patron (Martin Fowler, 2002) : l'objet métier y porte sa propre persistance. Il s'oppose au Data Mapper, celui de Doctrine. Cette distinction aurait éclairé toute la suite du mémoire.

</aside>

De cette légèreté et cette simplicité architecturale découle une grande facilité d'accès, même aux développeurs débutants. C'est probablement là la raison première à la popularité de ce framework. Sa courbe d'apprentissage faible permet de mettre en place des applications de faible envergure rapidement. Dès lors que le développeur maîtrise le patron de conception MVC ainsi qu'un minimum de POO, il pourra être opérationnel sur CodeIgniter et développer rapidement des fonctionnalités à forte valeur métier.

Dans une jeune entreprise aux ressources limitées, cela peut être considéré comme un avantage car les exigences du recrutement de développeurs s'en trouvent ainsi réduites. Les baromètres salariaux font d'ailleurs clairement la distinction entre les développeurs maîtrisant un framework leader (Symfony, Zend, Laravel) ou de moindre envergure (CodeIgniter, Yii, Fuel…). Il est donc tout à fait possible qu'à une étape de la croissance de l'entreprise, le choix de CodeIgniter se justifie.

#### 2.1.2 Limites techniques

CodeIgniter «a les défauts de ses qualités et les qualités de ses défauts» : voilà qui illustre parfaitement la situation de ce framework par rapport à des concurrents leaders dont les avantages et inconvénients sont plus difficiles à cerner, et ce pas seulement en raison d'une complexité plus importante.

##### 2.1.2.1 Permissivité

La philosophie du framework est clairement orientée vers la simplicité et se refuse à forcer le développeur dans ses choix. La page d'accueil du site assume totalement ces positions en affichant ces arguments :

- Pas de règles de code restrictives : le développeur peut utiliser ses propres conventions
- Des solutions simples plutôt que de la complexité (architecturale) : CodeIgniter encourage l'utilisation du MVC mais n'y force pas.

En clair, en n'imposant pas le respect du patron de conception MVC, CodeIgniter permet toutes les violations possibles.

La logique métier peut être placée à la guise du développeur, jusque dans la couche de présentation, puisqu'un appel direct au modèle est possible depuis la vue en deux lignes de code.

```php
$this->load->model('customer_model');
$customers = get_instance()->customer_model->getCustomers();
```

C'est normalement au contrôleur d'appeler le modèle pour en récupérer les données et renvoyer ces dernières à la vue pour affichage. Ce genre de pratiques ouvre la porte à tout faire dans la vue, à la manière d'une application en PHP procédural. L'utilisation du MVC dans les frameworks promet une meilleure maintenabilité par la séparation en couches. Or, concentrer trop de logique dans une seule couche ou mélanger les différentes responsabilités de ces couches prive de ce bénéfice.

Le problème se reproduit au niveau des contrôleurs. Un contrôleur ne fait normalement aucun traitement. Évidemment aucun framework ne peut empêcher d'inclure des traitements dans les contrôleurs, mais si certains souligneront l'importance de garder ces derniers légers (slim controllers, fat models) et mettront à disposition des solutions pour déplacer les traitements dans d'autres classes (les services dans Symfony), la documentation de CodeIgniter fait silence sur ce point.

> ⚠️ C'est au développeur de trouver des solutions pour garder ses contrôleurs légers. S'il n'a pas conscience de cette nécessité, le risque ici est que pour le bénéfice de la simplicité, les contrôleurs finissent par concentrer toute la logique métier, cette concentration les rendant illisibles et difficilement maintenables.

Enfin la notion de modèle est extrêmement simplifiée. Le modèle est ici considéré comme une simple collection de requêtes à la base de données. Chaque objet du domaine devrait être doté d'un modèle qui devrait renfermer avant tout les validations des différents attributs de l'objet concerné, puis les règles métier s'y rapportant. Le modèle est le seul capable de réaliser la persistance des données. Il est donc le meilleur candidat pour réaliser leur validation préalable aux requêtes à la base de données. Si l'objet métier dispose d'un attribut non nullable (sa valeur ne peut être null), c'est au modèle de faire barrage, par exemple par une exception qui sera ensuite traitée par le framework. Avec CodeIgniter, la validation des données provenant de formulaires est réalisée une fois de plus dans les contrôleurs, déplaçant toujours plus de logique dans ces derniers.

Même sur un projet CodeIgniter dont le socle aura été écrit par un développeur expérimenté et respectueux des règles du MVC, la logique métier finira par fuiter entre les différentes couches dès lors que le projet sera repris par des développeurs moins expérimentés sans encadrement fort. L'encadrement est de toutes façons contraire à la philosophie de ce framework.

##### 2.1.2.2 Architecture MVC minimaliste

L'une des limitations couramment reprochées à CodeIgniter, y compris par Phil Sturgeon[^4] lui-même dans son article «5 Things CodeIgniter Cannot Do Without a Rewrite[PS-5TCCD]», est l'absence de modularité du framework. La modularité appliquée à un framework MVC permet de rassembler toutes les couches relatives à un contexte dans un même dossier muni de sous-dossiers. Le contexte est un aspect du métier servi, utilisant une ou plusieurs classes décrivant les objets métiers.

Dans le cas du back-office étudié, nous avons par exemple la gestion de partenaires et, dans un tout autre contexte, la gestion d'une boutique en ligne. L'exemple est ici volontairement simplifié avec un nombre d'objets métiers, normalement définis dans les modèles, restreint.

À gauche du tableau ci-après, nous avons l'arborescence d'un framework non-modulaire comme CodeIgniter. Les couches M, V et C sont stockées «en vrac» dans trois dossiers distincts placés au même niveau dans l'arborescence. Tous les objets métiers se retrouvent dans un même dossier models, puis tous les contrôleurs dans un dossier distinct, controllers, et enfin les vues, dans un autre dossier views. Ici l'exemple des vues souligne le fait que l'on peut heureusement ranger les vues dans des sous-dossiers. Il en va de même pour les modèles et les contrôleurs mais cela n'offre en aucun cas la flexibilité d'une structure modulaire comme nous allons le voir.

À droite du tableau, l'arborescence d'un framework modulaire montre une structure dite «HMVC», pour «Hierarchical MVC», dans laquelle les dossiers placés le plus haut sont ceux relatifs aux contextes du métier et contiennent chacun une structure MVC.

<aside class="note-2026">

**Note 2026.** J'emploie le terme comme la communauté CodeIgniter de l'époque, à cause de l'extension « Modular Extensions – HMVC ». Ce que je décris est en réalité du MVC modulaire. Le HMVC au sens strict est une hiérarchie de triades MVC, où un contrôleur émet des sous-requêtes vers d'autres.

</aside>

Pour réaliser quels sont les avantages, autres que la clarté, d'une architecture HMVC sur une architecture MVC classique, posons-nous les questions suivantes, en considérant un projet basé sur CodeIgniter :

- Nous n'utilisons plus la boutique en ligne, quels sont les fichiers à supprimer pour nettoyer la base de code de ce contexte obsolète ?
- Nous avons aujourd'hui trois contextes simples contenant chacun de un à trois objets métiers, mais la croissance de l'entreprise laisse présager une croissance exponentielle de ces chiffres. Quel sera le nombre de fichiers à parcourir dans chaque dossier dans 2 ans ?

**Non modulaire**

```text
.
├── controllers
│   ├── offer.php
│   ├── order.php
│   ├── partner.php
│   ├── product.php
│   ├── promocode.php
│   └── user.php
├── models
│   ├── offer_model.php
│   ├── order_model.php
│   ├── partner_model.php
│   ├── product_model.php
│   ├── promocode_model.php
│   └── user_model.php
└── views
    ├── offer
    │   ├── create.php
    │   ├── delete.php
    │   ├── read.php
    │   └── update.php
    ├── order
    │   ├── create.php
    │   ├── delete.php
    │   ├── read.php
    │   └── update.php
    ├── partner
    │   …
    ├── product
    │   …
    ├── promocode
    │   …
    └── user
        …
```

**Modulaire**

```text
.
├── partner
│   ├── controllers
│   │    ├── offer.php
│   │    ├── partner.php
│   │    └── promocode.php
│   ├── models
│   │    ├── offer_model.php
│   │    ├── partner_model.php
│   │    └── promocode_model.php
│   └── views
│        ├── offer
│        │   ├── create.php
│        │   ├── delete.php
│        │   ├── read.php
│        │   └── update.php
│        ├── partner
│        │   ├── create.php
│        │   ├── delete.php
│        │   ├── read.php
│        │   └── update.php
│        └── promocode
│            …
├── shop
│   ├── controllers
│   │    ├── order.php
│   │    └── product.php
│   ├── models
│   │    ├── order_model.php
│   │    └── product_model.php
│   └── views
│        ├── order
│        │   …
│        └── product
│            …
└── user
    ├── controllers
    │    └── user.php
    ├── models
    │    └── user_model.php
    └── views
         └── user
             …
```

- Les partenaires se voient aujourd'hui dotés de nouvelles fonctionnalités, ils peuvent être regroupés sous une même enseigne. Où placer l'objet métier relatif à cette nouvelle notion ?

> ⚠️ Face à une architecture MVC classique, la réponse la plus probable d'un développeur inexpérimenté ignorant des principes SOLID évoqués en première partie sera : dans le modèle partner, puisque cela concerne les partenaires. Il violera ainsi le SRP et favorisera l'apparition des phénomènes de gravité de code (voir 1.) et de «God objects».

Avec un framework HMVC, des questions viennent naturellement quant à la place des différents objets et des différentes logiques. Très vite, chaque module sera couplé d'une façon ou d'une autre aux autres modules, mais ce franchissement des limites du module poussera a minima les développeurs à se poser des questions sur la pertinence de leurs choix.

CodeIgniter n'est donc pas adapté à un projet complexe servant un métier multi-facettes, qui va engendrer la création d'un grand nombre d'objets métiers et de fichiers. Un framework modulaire permettra une organisation optimale. La non-modularité de CodeIgniter a d'ailleurs divisé la communauté en 2008, soit deux ans à peine après sa création. De cette division est né le framework Kohana. Nous pouvons aussi relever que Zend Framework apparu en 2006 supportait aussi le HMVC dans sa version 1.1, et à plus forte raison dans sa version 2 disponible dès 2012. Ce dernier framework s'est imposé hors des frontières françaises occupées majoritairement par Symfony, comme un standard de l'industrie.

<aside class="note-2026">

**Note 2026.** Le fork date de 2007 : il s'appelait d'abord BlueFlame, avant de devenir Kohana. Et son motif était surtout la gouvernance : des corrections et des fonctionnalités demandées par la communauté qui n'étaient pas intégrées.

</aside>

##### 2.1.2.3 Retard dans les pratiques

CodeIgniter dans sa version 2 ne réclamait que PHP 5.2 pour fonctionner. La version 3 qui n'est apparue qu'en 2015 conseille aujourd'hui PHP 5.6 tout en mentionnant que toute version supérieure à 5.3 devrait être supportée. La longue vie de la version 2 du framework a donc accumulé du retard dans l'usage de PHP et certaines des nouvelles fonctionnalités largement utilisées aujourd'hui dans toute base de code «moderne».

<aside class="note-2026">

**Note 2026.** Précisément, CodeIgniter 2 exigeait PHP 5.1.6.

</aside>

Les espaces de noms (namespaces), apparus en PHP 5.3, en sont le plus bel exemple. Ils permettent de hiérarchiser les objets dans une arborescence à la manière de fichiers dans des répertoires et d'éviter les collisions entre les noms des différentes classes. Le problème des collisions peut être contourné simplement en utilisant des préfixes aux noms des classes. Par exemple,

```php
class app_shop_user_controller {}

class app_web_user_controller {}
```

Bien que l'élégance de la syntaxe fasse ici défaut, le problème des collisions est réglé. C'est là un contournement plus qu'une solution déjà retenu par Zend pour son framework v.1, avant l'arrivée des namespaces en PHP.

La non-utilisation des namespaces ne prive pas seulement les développeurs utilisant CodeIgniter d'une syntaxe élégante et d'une organisation des classes explicite. L'utilisation du chargement automatique (autoloading) des classes basé sur la norme PSR-0 est aussi rendue inaccessible. En respectant cette norme, il devient possible de charger automatiquement les classes avec une simple inclusion d'un autoloader (celui de composer ou celui proposé par le PHP-FIG) dans le fichier d'initialisation (bootstrap) du framework. Bien sûr, même dans un projet CodeIgniter historique il reste possible d'inclure ce type d'autoloader, mais il ne fonctionnera que pour les classes externes au framework, les bibliothèques tierces installées via Composer par exemple.

<aside class="note-2026">

**Note 2026.** Deux erreurs ici. PSR-0 était dépréciée depuis 2014 au profit de PSR-4. Surtout, Composer peut charger n'importe quelle classe applicative dotée d'un namespace dans un projet CodeIgniter ; la version 3 propose même une option `composer_autoload`. C'était une voie de sortie progressive, sans rapport avec l'architecture hexagonale.

</aside>

Si nous voulions charger automatiquement des classes métier sans complexité additionnelle, il faudrait que celles-ci soient totalement découplées du framework et de ses composants. Cela nous pousserait vers une technique architecturale (architecture hexagonale que nous présenterons plus tard) ajoutant une importante complexité alors que l'un des avantages majeurs de CodeIgniter est sa simplicité.

Il faudra donc s'en remettre à l'autoloader de CodeIgniter qui au final, n'en est pas vraiment un autoloader mais plutôt un «always loader» (dixit Phil Sturgeon), un tableau contenant des classes dont l'emplacement n'est possible que dans les dossiers prévus par le framework (controllers, models, libraries, helpers) et dont le contenu sera chargé via un singleton, ce qui limite grandement les possibilités en termes de POO.

Ici la simplicité de CodeIgniter a un coût élevé et tend à garder les développeurs prisonniers de ses parti-pris ainsi que de techniques aujourd'hui abandonnées au profit d'autres, plus flexibles et pratiques.

##### 2.1.2.4 Absence d'ORM

Un mapping objet-relationnel (en anglais object-relational mapping ou ORM) est une technique de programmation qui crée l'illusion d'une base de données orientée objets à partir d'une base de données relationnelle en définissant des correspondances entre cette base de données et les objets du langage utilisé. (Source : Wikipedia).

L'ORM va donc permettre d'instancier un objet d'une classe clairement définie et de l'hydrater avec les données présentes dans le SGBD. Cet objet pourra être accédé ou modifié puis persisté de nouveau sans avoir à écrire de requêtes SQL.

Sans ORM, les résultats extraits du SGBD seront présentés sous forme de tableaux ou d'objets de classe standard. Le développeur ne travaille pas dans un réel paradigme objet et doit avoir une connaissance approfondie du modèle de données sur lequel est appuyée l'application.

![Mapping objet-relationnel](/memoire/mapping-objet-relationnel.svg)

*Illustration 6 : Mapping objet-relationnel*

L'ORM permet de synchroniser deux représentations différentes des données : la représentation objets, en mémoire, et la représentation persistante, en base de données.

Il gère les relations entre les objets. Sans lui, chaque relation implicite du modèle de données va réclamer soit l'ajout d'une jointure à la requête récupérant la donnée du SGBD, soit l'utilisation d'une seconde requête distincte pour hydrater l'objet. Cela ajoute autant à la taille de la base de code et à la complexité de cette dernière.

Prenons un cas simple : un client et ses adresses. Le client a plusieurs adresses, chaque adresse est située dans un pays. Dans une base de données normalisée, cela représente quatre tables et trois jointures : customer, address, country, et customer_address pour faire la jointure entre le client et ses adresses, soit une relation de un à plusieurs (OneToMany). Sans ORM, il faudra écrire une requête avec les jointures nécessaires, ce qui est extrêmement verbeux et sans réelle valeur ajoutée (tout développeur sait écrire ces requêtes). À ce stade, chaque nouvelle relation de l'objet persisté va venir augmenter la taille de la requête et de l'objet chargé en mémoire.

<aside class="note-2026">

**Note 2026.** Une table de jointure sert aux relations plusieurs-à-plusieurs. Pour un client et ses adresses, une colonne `customer_id` dans la table des adresses suffit.

</aside>

> ⚠️ Pour éviter ce phénomène d'accroissement du nombre de jointures, le développeur pourrait être tenté de dé-normaliser la base de données et ajouter les adresses dans la table customer, avec autant de colonnes address_x (x = 1, puis 2, puis 3…) que nécessaires.

C'est bien sûr une très mauvaise idée car

- le nombre d'adresses liées au client ne serait pas flexible
- la taille de l'objet hydraté ne diminuerait pas, même si la requête sera simplifiée elle récupérera tout de même systématiquement toutes les adresses
- la place occupée par la persistance de l'objet augmenterait de par les colonnes vides (null), inutiles si le client n'a par exemple qu'une seule adresse et que la table en prévoit deux ou plus
- la lecture de la table et de l'objet serait alourdie dans un parangon de «code sale»

Nous évoquons ici un cas simple mais qu'en est-il dans un domaine complexe, doté de nombreux objets aux relations multiples entre eux ? Quelle sera la taille des objets manipulés et des requêtes les récupérant en base de données ?

Une façon simple de contourner ce problème sans ORM sera de multiplier les méthodes dans le modèle. Une autre, plus élégante mais non moins verbeuse et plus maintenable, sera de créer une fonction «à tout faire» prenant en paramètres deux tableaux : l'un des valeurs recherchées dans les colonnes, l'autre des noms des tables sur lesquelles effectuer les jointures. Cette dernière solution réclamera la plus grande rigueur de code, avec une gestion d'exceptions sans failles et une remontée des erreurs explicite. Cela revient quasiment à développer un ORM miniature soi-même. Ceci est bien sûr possible mais on peut alors s'interroger sur le gain apporté à l'entreprise par le développement d'un outil simpliste faisant de façon dégradée ce que font des bibliothèques connues, testées et largement utilisées comme Propel ou Doctrine.

<aside class="note-2026">

**Note 2026.** Un argument de plus contre cette fonction, que je ne mentionne pas : recevoir des noms de tables en paramètre ouvre la porte à l'injection SQL, car les noms de tables ne se paramètrent pas. Raison de plus pour conclure, comme ce paragraphe, qu'il vaut mieux s'appuyer sur une bibliothèque éprouvée.

</aside>

Au final, sans ORM, le développeur se retrouve à écrire régulièrement du code similaire pour traiter des cas d'utilisation très courants. La taille de la base de code s'en trouve augmentée d'autant (1.2.1.2.4 Taille de la base de code).

Un autre avantage de l'ORM est qu'il permet d'ajouter une couche d'abstraction au-dessus du SGBD employé (DBAL : DataBase Abstraction Layer). Ainsi, une application utilisant un ORM laissera la possibilité de changer de SGBD sans avoir de requêtes à réécrire. Passer de MySQL à PostgreSQL aurait un coût très faible, ce qui est un avantage pour l'entreprise et son projet. L'utilisation d'un ORM à un stade précoce du projet pourra permettre de décider de l'infrastructure tardivement, lorsque la visibilité sur le projet aura augmenté naturellement avec le temps, et de conserver de la flexibilité sur ce point.

CodeIgniter n'est pas pourvu d'un ORM mais d'une bibliothèque d'accès à la base de données qui permet d'écrire des requêtes plus simplement, dans une syntaxe objet.

```php
$data = $this->db
             ->select('title, content, date')
             ->from('mytable')
             ->get()->result();
// équivalent SQL
SELECT title, content, date FROM mytable
```

*Illustration 7 : Comparaison syntaxe SQL vs ActiveRecord*

Comme nous pouvons le voir, le gain de cette syntaxe est minime. Elle fera office de DBAL pour les SGBD les plus courants (SQLite, MySQL, PostgreSQL), mais les appels au SGBD devront tout de même être écrits. Les jointures entre les différentes tables seront à spécifier dans les requêtes. Face à un domaine complexe dans lequel un «chargement paresseux» («lazy loading» : charger le nécessaire à la demande) devient quasiment indispensable afin de minimiser les jointures effectuées et la taille des objets chargés en mémoire, la bibliothèque offerte par CodeIgniter n'offre aucun des avantages des ORM que nous venons d'exposer.

Il est bien sûr possible d'intégrer un ORM à CodeIgniter, mais une intégration tardive dans le projet est impossible sans énormément de réécriture au niveau des contrôleurs. C'est là tout l'intérêt des ORM fournis nativement dans un framework : par leur intégration forte jusque dans la documentation, les développeurs ne peuvent ignorer l'outil et ne pas l'utiliser sans une raison technique mûrement réfléchie.

##### 2.1.2.5 Faible support IDE

On entend par «support IDE» la mise à disposition a minima d'aide à l'écriture de code telle

- l'auto-complétion des méthodes des objets instanciés
- l'importation automatique des namespaces de ces objets (use statement)
- la confirmation de leur classe au survol des variables
- la navigation dans la base de code et non simplement dans le fichier courant

Un support avancé pourra apporter des fonctionnalités supplémentaires telles des aides à l'écriture de routes, des gabarits de différentes classes spécifiques au framework, la reconnaissance des différents chemins de l'application (depuis le contrôleur par exemple : navigation directe vers les vues, les modèles, les services…).

L'avantage évident apporté par un support total du framework par l'IDE est un gain de productivité :

- navigation plus rapide dans le code
- vitesse d'écriture augmentée
- erreurs dans les noms ou les chemins moins fréquentes car immédiatement soulignées par l'IDE
- documentation interactive à la frappe du code

CodeIgniter n'est pas supporté par PHPStorm, un IDE leader et pourtant bien fourni en extensions. Tout doit être écrit à la main, les classes (des modèles par exemple) ne sont pas reconnues, la navigation dans le code hors des limites du fichier courant n'est pas possible, et aucune auto-complétion n'est disponible. Le seul moyen de gagner en productivité est de paramétrer manuellement des «snippets» («live templates» sous PhpStorm), c'est-à-dire des lignes de code écrites couramment préenregistrées et disponibles grâce à des raccourcis. Évidemment, ce paramétrage est chronophage et reste une solution dégradée par rapport à un véritable support IDE.

<aside class="note-2026">

**Note 2026.** Formulation trop large : PhpStorm navigue dans toute classe PHP. Ce qui lui échappe, ce sont les propriétés « magiques » comme `$this->customer_model`, omniprésentes dans un projet CodeIgniter. Le vrai argument est là, et il tient toujours : la magie empêche l'analyse statique.

</aside>

Au quotidien, travailler sans support IDE additionne des minutes à chercher des fichiers de classes que nous aurions pu atteindre en un clic de souris, consulter de la documentation pour retrouver des syntaxes exactes qui auraient pu être proposées à l'écran en en tapant approximativement les premières lettres, et à déboguer du code à cause d'erreurs de frappe qui auraient pu être évitées avec un support IDE total. Au final, ces minutes perdues s'accumulent pour devenir des heures et créeront de la frustration chez le développeur au fait du potentiel de son IDE alors inexploité.

#### 2.1.3 Limites non techniques

Ces limites ne s'expriment pas au niveau de la base de code mais plus au niveau humain entourant le projet : communauté et société éditrice. Ces facteurs sont étroitement liés les uns aux autres, chacun impactant les autres, pour au final constituer un risque pour l'entreprise et ses projets basés sur le framework retenu.

##### 2.1.3.1 Taille et dynamisme de la communauté

Pour évaluer ces deux paramètres, il suffit de consulter le dépôt Github du projet. CodeIgniter, Laravel, Symfony, Zend, sont tous versionnés sur Github. Le nombre de métriques pouvant indiquer un projet dynamique et une communauté étendue et active est important. Certains chiffres sont plus lisibles que d'autres. Les métriques les plus directement lisibles sont :

- Nombre d'étoiles : une étoile est ajoutée à un projet lorsqu'on l'utilise ou prévoit de l'utiliser. C'est une sorte de «favoris» des dépôts Github. Le nombre d'étoiles est donc significatif de la popularité du projet. C'est une mesure de sa notoriété et de l'intérêt que lui manifeste l'ensemble des développeurs.
- Nombre de contributeurs : un nombre élevé est significatif d'un projet populaire auquel de nombreux développeurs veulent participer. Ils sont un renfort au lead developer du projet et apportent une capacité de développement et de consolidation. Cependant, un nombre important de contributeurs n'est pas à lui seul une garantie suffisante. Il convient d'évaluer simultanément la participation de ces développeurs au projet.
- Nombre de commits : le commit est la plus petite unité de contribution à un projet. Un faible nombre de commits peut révéler : un projet de peu de complexité ou un projet de peu de dynamisme. Un microframework affichera forcément ici un chiffre plus faible qu'un framework très avancé comme Symfony. Une comparaison de ce nombre n'aura donc de sens que pour des projets de complexité équivalente. Il convient aussi de noter que ce chiffre n'offre qu'une fiabilité relative. Il est fonction de la politique de gestion de l'historique du projet, de la taille des commits poussés sur le dépôt. Ce nombre n'est donc qu'une indication.
- Ratio nombre de commits sur nombre de contributeurs : ce ratio peut donner une idée du dynamisme de la communauté en reflétant la participation de l'ensemble des contributeurs.

Github fournit bien d'autres métriques mais nous avons là les plus importantes et faciles à évaluer.

| | Nb. étoiles | Nb. contributeurs | Nb. commits | Ratio |
|---|---:|---:|---:|---:|
| CodeIgniter | 13 483 | 403 | 9 351 | 23.2 |
| Laravel | 27 732 | 377 | 5 153 | 13.7 |
| Symfony | 13 432 | 1 387 | 28 620 | 20.6 |
| Zend | 5 465 | 690 | 27 056 | 39.2 |

D'autres chiffres sont disponibles par calcul ou recensement manuel et sont donc plus difficiles à prendre en compte.

- Répartition des commits sur l'ensemble des contributeurs : il y a toujours un lead developer, Taylor Otwell pour Laravel, Fabien Potencier pour Symfony, qui concentre la majorité des commits. Si dans un projet le reste des contributeurs n'affiche qu'un nombre insignifiant de commits en comparaison du lead, on peut en déduire que le projet repose sur un seul développeur ou une seule société, ce qui dans le monde de l'open-source n'est pas bon signe. Pour mesurer la santé du projet, on pourra ici comparer le nombre de commits du lead avec la moyenne des 10 contributeurs suivants.
- Maturité du projet : elle pourra être évaluée par une comparaison du taux d'adoption du framework, son nombre de versions stables, la présence d'une roadmap pour les futures versions, la couverture de code.

Ces chiffres confirment la popularité de CodeIgniter qui affiche autant d'étoiles que Symfony.

Le nombre total de commits montre clairement que c'est un framework bien moins riche en fonctionnalités que les deux mastodontes du marché, Symfony et Zend.

L'activité entre 2015 et 2017 est sporadique (annexe 7), ce qui peut indiquer un projet de second plan pour les développeurs en charge. En comparaison, Symfony (annexe 8) ou Zend montrent un flux régulier de commits. Symfony propose même une «feuille de route» (roadmap) pour ses futures versions.

Les graphiques d'activité montrent clairement que le support de la version 3 de CodeIgniter repose quasiment entièrement sur son lead, Andrey Andreev et que les contributeurs les plus importants ont quitté le projet. On peut donc légitimement s'inquiéter de l'avenir du projet, son support et sa pérennité.

##### 2.1.3.2 Support et pérennité

Pour comprendre quel impact le facteur humain, entrepreneurial ou communautaire suivant quel type d'entité est à l'origine du projet, peut avoir sur un framework, il convient de rappeler l'historique de CodeIgniter.

La première version du framework a été écrite par la société Ellislab et a vu le jour en 2006. Une version 2 verra le jour en 2012, mais c'est à cette même époque que Phil Sturgeon quitte la société, partiellement à cause de désaccords sur le développement du framework. En juillet 2013, Ellislab annonce chercher un repreneur pour son framework qu'elle ne peut plus maintenir par manque de ressources. À cette époque, la majorité des développeurs ayant contribué au projet ont quitté la société. L'un des frameworks parmi les plus utilisés dans le monde PHP n'est donc plus maintenu. Ce n'est qu'en octobre 2014 que la reprise par le «British Columbia Institute Of Technology» est annoncée. Ce n'est finalement que le 30 mars 2015 qu'aura lieu la sortie de la version 3.

<aside class="note-2026">

**Note 2026.** CodeIgniter 2 est sorti en janvier 2011. Phil Sturgeon a quitté l'équipe de développement en septembre 2012 ; rien n'indique qu'il était salarié d'EllisLab.

</aside>

Ainsi, de 2012 à 2015, l'écart avec les frameworks concurrents s'est creusé, tant au niveau des fonctionnalités et de la modernité du framework que de la taille et du dynamisme de la communauté. Face à un avenir incertain du framework, puis à l'attente d'une version 3 tardant à venir, beaucoup de développeurs sont passés sur d'autres frameworks.

Les chiffres et tendances qui se dégagent de notre évaluation de la taille et du dynamisme de la communauté confirment la légitimité des doutes que l'on peut avoir au sujet de la pérennité du projet et du support offert dans les années à venir.

##### 2.1.3.3 Nombre d'extensions disponibles

Ce dernier point est tout autant une limitation technique mais il découle avant tout de facteurs humains. Un framework mature va permettre à un développeur ou une équipe de profiter de nombreuses fonctionnalités mises à disposition par les bibliothèques fournies par son package de base et de celles de bibliothèques compatibles, souvent désignées «extensions».

Comme exposé précédemment, ces extensions raccourcissent les temps de développement en offrant des fonctionnalités toutes prêtes et en facilitant l'intégration de certaines technologies (ElasticSearch pour la recherche par exemple). Pour un projet, un framework trop pauvre en fonctionnalités ou peu «extensible» (capable d'accueillir des extensions), va demander soit de développer des extensions «maison», et d'en supporter le coût, soit d'utiliser des extensions agnostiques en termes de framework mais dont la facilité d'intégration sera variable. Ce dernier point ralentira de nouveau le développement et engendrera aussi des coûts.

Les extensions ou «bundles» pour reprendre un terme propre à Symfony existent dans l'écosystème CodeIgniter mais manquent de qualité et de continuité. Nous pourrons trouver des extensions sur Github mais beaucoup sont non testées, abandonnées, ou le fruit d'un développeur isolé et non d'une communauté, ce qui laisse présager un risque de contracter toujours plus de dette à les utiliser.

Nous pourrons noter l'existence d'un système de gestion de contenu (CMS) basé sur ce framework (FuelCMS) et une distribution augmentée du framework (CI-Bonfire) offrant des fonctionnalités de base (authentification, gestion des droits basée sur les rôles (RBAC)) qui malgré six années d'existence n'a toujours pas atteint une version 1.0, stable. En comparaison, le site knpbundles recense plus de 3000 extensions pour Symfony, couvrant les besoins les plus courants et facilitant l'intégration des technologies les plus populaires à ce jour.

#### 2.1.4 Conclusion sur CodeIgniter

CodeIgniter reste encore à ce jour un framework populaire et bien qu'à ce stade de notre exposé il soit clair qu'il est désormais largement dépassé par la concurrence, il est encore choisi par des start-ups pour ses avantages. Il peut encore aujourd'hui permettre à un projet de voir le jour et se développer avec des ressources limitées et les talents disponibles à ce stade, un développeur CodeIgniter étant plus facile à trouver ou à monter en compétences, et moins coûteux qu'un développeur Symfony ou Zend.

Malgré sa simplicité et ses limites techniques, l'extrême légèreté de CodeIgniter pourrait même permettre à un développeur avancé de dépasser ses limites en y intégrant des bibliothèques tierces comme un ORM, en segmentant le code pour suivre les lignes directrices du SIG, voire d'implémenter une architecture avancée, mais à ce moment-là, il n'est plus un framework à proprement parler puisqu'il ne cadre pas le travail des développeurs. Et s'il faut l'étendre jusqu'à ce point pour qu'il puisse répondre aux besoins du projet, autant travailler avec un autre framework plus moderne répondant «de base» à ces besoins.

Comme son nom et son logo l'indiquent, CodeIgniter permet de démarrer rapidement un projet, établir une preuve de concept ou un produit minimum viable (MVP), mais laisse ensuite les développeurs libres dans leurs choix. Ce dernier point peut être un avantage avec des développeurs avancés comme un inconvénient avec des développeurs débutants.

L'analyse de ses limites nous permet de rassembler un certain nombre de critères de choix pour élire un remplaçant en vue d'une réécriture de l'application existante. Ces critères s'appuient sur des besoins ressentis ou constatés à l'heure de l'écriture de cette étude et sur la base de l'expérience accumulée avec CodeIgniter. Si ce dernier répondait aux besoins de l'entreprise à l'époque de son adoption, toutes les analyses et démonstrations précédentes montrent que ce n'est plus le cas aujourd'hui.

### 2.2 Symfony comme remplaçant

Symfony répond totalement aux critères de maintenabilité évoqués précédemment et a d'ores et déjà été adopté pour d'autres projets dans l'entreprise. Nous allons donc étudier les avantages de ce framework sur CodeIgniter, bien que la concurrence ne manque pas. Laravel et Zend auraient pu faire l'objet d'une étude comparative si le choix était encore à déterminer. À ce stade, la valeur ajoutée d'une telle étude est insuffisante pour être menée. De plus, il serait très improbable qu'il en ressorte qu'une modernisation ou un nouveau développement PHP doive se faire sur un framework autre que l'un des deux maîtrisés à différents degrés par tous les développeurs de l'équipe.

#### 2.2.1 Raisons techniques

Par rapport à CodeIgniter, Symfony apporte son lot de nouveautés et comble la totalité des manques de ce dernier. Les raisons techniques au choix de Symfony auraient tout aussi bien pu rejoindre le chapitre sur les limites de CodeIgniter. Aussi, nous continuerons dans cette partie à faire référence à CodeIgniter afin de mettre en lumière l'apport de Symfony au développement et en quoi ce framework permettra de mieux respecter les lignes directrices du SIG pour produire un code maintenable.

##### 2.2.1.1 CLI et échafaudage automatique

Une CLI, pour «Command Line Interface» est un outil accessible depuis le terminal du serveur hébergeant le projet, souvent la machine physique du développeur ou une machine virtuelle contenue dans cette dernière. L'interface textuelle répondra à différentes commandes permettant de réaliser des actions courantes telles :

- débogage
- créations de squelettes de classes
- ajout d'entités dans le modèle objets
- migrations du modèle logique de données
- peuplement des bases de données avec données de tests

Ce type d'outils est disponible sur les frameworks les plus populaires à ce jour : Symfony (console), Laravel (artisan), Yii (yiic) et offre plusieurs avantages. Il optimise grandement le flux de travail, notamment au niveau des tests et du débogage : coder, tester, et déboguer se font sans quitter l'IDE.

Les CLI les plus avancées offrent des fonctions d'échafaudage de CRUD, c'est-à-dire la génération automatique du code nécessaire à la réalisation de quatre actions fondamentales : création (create), lecture (read), modification (update), suppression (delete). Cette génération se fait à partir du modèle objet déclaré dans l'ORM. Évidemment ce code n'est pas parfait et doit être repris pour fonctionner totalement mais cela permet tout de même un gain de temps considérable en plus de standardiser le nom des méthodes du CRUD

> ⚠️ Plusieurs développeurs intervenant sur le même projet sans CLI pourront, sans encadrement ou directives claires, nommer leurs fonctions de la façon qui leur convient, personnellement. Ainsi, dans un même projet, d'une classe à l'autre les méthodes n'auront pas le même nom. L'un aura choisi d'appeler les méthodes d'édition d'une entité update(), l'autre edit(), un autre edit_entity(). Au quotidien c'est une perte de temps considérable de parcourir les classes, surtout quand celles-ci sont d'une taille conséquente par manque de segmentation, à la recherche d'une méthode courante et communément retrouvée dans tous les contrôleurs mais sous des noms différents.

et orienter vers une juste séparation des composants.

> ⚠️ Comme détaillé en partie 1, la «gravité du code» est un risque réel et nuit à la maintenabilité de la base de code. Avec un framework comme CodeIgniter, un développeur inexpérimenté ne verra pas forcément l'intérêt d'une juste segmentation de son code. L'utilisation de la console de Symfony apporte ici un avantage immédiat puisqu'elle opère elle-même la segmentation. Un CRUD généré automatiquement se basant sur une et une seule entité définie dans l'ORM, c'est l'assurance que chaque contrôleur aura pour responsabilité une et une seule entité.

La vitesse de développement d'un CRUD basé sur une même entité est décuplée : alors que près d'une journée de travail sera nécessaire avec CodeIgniter afin d'écrire les requêtes dans les modèles, les méthodes de contrôleurs et construire les vues, il faudra moins d'une heure avec Symfony, en grande partie grâce à l'échafaudage via la console.

Comme nous le verrons plus tard, ce type de code basé sur le CRUD est largement perfectible pour qui veut pousser le développement de l'architecture au niveau supérieur. Toutefois, pour la majorité des besoins d'une start-up, ce type de développement en mode RAD est suffisant. Une CLI apporte une rapidité de développement pour des fonctionnalités d'administration dans un backoffice qui permettra à l'entreprise de rester réactive sur son marché et de répondre à ses besoins dans les meilleurs délais.

##### 2.2.1.2 L'ORM Doctrine

Symfony est étroitement lié à l'ORM Doctrine, à tel point que Sensio Labs a apporté son soutien au projet dès 2008 en embauchant un développeur, Jonathan Wage, pour travailler à plein temps sur le projet Doctrine. Doctrine est depuis l'ORM «livré» avec la distribution de base de Symfony.

Doctrine répond bien sûr totalement à la définition de l'ORM que nous avons donnée dans la partie 2.1.2.4. Il permet de définir des entités, c'est-à-dire des objets métiers, qui seront ensuite hydratés par la persistance. Une entité est donc ici un véritable modèle, un plan de construction de l'objet métier défini et contiendra dans ses annotations, entre autres car les possibilités sont vastes :

- Les types des différents attributs non-relationnels (entier, chaîne de caractères, tableau ou collection…) qui ont chacun une correspondance avec un type de colonne en base de données
- Les relations entre les différents objets, leurs types (OneToOne, OneToMany…) ainsi que leurs contraintes (effacements en cascade).
- Les validations des différents attributs de l'objet.

###### 2.2.1.2.1 Avantages

Tout ce qui va définir l'objet sera donc décrit dans cette classe uniquement. C'est un point de passage obligatoire pour travailler avec l'objet et l'assurance de la cohérence de celui-ci avec le modèle défini.

Avec CodeIgniter on ne valide pas des objets mais des soumissions de formulaires, autant de fois qu'il y a de formulaires (ligne 1.2.1.2.4 : Taille de la base de code) et les validations seront faites au niveau de la base de données, par le MLD. La base de données sera appelée pour persister un objet non-conforme et renverra une erreur. Une validation au niveau du modèle reste possible mais elle n'est ni prônée dans la documentation, ni dotée d'outils natifs du framework y aidant. La façon la plus évidente de valider les objets candidats à la persistance au niveau du modèle serait … d'utiliser Doctrine !

Avec Doctrine, un objet non-conforme ne pourra tout simplement pas être construit, encore moins persisté puisque l'ORM est en charge de la persistance. Les validations sont écrites une seule fois et incontournables. Le MLD est décrit dans le modèle objet mais le développeur n'a plus à se soucier du MLD.

<aside class="note-2026">

**Note 2026.** Raccourci : les contraintes se déclarent bien sur l'entité, mais c'est le composant Validator de Symfony qui les vérifie, et seulement quand on l'appelle, le plus souvent par un formulaire. Doctrine, lui, enregistre l'objet sans le valider. Pour qu'un objet non conforme ne puisse vraiment pas être construit, je supprime aujourd'hui les setters et je place les règles dans le constructeur, ce que Doctrine permet très bien.

</aside>

L'ORM place dans un nouveau paradigme de programmation : «Code first, persist later», notamment promu dans la conception pilotée par le domaine, «Domain Driven Design» (ou DDD). Le développeur raisonne alors uniquement en objets et non plus en tableaux dont les colonnes correspondent à des tables en base de données. L'implémentation d'un nouvel objet métier dans une application se fera dans ce flux de travail typique avec Doctrine et la console :

<aside class="note-2026">

**Note 2026.** « Code First » est un terme venu d'Entity Framework, l'ORM de .NET. Le DDD, lui, prône l'ignorance de la persistance plutôt que l'usage d'un ORM.

</aside>

1. Console : définir les attributs non relationnels de l'entité et la générer
2. IDE : ajouter les éventuels attributs relationnels et définir ces relations dans les annotations
3. Console : tester la mise à jour du MLD par une simple commande : `bin/console doctrine:schema:update --dump-sql`
4. Console : générer un fichier de migration et mettre à jour le MLD, toujours par des lignes de commande.

On peut ensuite ajouter les validations des attributs de l'objet, les événements de son cycle de vie (lifecycle callbacks), le MLD est en totale adéquation avec le modèle objets défini dans l'ORM et le développeur n'a pas eu à écrire une seule ligne de SQL.

Doctrine apporte donc une grande cohérence du code en assurant la conformité des objets métiers à des modèles établis, une clarté de lecture du modèle objets, ainsi qu'un gain de temps dans l'implémentation de nouveaux objets ou de nouvelles relations.

Enfin, en partie 2.1.2.4, nous avons évoqué la difficulté de gérer des requêtes avec de nombreuses jointures dans un domaine complexe aux relations multiples et profondes. Un objet peut avoir pour propriété un autre objet, lui-même lié à d'autres objets. Plutôt que de systématiquement tout charger pour se simplifier la vie, Doctrine est pourvu d'un chargement paresseux : un attribut objet d'un premier objet ne sera hydraté qu'à la condition qu'il soit appelé. En reprenant notre exemple d'un client et de ses adresses, un dump de l'objet $client n'affichera pas les adresses mais seulement leurs classes et leurs clés primaires. C'est ce que Doctrine désigne sous le nom de «proxy», un squelette d'objet qui reste à hydrater. En revanche, si avant le dump nous ajoutons un $client→getAdresses(), à ce moment-là les adresses seront totalement hydratées. Cela permet de réduire la consommation de ressources et pallier aux limites communes des ORM que nous allons détailler dans la partie suivante.

<aside class="note-2026">

**Note 2026.** Le principe est juste, le détail non : pour une collection, Doctrine utilise une `PersistentCollection` non initialisée ; les proxys servent aux associations vers une seule entité. Et c'est le parcours de la collection, pas l'appel au getter, qui déclenche le chargement. Angle mort au passage : le problème des requêtes N+1.

</aside>

###### 2.2.1.2.2 Limites

L'utilisation d'un ORM a toutefois un coût.

C'est une technologie supplémentaire à maîtriser pour les développeurs habitués à gérer la persistance par des requêtes SQL. On pourrait objecter que l'ORM dispense d'écrire du SQL après notre exemple de flux de travail précédent, mais c'est faux. Dans son article «ORM Hate[MF-ORMH]», Martin Fowler estime que l'ORM permettra de gérer entre 80 et 90% des problèmes de mapping mais que pour le reste il faudra revenir aux requêtes SQL. Non seulement l'ORM ne dispense donc pas de maitriser le SQL, mais il ne dispense pas non plus de connaître le fonctionnement d'un SGBD relationnel pour bien maîtriser ses effets sur ce dernier. En ce sens, les ORM sont souvent qualifiés de «leaky abstraction», c'est-à-dire des abstractions imparfaites dont fuitent des détails d'implémentation.

En termes de performances, un ORM est coûteux. Premièrement pour pouvoir s'adresser au plus grand nombre de SGBD il devra faire des compromis sur les requêtes réellement exécutées, laissant de la place pour des optimisations spécifiques à chacun. De plus, les ORM utilisent le principe de la réflexion afin d'hydrater les objets définis avec les données persistées, un procédé toujours coûteux.

Toutefois, sur un site en production, des optimisations sur les indexes des tables ainsi que la mise en place de caches pourront limiter ce coût. Enfin, lorsque la perte de performance deviendra réellement problématique, il sera toujours temps d'identifier les goulets d'étranglement de l'application et se passer de l'ORM sur les requêtes les plus coûteuses.

###### 2.2.1.2.3 Conclusion sur Doctrine

Le recours à un ORM est comme tout choix technologique affaire de compromis. Est-ce que les avantages dépassent les inconvénients ? À ce jour, nous avons tous suffisamment de connaissances du SGBD utilisé et les problèmes de performances en production sont encore marginaux. Les apports de Doctrine à la capacité de production de l'équipe, à la clarté et la maintenabilité du code sont quant à eux conséquents. Doctrine facilite le respect des lignes directrices :

- 1.2.1.1.3 Unicité des unités de code
- 1.2.1.2.1 Séparation en modules
- 1.2.1.2.4 Taille de la base de code
- 1.2.1.3.2 Clarté du code

Il constitue donc un apport majeur au «stack» de l'équipe.

##### 2.2.1.3 Segmentation du code

Symfony est un framework modulaire pour qui veut l'utiliser comme tel. Rien n'empêche de l'utiliser de façon basique comme nous utiliserions CodeIgniter, mais pour les développeurs soucieux de maintenabilité, donc de respecter au mieux les lignes directrices du SIG, le framework offre tout le nécessaire pour produire un code DRY et découplé.

###### 2.2.1.3.1 Structure des dossiers et Bundles

Les bundles sont à Symfony ce que les modules sont à d'autres frameworks. Ils permettent exactement le découpage HMVC détaillé en partie 2.1.2.2 (Architecture MVC minimaliste) et en apportent tous les bénéfices. Ils vont donc contenir chacun une structure MVC. Cette segmentation facilite le respect des lignes directrices :

<aside class="note-2026">

**Note 2026.** C'était une pratique courante, mais les bonnes pratiques officielles de Symfony la déconseillaient déjà depuis 2014 : un seul bundle pour l'application. Symfony 4 a abandonné les bundles pour le code applicatif ; on découpe désormais par namespaces dans `src/`.

</aside>

- 1.2.1.2.1 Séparation en modules
- 1.2.1.2.3 Équilibre des composants

Les bundles vont aussi contenir des fichiers de configuration au format YAML (ou PHP ou XML suivant les préférences des développeurs) pour gérer par exemple les injections de dépendances que nous détaillerons ensuite. Les configurations qui concernent uniquement le bundle sont dans son dossier, les configurations plus générales qui concernent plusieurs voire tous les bundles sont dans un dossier app/Resources. Ainsi la simple consultation de ces fichiers de configuration permet d'avoir une vision des composants utilisés par les différentes parties de l'application.

**Structure de dossiers Symfony 3**

```text
.
├── app
│   ├── AppCache.php
│   ├── AppKernel.php
│   ├── autoload.php
├── config                                        Configurations générales
│   ├── config.yml
│   ├── parameters.yml
│   ├── routing.yml
│   ├── security.yml
│   └── services.yml
└── Resources
    └── views                                     Vues
        ├── crm
        ├── user
        └── index.html.twig
├── bin
│   ├── console
│   └── symfony_requirements
├── bower.json
├── composer.json
├── README.md
├── src                                           Dossier contenant les bundles
│   ├── AppBundle
│   ├── CRMBundle
└── UserBundle
    ├── Controller
    │   ├── RoleController.php
    │   └── UserController.php
    ├── Entity
    │   ├── Role.php
    │   └── User.php
    ├── Form
    │   ├── RoleType.php
    │   └── UserType.php
    ├── Repository
    │   ├── RoleRepository.php
    │   └── UserRepository.php
    ├── Resources
    │   └── config                                Configurations spécifiques au bundle
    │       └── services.yml
    └── UserBundle.php
├── tests
│   ├── AppBundle
│   ├── CRMBundle
│   └── UserBundle
├── var
│   ├── cache
│   └── logs
├── vendor
│   ├── autoload.php
│   └── …
└── web                                           Dossier public, le seul accessible depuis un
    ├── app_dev.php                               navigateur
    ├── app.php
    └── assets
```

Nb : dans cette structure les vues ne se trouvent pas dans les dossiers des bundles correspondants mais dans app/Resources/views. C'est un choix possible si la portabilité du bundle n'est pas souhaitée. Il offre l'avantage de rassembler dans ce dossier toutes les vues rangées dans des sous-dossiers correspondant aux routes déclarées par les contrôleurs. Cette stratégie facilite le travail des intégrateurs en charge de la partie graphique et mise en page HTML/CSS qui peuvent alors retrouver rapidement la vue correspondant à une URL sans avoir à connaître le fonctionnement du framework et à consulter le code des contrôleurs. Le travail peut se faire aussi simplement que sur un site statique.

Symfony apporte donc des solutions pour un code bien organisé mais laisse en plus quelques flexibilités utiles dans des projets mobilisant des profils autres que développeurs. Une base de code structurée de la sorte apporte de la clarté et un gain de temps lorsqu'il s'agit d'y apporter des modifications.

###### 2.2.1.3.2 Injections de dépendances et Services

Les services de Symfony sont des classes rassemblant des fonctions «globales», communes au sein de l'application. Ils aident à garder le code DRY et les contrôleurs légers.

Typiquement, joindre une photo à un profil utilisateur demande de gérer le téléversement du fichier et la persistance de l'objet une fois l'attribut correspondant à la photo surchargé. Les bonnes pratiques Symfony veulent que ces logiques soient déportées dans un ou des services plutôt que de polluer les méthodes des contrôleurs dont ce n'est pas le rôle comme nous l'avons expliqué en partie 2.1.2.1 (Permissivité).

Avec CodeIgniter, ces traitements seront laissés dans les contrôleurs et dupliqués autant de fois qu'ils seront nécessaires. Nous pourrions être tentés d'écrire une classe faisant ces traitements sous forme de bibliothèque mais celle-ci serait alors totalement privée d'accès au reste du framework. En effet, pour accéder à la bibliothèque «upload» il faudrait récupérer le contenu de l'objet contrôleur par un appel $ci =& get_instance(); en s'assurant que la bibliothèque est bien chargée dans celui-ci. Le chargement de la bibliothèque upload se fera donc toujours côté contrôleur ou dans l'autoloader du framework, c'est-à-dire à ce moment-là qu'elle sera toujours chargée, même si nous n'en avons pas besoin partout. Le problème est identique lorsqu'il s'agit d'accéder aux modèles. Nous voyons donc ici qu'il est très difficile d'alléger les contrôleurs et de les découpler des classes pouvant raisonnablement contenir les traitements courants. Voici la raison pour laquelle les contrôleurs de CodeIgniter concentrent tant de logique et de traitements.

Les services Symfony quant à eux sont disponibles de façon unitaire dans un conteneur. Ils sont instanciés dans le contrôleur et la ou les méthodes nécessaires sont appelées. Pour persister un objet par exemple, un service aura besoin d'un accès à Doctrine. Le service «dépend» de Doctrine et cette dépendance est «injectée» dans le service via une déclaration dans un fichier services.yml placé dans le bundle ou le dossier app si c'est un service global à toute l'application. Ces déclarations sont les arguments du constructeur du service. Ainsi, chaque service se voit pourvu des seules dépendances qui lui sont nécessaires et le contrôleur dégagé de la responsabilité de mettre ces dépendances à disposition. Le contrôleur se retrouve donc découplé de Doctrine mais aussi de tout autre composant qui serait nécessaire pour des traitements qui ne le concernent pas. Les dépendances des bundles et de leurs services se retrouvent rassemblées et clairement exposées dans un fichier YAML (si cette syntaxe a été choisie).

<aside class="note-2026">

**Note 2026.** Raccourci : c'est le conteneur qui instancie les services, le contrôleur ne fait que les récupérer. Et ce `$this->get()`, pratique standard à l'époque, fait du conteneur un *service locator* : le contrôleur reste couplé au conteneur. L'injection par le constructeur, généralisée par l'autowiring depuis Symfony 3.3, règle ce point.

</aside>

Pour résumer, le conteneur de services et le système d'injection des dépendances permettent de respecter un nombre important de lignes directrices du SIG, tant unitaires qu'architecturales :

- Lignes unitaires
  - 1.2.1.1.1 Taille des unités de code : les contrôleurs restent légers
  - 1.2.1.1.2 Simplicité des unités de code : les contrôleurs n'affichent que les services et le nom de méthodes explicites telles upload(), save(), delete(), masquant totalement le fonctionnement interne de ces traitements qui ne les concernent pas.
  - 1.2.1.1.3 Unicité des unités de code : code DRY par factorisation des traitements courants.
- Lignes architecturales
  - 1.2.1.2.1 Séparation en modules
  - 1.2.1.2.2 Couplage faible des composants : les services ne dépendent que de ce dont ils ont besoin pour fonctionner, les contrôleurs sont libérés de ce couplage.
  - 1.2.1.2.3 Équilibre des composants : les contrôleurs sont allégés et les services peuvent être redécoupés, un service pouvant dépendre d'un autre service.
  - 1.2.1.2.4 Taille de la base de code : code DRY par factorisation des traitements courants.

Ici, l'apport de Symfony à la maintenabilité du code est donc indiscutable et ne pourrait pas être imité sur un framework comme CodeIgniter.

<aside class="note-2026">

**Note 2026.** L'injection de dépendances est une pratique de conception, pas une fonctionnalité de framework. Elle était tout à fait possible avec CodeIgniter, avec ou sans conteneur (Pimple, PHP-DI…).

</aside>

###### 2.2.1.3.3 Repositories

Comme nous l'avons dit en partie 2.2.1.2.2 (Limites), l'ORM ne permettra pas de gérer toutes les interrogations de la base de données. Il faudra dans 10 à 20 % des cas s'en remettre à des requêtes.

Ces requêtes pourront réaliser des interrogations complexes ou permettre d'optimiser la performance en venant remplacer les requêtes standards de Doctrine qui seraient trop nombreuses ou trop lourdes dans un cas d'utilisation précis. Elles sont stockées dans des repositories, chaque bundle contenant un dossier dédié.

Un repository correspond à une entité et lui est lié par une annotation en tête de classe. Ils apportent un niveau de segmentation supplémentaire du code en séparant les requêtes des définitions des objets métiers se trouvant dans les entités.

Par rapport à une architecture MVC classique, les modèles disparaissent de Symfony.

**Entity + Repository + Service(s) = Model**

Cette séparation aide au respect des lignes directrices :

- 1.2.1.2.3 Équilibre des composants
- 1.2.1.3.2 Clarté du code

Nous avons encore ici une approche en rupture avec le MVC apportant toujours plus de maintenabilité, même si la contrepartie en est une plus grande complexité d'utilisation, avec des impacts au niveau des développeurs que nous exposerons dans la partie suivante, 2.2.2.4 (Impact sur les ressources humaines).

###### 2.2.1.3.4 Moteur de template

PHP est à la base un moteur de template. C'est-à-dire qu'il permet d'afficher le contenu de variables dans une page HTML et d'opérer des traitements simples comme boucler sur un tableau de valeurs. Nous pourrions donc nous demander quel est l'apport d'un moteur de template comme Twig fourni dans la distribution de base de Symfony.

```php
<?php echo $var ?>
<?php echo htmlspecialchars($var, ENT_QUOTES, 'UTF-8') ?>
```

```twig
{{ var }}
{{ var|escape }}
{{ var|e }} {# shortcut to escape a variable #}
```

<aside class="note-2026">

**Note 2026.** L'argument principal manque : Twig échappe les variables par défaut, alors que la ligne PHP ouvre la porte aux failles XSS.

</aside>

*Illustration 8 : Comparaison syntaxe PHP vs Twig*

PHP permet bien plus que de l'affichage et des traitements simples dans une vue. Avec un framework permissif comme CodeIgniter il sera possible de réaliser des traitements complexes dans les vues pour transformer les données utilisées, appeler les modèles et donc interagir avec la base de données depuis la vue… et donc participer à la fuite de logique dans les vues dont nous avons parlé précédemment, voire même dans des cas extrêmes tout faire dans la vue, à la manière d'une application procédurale. Au-delà du simple respect du patron de conception, cela amène souvent une duplication de code (non DRY) car il n'y a rien de moins réutilisable que le code dans une vue, à la différence des méthodes de classes contrôleurs ou services.

À l'inverse de PHP, Twig va limiter à l'extrême les possibilités d'une vue. Les fonctions disponibles seront essentiellement :

- affichage de variables
- formatage de ces affichages
- boucles sur tableaux de données
- conditions simples

```twig
{% for user in users %}
    * {{ user.name }}
{% else %}
    No users have been found.
{% endfor %}
```

*Illustration 9 : Condition foreach en Twig*

Si avec CodeIgniter appeler un modèle est aussi simple dans une vue que dans un contrôleur, le cloisonnement opéré par Symfony rend cette violation du MVC extrêmement difficile à réaliser, si tant est que cela soit possible. Le moteur de template guide ici le développeur dans le respect des lignes directrices suivantes :

- 1.2.1.1.3 Unicité des unités de code
- 1.2.1.2.1 Séparation en modules
- 1.2.1.2.4 Taille de la base de code
- 1.2.1.3.2 Clarté du code

Twig apporte aussi confort et productivité supplémentaires aux intégrateurs/graphistes peu familiers des langages côté serveur comme PHP par sa syntaxe simple et lisible, facile à intégrer dans le HTML.

#### 2.2.2 Raisons non techniques

Dans la partie précédente, l'historique de CodeIgniter nous a montré que le choix d'un framework ne peut se baser uniquement sur des raisons purement techniques et qu'il est important de s'intéresser à l'écosystème dans lequel évolue le framework.

Afin d'éviter les redites, nous ne reviendrons pas ici sur les questions liées à la taille de la communauté ou le dynamisme du projet étant donné que nous avons déjà établi des comparaisons avec Symfony lorsque nous avons évalué ces aspects concernant CodeIgniter.

##### 2.2.2.1 Modèle d'affaires de l'éditeur

Symfony n'est pas à proprement parler «édité par Sensio Labs», la société de Fabien Potencier à l'origine du projet. Symfony reste un framework opensource et tous ses contributeurs ne sont pas salariés de Sensio Labs, même si les développeurs les plus éminents le sont.

Sensio Labs est à l'origine une agence digitale parisienne. Fondée en 1998, elle a survécu à l'explosion de la bulle Internet au début des années 2000, notamment grâce à une approche très professionnelle et industrielle du développement et du déploiement d'applications web pour de grandes entreprises françaises. Aujourd'hui, une partie des revenus de Sensio Labs provient du consulting et de la formation vendue autour du framework dont elle pousse le développement : Symfony.

Le framework est donc adossé à une société pérenne et constitue pour cette dernière un flux de revenus probablement très important. Cela laisse présager qu'il sera maintenu et développé sur le long terme. Là où la volatilité d'une communauté de développeurs indépendants est un risque pour l'entreprise utilisant le fruit de son travail, la stabilité et la solidité financière d'une société pérenne est un avantage.

##### 2.2.2.2 Support à long terme

Ce point est transverse à la technique et au management technologique. En effet, il a un impact sur le code mais réduit aussi considérablement les risques pour les décisionnaires, tout comme le reste des points de cette sous-partie de notre exposé. C'est la raison pour laquelle nous le traitons ici.

Un framework comme tout logiciel n'est pas exempt de bogues, de failles de sécurité ou de code optimisable. Durant son cycle de vie il devra donc recevoir des correctifs afin de rester opérationnel et sécurisé. C'est ce que l'on désigne comme le «support» (par l'éditeur ou la communauté). Lorsque le support arrive à son terme, il faut alors effectuer une mise à jour vers une nouvelle version ou supporter les conséquences du maintien en production d'un logiciel obsolète.

Lorsque le développement d'un logiciel est encadré par une feuille de route (roadmap), les différentes mises à jour sont programmées à une échéance annoncée. De plus, au sein d'une même version majeure, l'une des versions pourra bénéficier d'un support à long terme ou «LTS», garantissant celui-ci sur une période étendue après la date de sortie (release date), trois ans dans le cas de Symfony. Si CodeIgniter n'a jamais eu de roadmap, Symfony en a une depuis au moins la version 2.

*Illustration 10 : Feuille de route des versions Symfony — voir la [page officielle des versions de Symfony](https://symfony.com/releases)*

Ce type de visibilité est un avantage conséquent pour l'entreprise utilisatrice du framework. Une application développée sur Symfony 2.8 bénéficie d'un support jusqu'en 2019, un délai qui permettra de planifier sereinement une mise à jour vers une version 3, la 3.4 prévue pour 2018 annonçant un support jusqu'en 2021. La dette technique pourra être ainsi gérée au mieux au sein des projets, les mises à jour du framework pouvant être alors planifiées dans les périodes de creux de production par exemple.

Un autre avantage affiché par cette roadmap est la compatibilité des deux versions entre elles. La mise à jour de la version 2.8 à la 3.0 sera possible sans réécriture ni manipulations complexes. Dans un cas idéal, la mise à jour du framework se fera via l'outil de gestion automatisée de composants «composer», les tests unitaires seront lancés, les correctifs éventuels réalisés, et la mise en production de l'application mise à jour pourra avoir lieu. Il n'y aura pas de réécriture massive à réaliser car il n'y a pas eu de «breaking changes» entre les versions 2 et 3 comme lors du passage de la version 1 à la version 2. Sensio Labs semble avoir appris de ses erreurs passées et ne mécontentera probablement pas les utilisateurs de son framework de cette façon une seconde fois.

<aside class="note-2026">

**Note 2026.** Je reprends ici le discours de l'éditeur, qu'il faut préciser : Symfony 3.0 a bien supprimé tout ce qui était déprécié. La migration était fluide à condition de corriger d'abord les dépréciations signalées en 2.8. Aujourd'hui, des outils comme [Rector](https://github.com/rectorphp/rector) facilitent la correction de ces dépréciations.

</aside>

##### 2.2.2.3 Notoriété et image de marque

Sur le marché français, Symfony a su s'imposer comme leader des solutions PHP. Sensio Labs, probablement grâce à sa notoriété et son expérience, a su construire une aura de robustesse et de professionnalisme autour de son framework. Si outre-Atlantique Zend reste incontournable pour les projets PHP des entreprises, en France et dans une moindre mesure dans les pays d'Europe, faire savoir à ses clients que l'on travaille avec des solutions basées sur Symfony renforce tout de suite l'image de marque de la société.

L'image de marque du framework est donc un avantage concurrentiel pour une société utilisatrice. À ce jour, dans l'écosystème PHP, seul Zend Framework pourrait rivaliser avec Symfony sur ce point.

##### 2.2.2.4 Impact sur les ressources humaines

Comme nous l'avons évoqué précédemment, l'utilisation d'un framework a des impacts sur la direction des ressources humaines.

Recruter un développeur compétent sur le framework en usage dans l'entreprise promet un temps d'adaptation au projet raccourci et donc un seuil de rentabilité du recrutement atteint plus rapidement.

Toutefois, tous les frameworks n'étant pas égaux en termes de complexité et de popularité tant dans les entreprises que chez les développeurs, le framework choisi aura un impact sur le recrutement :

- Un framework populaire attire les développeurs qui y voient un avantage pour leur carrière, l'expérience acquise sur le framework étant un gage d'employabilité.
- Un framework complexe va augmenter les prétentions salariales des développeurs entrants si ceux-ci sont déjà compétents sur le framework.
- Un framework considéré comme vieillissant ou obsolète, donc peu attractif, risque de n'attirer que des profils débutants ou des développeurs conscients de la faible valeur ajoutée à leur carrière d'un cumul d'expérience sur le framework mais compensant par des prétentions salariales plus élevées.

Ces points peuvent être résumés dans la matrice suivante :

| Plus le framework est… | … plus il est |
|---|---|
| populaire | attractif pour les développeurs |
| complexe | coûteux en salaires |

On peut donc attendre de l'utilisation de Symfony une attractivité pour les développeurs qui facilitera le recrutement mais qui en contrepartie augmentera les prétentions salariales de ces derniers s'ils peuvent justifier de la maîtrise du framework.

Une stratégie alternative pour l'entreprise sera de faire monter en compétences les développeurs entrants ou déjà en poste, mais cela génère aussi des coûts dont la rentabilité devra être calculée.

Au niveau des développeurs déjà en poste, l'utilisation d'un framework moderne a aussi des conséquences au quotidien. Elle apporte comme nous l'avons vu jusque-là un confort de travail, augmente la capacité de production et facilite l'écriture d'un code «propre». C'est donc la gratification de rendre un travail de qualité dans les temps impartis ainsi que la réduction des frustrations générées par l'utilisation d'un outil laborieux et/ou limité.

#### 2.2.3 Conclusion sur Symfony

Symfony est un framework «haut de gamme», poussant vers les bonnes pratiques et favorisant l'écriture d'un code maintenable pour qui s'en donnera la peine. Les exemples que nous venons de détailler montrent que l'utilisation du framework apporte beaucoup à la maintenabilité du code en aidant par ses approches parfois originales à suivre les lignes directrices du SIG.

Symfony ajoute toutefois de la complexité dans les développements et affichera un ticket d'entrée au coût bien plus élevé qu'un «petit framework» comme CodeIgniter. Au stade actuel du développement de l'entreprise, son choix s'impose au vu des compétences et des ressources disponibles. Si l'on se place dans le contexte de l'entreprise trois ans auparavant, ce dernier point devient alors largement discutable.

### 2.3 Conclusion de la partie 2

Dans cette partie nous avons mis en lumière les limites d'un framework aujourd'hui dépassé par la concurrence et très en retard techniquement et avons exposé quelques-uns des apports majeurs d'un framework moderne et leader. Le framework peut donc être générateur de dette technique suivant sa construction et sa «philosophie».

Étant donné que la dette technique accumulée par la base de code du projet Backoffice sur CodeIgniter est difficilement remboursable, et que de nouveaux développements de fonctionnalités au sein de cette base ne feraient qu'en ajouter encore, la réécriture de l'application s'est imposée comme solution de remboursement et a, à ce jour, commencé.

<aside class="note-2026">

**Note 2026.** Avec le recul, c'est la décision que je discuterais le plus. Une réécriture complète est risquée (Joel Spolsky, [« Things You Should Never Do »](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/), 2000). La migration progressive par étranglement ([*strangler fig*](https://martinfowler.com/bliki/StranglerFigApplication.html), Martin Fowler) aurait mérité d'être au cœur de ce mémoire. Et ce chapitre le reconnaît à demi-mot : l'équipe avait grandi, et c'est autant elle que le framework qui fait la différence.

</aside>

La taille et le niveau de compétences de l'équipe de développement ont aussi considérablement augmenté depuis le début du projet Backoffice sur CodeIgniter et on peut s'attendre à ce que les écueils évoqués précédemment en ce qui concerne la maintenabilité du code soient évités.

Toutefois, CodeIgniter était incontournable hier, Symfony est leader aujourd'hui … quelles garanties avons-nous que demain il ne soit pas dépassé par un framework à venir et qu'il ne faille pas à nouveau tout réécrire pour profiter des avantages de ce dernier ? C'est là une question légitime que tout décisionnaire pourra poser, la réécriture d'une application étant extrêmement coûteuse.

[^4]: Développeur polyglotte, parmi les membres les plus éminents de l'équipe en charge du développement de CodeIgniter chez Ellislab. A contribué en plus à FuelPHP, Laravel, PyroCMS, PHP-FIG.
