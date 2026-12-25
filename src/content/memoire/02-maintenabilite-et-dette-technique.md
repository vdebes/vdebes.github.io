---
title: "1. Maintenabilité et dette technique"
order: 2
description: "Définir la dette technique, ses effets, et les lignes directrices pour un code maintenable."
---

### 1.1 Dette technique

#### 1.1.1 Définition

La dette technique est une métaphore du développement logiciel inventée par Ward Cunningham[^2]. Elle adapte le concept de la dette financière au développement logiciel. La dette fait partie de la qualité du projet.

Elle est contractée lors du développement du logiciel, à chaque fois qu'un choix d'implémentation non optimal est effectué. Ce choix peut être

- non intentionnel, par manque de compétences du développeur, par ignorance des bonnes pratiques ou des patrons de conception adaptés
- intentionnel, le plus souvent sous contraintes temporelles

<aside class="note-2026">

**Note 2026.** Cette définition large suit le quadrant de Martin Fowler, présenté plus bas. Ward Cunningham, qui a inventé la métaphore, l'entendait plus étroitement : un code fidèle à une compréhension encore partielle du métier, que l'on remanie ensuite. Pour lui, du code bâclé n'est pas de la dette ; Robert C. Martin le résumera en 2009 : « A mess is not a technical debt ». Le débat reste ouvert.

</aside>

Le capital dû est le coût de refactorisation du code vers un design « propre » qui permettra de faciliter la maintenance du produit. Les intérêts sont les coûts additionnels, qui devront être payés dans le futur si l'équipe de développement doit travailler avec une base de code non optimale ou « sale » au lieu d'une base de qualité, claire et robuste, ou « propre ».

Martin Fowler[^3] segmente la dette dans un quadrant[MF-TDQ], soulignant le fait qu'elle est inévitable car même un développement prudent pourra générer de la dette par inadvertance, les développeurs apprenant tout au long du projet. C'est pour lui une raison supplémentaire d'éviter de contracter de la dette par imprudence (reckless).

![Quadrant de la dette technique, d'après Martin Fowler](/memoire/quadrant-dette-technique.svg)

*Illustration 1 : Quadrant de la dette technique, d'après Martin Fowler — [Technical Debt Quadrant](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html)*

#### 1.1.2 Effets et risques

Une base de code « propre » facilite la maintenance, que celle-ci soit

- corrective : correction des anomalies de fonctionnement (bogues)
- évolutive : ajout de nouvelles fonctionnalités au logiciel

À l'inverse, un code sale va ralentir la maintenance évolutive et augmenter les besoins en maintenance corrective, déplaçant l'allocation des ressources vers des tâches au retour sur investissement infiniment plus faible. C'est ce que l'on appelle « servir la dette ».

Cette dette aura des effets sur de nombreux acteurs.

- clients dérangés par les bogues et ralentis dans leur exploitation du logiciel
- services marketing et commercial pour qui il sera difficile de promouvoir et vendre le produit s'il présente des problèmes de fiabilité
- équipes support fréquemment dérangées dans leur travail pour intervenir en urgence sur des bogues bloquants
- développeurs en charge du projet, car personne n'aime livrer du travail de mauvaise qualité, encore moins reprendre le mauvais travail des autres
- ressources humaines pour qui il sera difficile de recruter ou conserver en poste des développeurs prêts à travailler sur des technologies obsolètes
- décideurs, devant gérer un climat difficile avec de nombreuses demandes, plaintes, et des retards fréquents dans les développements

Lorsque d'autres projets dépendent du projet endetté, parce qu'il est une brique ou un sous-ensemble d'un système d'information plus complexe, le coût de sa dette impactera alors le coût total des projets qui en dépendent.

La dette a donc un coût financier et un coût humain. Elle est susceptible d'abaisser la productivité, ralentir les projets et diminuer le bien-être au travail des différents acteurs, abaissant par là même la performance générale.

#### 1.1.3 Évaluation

Avant toute prise de décision quant à sa gestion, il convient d'évaluer cette dette. Les décisions pourront se baser sur des critères subjectifs ou objectifs.

Parmi les signes « subjectifs » d'une dette forte au sein d'un projet, nous pourrons noter :

- une forte spécialisation au sein de l'équipe, un développeur est déclaré plus à même que les autres d'intervenir sur le projet
- des déclarations récurrentes comme « si on touche à ça, on risque de tout casser » laissant apparaître une faible confiance des développeurs dans la robustesse de l'application

Mais la dette peut aussi être évaluée de façon tangible. Les critères sont alors chiffrés soit directement, soit à l'aide d'outils d'analyse de la qualité que nous détaillerons dans la partie 1.2. Parmi les critères « objectifs » :

- le nombre d'annotations « TODO » ou « FIXME »
- l'âge des technologies employées et leur obsolescence. Lorsque les bibliothèques ne sont plus développées, voire plus maintenues, l'équipe de développement travaille alors avec des outils offrant une productivité et une fiabilité inférieures à des outils plus modernes.
- La couverture de code, c'est-à-dire le taux de code source total faisant l'objet de tests unitaires. Peu ou pas de couverture de code prive les développeurs de la capacité à détecter les bogues avant mise en production et à améliorer sereinement la base de code continuellement. Sans tests suffisants, le risque de régressions, c'est-à-dire d'introduire de nouveaux bogues, devient vite trop important pour être encouru.

Enfin, dans une organisation Agile, une dette technique atteignant un seuil critique peut se manifester par une baisse de la vélocité de l'équipe en charge du projet, c'est-à-dire la quantité de complexité de développement qu'elle peut absorber sur un temps donné (le sprint).

#### 1.1.4 Méthode envisageable pour sa gestion

Afin de conserver la dette à un niveau acceptable pour tous les acteurs, différentes approches sont possibles telles que décrites dans l'article d'InfoQ «Managing Technical Debt»[SJ&EW-MTD]. De la plus simple à la plus complexe, compatibles ou non avec les process Agile en cours dans l'entreprise.

Ces méthodes sont :

- les tampons de refactorisation : de par les prises de décisions individuelles qu'il implique et le peu de visibilité qu'il offre, elle est inenvisageable.
- les versions de nettoyage de code : des sprints totalement orientés technique et sans valeur ajoutée immédiate pour le client sont là encore difficiles à concevoir.
- le backlog technique : proposé par les méthodes Agile, il est évidemment compatible avec celles-ci.

Nous ne traiterons donc ici que du backlog technique.

##### 1.1.4.1 Le backlog technique

Proposé par les méthodes Agile, il répertorie des paquets de travail purement techniques dont la complexité peut être chiffrée et l'intérêt pour le projet évalué. Chaque développeur peut y insérer une proposition de tâche de refactorisation ou consolidation en évaluant l'intérêt du code pour le projet (faible/moyen/fort) ainsi que la probabilité qu'il soit lu ou modifié dans un avenir proche. Cette méthode offre plusieurs avantages :

- La dette technique est visible de tous, ce qui facilite les prises de décision collégiales quant à son traitement.
- Le coût des tâches est clair, elles peuvent être chiffrées et insérées facilement dans un sprint.
- Le backlog permet une séparation claire entre les tâches techniques et fonctionnelles.

La limite majeure de cette méthode est que la définition de la priorité des tâches du backlog ainsi que la décision de les traiter demeure du côté du client. Ce dernier n'étant par définition pas technicien ne pourra pas déterminer précisément l'apport technique de la réalisation de ces tâches sans une connaissance approfondie du logiciel. Il devient alors difficile de faire comprendre les bénéfices de ce travail de remboursement de la dette et sa valeur business.

#### 1.1.5 Décider de son remboursement

La dette technique n'est pas forcément une mauvaise chose qu'il faut éviter à tout prix. Tout comme la dette financière, contractée délibérément et correctement gérée, elle offre un avantage compétitif.

La qualité augmentant la charge de travail, elle rallonge les temps de développement. Il arrive que l'objectif prioritaire soit la sortie d'une nouvelle version, avec la mise à disposition de nouvelles fonctionnalités, potentiellement pour un projet dépendant. Contracter délibérément de la dette à ce moment-là augmente les chances d'atteindre l'objectif principal. Sur le plan stratégique, cela peut permettre de prendre une longueur d'avance sur la concurrence ou d'atteindre plus vite un seuil de rentabilité.

Dans d'autres cas, son remboursement ne produira que peu de valeur pour l'entreprise (business value). C'est par exemple le cas lorsqu'un code mal conçu est tout de même stable et n'a pas de raison d'être étendu ou d'interagir avec d'autres parties de l'application qui pourraient pâtir de ses faiblesses.

L'évaluation de cette «business value» dépasserait toutefois le cadre de cet exposé et les responsabilités du simple développeur. La responsabilité du développeur est de produire un code maintenable répondant aux besoins du métier servi. Vis-à-vis de la dette, sa responsabilité se limite à son évaluation la plus précise possible et à la proposition de solutions.

### 1.2 Produire un code maintenable

Le développement logiciel est un métier relativement nouveau. Pour cette raison, ses acteurs s'interrogent toujours sur la meilleure façon de produire du code de qualité. Les idées les plus prometteuses viennent du mouvement « Software Craftsmanship » qui recommande d'avoir des équipes de petite taille et des développeurs fortement motivés par l'amélioration continue tant de leurs productions que de leurs compétences, ayant une grande attention au détail et une réelle aversion pour la prise de risque (la posture « reckless » du quadrant de la dette technique). Les développeurs se réclamant de ce mouvement sont d'ailleurs signataires d'un « Manifeste pour l'Artisanat Logiciel ».

Si maintenir ce niveau d'exigences est accessible sur des projets délimités en temps et en taille, c'est en revanche plus compliqué dans le cadre de projets au long cours impliquant des équipes importantes ou dont les développeurs sont amenés à changer. Il est alors difficile de conserver une connaissance approfondie du projet au sein de l'équipe et s'assurer qu'au fil du temps, suffisamment est fait afin de conserver une qualité élevée et une dette faible.

C'est pour répondre à cette problématique que le « Software Improvement Group » (SIG) a élaboré des lignes directrices détaillées dans l'ouvrage « Building Maintainable Software »[JV&F-BMS]. Ces lignes directrices promettent la production de solutions logicielles pérennes en guidant quotidiennement les développeurs qui les suivent.

#### 1.2.1 Lignes directrices

##### 1.2.1.1 Lignes unitaires

Ces lignes concernent les «unités de code», les plus petits morceaux de code pouvant être exécutés indépendamment. En PHP et dans les langages objets, les unités sont les méthodes au sein des classes.

###### 1.2.1.1.1 Taille des unités de code

Afin d'améliorer la lisibilité et diminuer la probabilité d'effets de bord, il est conseillé de garder la longueur des méthodes inférieure à 15 lignes. Les retours à la ligne et les sauts de ligne sont comptés car ils sont significatifs de complexité. La signature et l'accolade fermante d'une méthode ne comptent pas.

Un refactoring par extraction, détaillé dans «Refactoring»[MF-REF] de Martin Fowler, permettra dans la majorité des cas de respecter cette recommandation. Lorsqu'une unité de code devient trop longue et nécessite plusieurs commentaires internes afin de révéler son intention, une partie du code sera «extraite» dans une fonction annexe, souvent une fonction privée dans une classe. La plupart des IDE offrent des fonctions facilitant cette opération.

Chaque fonction extraite ayant une intention propre, cela peut aussi révéler de nouveaux besoins en matière d'architecture. À ce moment-là, la fonction n'est plus déplacée au sein de la classe mais vers une nouvelle classe.

###### 1.2.1.1.2 Simplicité des unités de code

Il s'agit ici de limiter la complexité cyclomatique des méthodes, c'est-à-dire le nombre de chemins d'exécution possibles au sein d'une même méthode. Typiquement, une condition if ajoute un chemin d'exécution. Plus les chemins d'exécution sont nombreux, plus la méthode sera difficile à appréhender et complexe à manipuler dans un raisonnement global, et plus elle sera susceptible d'avoir des effets cachés.

Une méthode trop complexe est donc génératrice de bogues. Pour cette raison, il est conseillé de conserver le nombre de chemins d'exécution au sein d'une même méthode inférieur à quatre.

<aside class="note-2026">

**Note 2026.** Précision : le SIG ne compte pas des chemins mais des points de branchement, au plus quatre par unité, soit une complexité cyclomatique d'au plus cinq.

</aside>

D'autre part, une unité de code simple est une unité facile à tester. Chaque chemin d'exécution va réclamer un scénario de test. On aura donc pour chaque méthode un nombre de scénarios de tests égal au nombre de chemins d'exécution.

###### 1.2.1.1.3 Unicité des unités de code

Connu sous l'acronyme «DRY» (Don't Repeat Yourself), il s'agit ici d'éviter la duplication de code. Celle-ci se produit la plupart du temps sous la pression des délais, plus rarement par méconnaissance ou manque de professionnalisme.

Le développeur choisit de copier un morceau de code d'un endroit du code source pour le coller à un autre endroit. Plus tard, lorsque les spécifications changent, le code est modifié à un seul endroit, par le développeur lui-même ou un de ses confrères. Cela génère évidemment des comportements inattendus de l'application au coût plus ou moins important.

Aussi, plus la duplication de code sera importante, plus il sera difficile d'implémenter des modifications de la logique globale de façon cohérente. Or la capacité d'un logiciel à évoluer afin de toujours répondre aux besoins changeants du métier qu'il sert est un avantage concurrentiel si cette capacité est suffisante, et un risque certain dans le cas contraire.

###### 1.2.1.1.4 Taille des interfaces

De la même manière qu'en Programmation Orientée Objet (POO), au niveau de la classe une interface désigne la façon qu'a celle-ci d'interagir avec d'autres classes. Au niveau unitaire l'interface désigne la façon dont la méthode interagit avec d'autres. Au niveau de la classe, l'interface est matérialisée par un objet concret, au niveau unitaire elle reste un concept abstrait mais toutefois mesurable par la longueur de la signature d'une méthode, c'est-à-dire le nombre d'arguments de la méthode.

Les méthodes avec des signatures longues indiquent généralement la présence de groupes de variables voyageant ensemble et pouvant être factorisées dans un nouvel objet. Si le non-respect de cette ligne directrice n'a pas vraiment d'effet néfaste, les efforts pour son respect ont par contre des effets positifs sur la base de code.

Un objet factorisant des variables pourra accueillir de la logique, intégrer des comportements tels que la validation de sa construction. De plus, il est logique de raisonner en objets plutôt qu'en paquets de variables. Respecter cette ligne directrice va ensuite faciliter le respect des lignes architecturales.

La taille maximale des signatures de méthodes a donc été fixée à quatre arguments maximum.

##### 1.2.1.2 Lignes Architecturales

Ces lignes directrices concernent un niveau plus macroscopique que les lignes unitaires. Il est question ici de mesurer les éléments suivants :

| Macro | Sujet d'analyse | Définition | Implémentation concrète |
|---|---|---|---|
| + | Modules | Collection d'unités de code (méthodes) | Classes |
| ++ | Composants | Collection de classes | Bibliothèques, modules/bundles, voire framework |
| +++ | Base de code | Collection de modules et de composants | Application versionnée |

Le niveau de détail de chacune d'elles diminue par rapport à la précédente, comme illustré par le tableau ci-dessus.

###### 1.2.1.2.1 Séparation en modules

Les classes se doivent d'être des représentations des concepts du domaine. La responsabilité d'une classe doit pouvoir être exprimée en quelques phrases simples. S'il en va autrement, deux explications sont possibles :

- la classe représente un concept trop général ou abstrait
- la classe représente plus d'un concept

Une classe dont la taille serait trop importante représente plusieurs risques. Il est très probable qu'elle détienne trop de responsabilités.

Premièrement, elle va concentrer une importante part de la logique métier de l'application et ainsi subir un grand nombre de changements dès que de nouvelles fonctionnalités seront demandées. Non seulement ces changements seront difficiles à suivre mais ils risquent en plus de perturber le flux de travail d'une équipe sur le projet versionné. Quand deux développeurs modifient le même fichier, cela génère des conflits, potentiellement au niveau de la logique de code, mais surtout au niveau du versionnage. Ces conflits peuvent se résoudre par la concertation et la réalisation précautionneuse des fusions de versions, mais cela rallonge le délai avant mise en production (coût financier) et génère du stress (coût humain) qui auraient pu être évités par une juste séparation en modules.

Deuxièmement, une telle classe a toutes les chances d'attirer toutes les modifications difficiles à placer sans analyse préalable. Ce phénomène a été comparé au phénomène naturel de la gravité des corps célestes dans une suite d'articles, «Notes on Software Design[CP-NSD]». D'autres sources font référence aux «God objects», des «objets Dieu» aux responsabilités multiples qui finissent par être impossibles à connaître totalement et à délimiter clairement. C'est ici l'amorce d'un cercle vicieux qu'il faut à tout prix éviter.

Enfin, plus une classe concentre de logique et plus elle a des chances d'être utilisée par de nombreuses autres classes, ce qui introduit un couplage fort entre les différents composants de l'application, empêchant ainsi le respect de la ligne directrice suivante.

Les métriques permettant de borner une séparation suffisante ne sont pas clairement établies et pourront varier d'un projet à un autre. On peut toutefois s'interroger sur ce point dès lors qu'une classe dépasse 100 lignes de code ou dispose de plus de fonctions privées que publiques, signe d'une complexité qui aurait sa place autre part dans la base de code.

Le respect du premier des principes SOLID[RM-ASD] décrits par Robert C. Martin, le S pour «Single Responsibility Principle» (SRP) permettra aussi de guider le développement et éviter cet écueil. Bien que la connaissance de ces principes soit indispensable à la réflexion architecturale, les exposer en détail dépasserait le cadre de cet exposé. Ici, le nom suffit à sa description : une classe doit avoir une seule responsabilité.

<aside class="note-2026">

**Note 2026.** « Une seule responsabilité » est le nom du principe, pas sa définition. Robert C. Martin précise qu'une responsabilité est une raison de changer, puis, dans *Clean Architecture* (2017), un acteur dont viennent les demandes de changement. C'est d'ailleurs ce que décrivent les paragraphes précédents : une classe qui change à chaque nouvelle fonctionnalité et provoque des conflits entre développeurs.

</aside>

###### 1.2.1.2.2 Couplage faible des composants

Cette ligne directrice fait directement écho à la précédente. Une juste séparation en modules permet de conserver un couplage faible entre les composants de l'application. Une analyse approfondie de l'architecture peut mettre en lumière certaines faiblesses du design. Un outil simple est la carte des dépendances telle que présentée ci-après :

![Carte des dépendances](/memoire/carte-des-dependances.svg)

*Illustration 2 : Carte des dépendances*

Le composant A est fortement couplé, le composant B faiblement couplé. Une modification du composant A risque donc d'avoir des répercussions sur tous les autres composants du système. On comprend donc aisément l'importance d'un couplage faible : cela diminue grandement le risque de régressions lors de l'introduction de modifications en un point du système.

Ici une solution serait de redécouper le composant A en sous-composants faiblement couplés.

![Rapport complexité / fonctionnalités](/memoire/complexite-fonctionnalites.svg)

*Illustration 3 : Rapport complexité / fonctionnalités*

L'enjeu ici est de limiter la complexité des changements qui seront demandés au cours du cycle de vie de l'application. Plus le couplage est fort, plus les changements sont complexes et les probabilités de générer des effets de bord et des régressions élevées.

Comme précédemment, il est difficile de décider pour ce point de métriques précises. Toutefois des outils de mesure automatisés comme PHPMetrics pour les projets PHP permettent de créer facilement une carte des dépendances.

###### 1.2.1.2.3 Équilibre des composants

Lorsque l'application va croître en termes de fonctionnalités, le nombre et la taille des composants vont augmenter d'autant. Mal gérée, cette croissance peut faire perdre la vision d'ensemble de l'application, ses fonctions et son organisation. Des composants de taille trop importante ne pourront pas décrire de façon explicite toutes les fonctionnalités de l'application. À l'inverse, une multitude de composants trop petits sera difficile à appréhender par les développeurs.

Il convient donc de veiller à équilibrer les composants de l'application, de façon à n'avoir des composants ni trop petits ni trop grands, ni en nombre trop faible ni trop nombreux.

Encore une fois il est difficile de mesurer de façon concrète le degré de respect de cette ligne directrice. Le SIG conseille premièrement de simplement compter le nombre de lignes de code au sein de chaque composant et de limiter le nombre de composants à 9 +/-3.

Lorsque le nombre de composants est inférieur à 6, il faudra s'interroger sur la nécessité d'un redécoupage, comme nous le ferions pour des classes trop généralistes décrites précédemment. À l'inverse, lorsqu'il est supérieur à 12, c'est sur la définition même du composant qu'il faudra s'interroger et probablement procéder à une consolidation ou revoir la définition du composant, qui comme une classe violant le SRP, s'occupe peut-être de trop de choses à la fois.

###### 1.2.1.2.4 Taille de la base de code

La facilité de maintenance d'une base de code de taille raisonnable fait l'objet d'un consensus parmi les développeurs. Le SIG a d'ailleurs apporté des preuves statistiques sur ce point après l'analyse de plus de 1500 projets.

Des bases de code conservées à une taille raisonnable sont plus faciles à appréhender par les développeurs. Cela peut réduire le ticket d'entrée de nouvelles recrues sur les projets et facilite la gestion des ressources. Un développeur ou une équipe pourra être facilement assigné à une base de code particulière. Il convient toutefois de noter que cette gestion sera temporaire dans l'entreprise Agile qui préférera briser les silos de connaissance afin de garantir sa flexibilité, chacun de ses développeurs étant capable, dans l'idéal, d'intervenir sur tous les projets de l'organisation.

Différentes méthodes permettent de limiter la croissance d'une base de code, dont la plupart ont été déjà citées dans les lignes directrices précédentes.

- Garder le code DRY, la répétition augmentant évidemment inutilement le nombre de lignes de code.
- Surveiller l'apparition de code inutilisé et le supprimer le cas échéant.
- Éviter de développer par anticipation afin de se prémunir contre des problèmes qui ne sont pas encore apparus. Par exemple, ajouter une gestion complexe de cache ou un gestionnaire de file d'attente en prévision d'une forte montée en charge va inévitablement ajouter des lignes à la base de code mais aussi de la complexité sans valeur ajoutée dans la situation présente.

La taille maximale d'une base de code va dépendre de la technologie employée, certains langages étant plus verbeux que d'autres. Pour les projets PHP, il ne semble pas exister de recommandation précise. Ce sera donc aux développeurs de garder en tête cette ligne directrice et redécouper une application si sa base de code devient trop lourde.

##### 1.2.1.3 Lignes de mise en œuvre

Ces dernières recommandations sont un prérequis à l'implémentation des précédentes. En effet, la juste structuration du code proposée précédemment va exiger des changements nombreux et fréquents du code. Cela nécessite que tout ait été fait pour rendre le code clair afin de faciliter les refactorisations, et constitue un risque majeur de régressions contre lequel il faut se prémunir.

###### 1.2.1.3.1 Tests automatisés

Les nombreux changements induits par une restructuration ou une amélioration continue d'une base de code existante sont toujours susceptibles d'introduire des bogues dans l'application, aussi bien écrite et architecturée soit-elle. De ce fait, les développeurs seront peu enclins à proposer des améliorations car personne ne souhaite être «responsable» d'une régression.

La seule manière de se prémunir contre les régressions est l'utilisation de tests automatisés. Après chaque modification du code, le développeur peut lancer ces tests, détecter les régressions, et les corriger avant la mise en production. Toutefois cette stratégie a ses limites, les tests automatisés ne sont pas la réponse à tout. Parmi ces limites :

- Les tests ne garantissent pas l'absence de bogues, ils ne font qu'en révéler la présence. En fonction de la couverture de code du projet, c'est-à-dire la part du code faisant l'objet de tests, des régressions peuvent toujours apparaître dans les parties non testées de la base de code.
- Une couverture de code élevée ne garantit pas forcément que les tests sont pertinents. Toutes les lignes, tous les chemins d'exécution d'une méthode, peuvent être testés, que la rigueur des tests peut demeurer insuffisante. Des frameworks de mutation testing, produisant de légères variations du code testé, tels Humbug en PHP, pourront ici permettre de s'assurer de la rigueur des tests présents.
- La facilité de mise en place de tests dépend du respect des lignes unitaires et architecturales, et leur respect dépend de la présence de tests. Nous avons donc une dépendance cyclique nous plaçant dans un statu quo dans le cas d'une application mal écrite et non testée.

Présenter ici en détail les différents types de tests, stratégies et framework disponibles, dépasserait le cadre de notre réflexion. Toutefois, il apparaît évident que la couverture de code est à ajouter dans la balance de la dette technique. Plus la couverture sera faible, plus la dette sera forte.

Les tests sont un investissement extrêmement lourd dans un développement. D'un point de vue du métier, ils n'apportent aucune fonctionnalité. Tant que les bogues demeurent peu nombreux, d'un point de vue client, on pourrait aussi douter de leur utilité. Pourtant le retour sur investissement est incalculable.

Ils permettent aux développeurs de produire un code fiable et maintenable. Sans tests, la refactorisation, centrale dans l'amélioration continue d'une base de code, devient tellement risquée qu'elle sera naturellement évitée.

###### 1.2.1.3.2 Clarté du code

À l'inverse d'un code «sale» ou obscur, un code «propre» ou «clair» désigne un code écrit avec toutes les précautions nécessaires à une compréhension facilitée par n'importe quel développeur sans connaissance préalable du projet. C'est l'une des mesures ultimes de la maintenabilité.

Elle dépasse largement les frontières du style de code qui encadre l'indentation, le nom des variables, la longueur des lignes, la place des retours chariot. Écrire un code clair est un savoir-faire qui se développe et dont tous les tenants et les aboutissants ne pourront être exposés ici. Ce sujet est traité en détail dans des ouvrages dont l'un des plus connus reste «Clean Code[RM-CC]» de Robert C. Martin.

Un code clair se lit facilement et se comprend rapidement. Il révèle son intention (son but) et prévient les erreurs d'interprétation par tous les moyens possibles. Le respect des lignes directrices unitaires et, dans une moindre mesure, architecturales, aidera à l'écriture de ce type de code. Mais il ne pourra suffire.

Afin de s'assurer d'un niveau de clarté suffisant, certaines stratégies sont aujourd'hui quasiment incontournables :

- Le respect des normes PSR2[PSR2], concernant le style de code, aideront à définir un standard minimal et pourront éventuellement être augmentées de règles définies par l'équipe
- La revue de code, qui consiste à soumettre son code avant mise en production au reste de l'équipe. Cela se fait souvent via le système de versionnage, et a pour but non seulement de détecter d'éventuelles erreurs mais aussi de s'assurer que le code est bien compris par tous.

Bien que la clarté du code soit une notion subjective et difficilement mesurable, le non-respect d'un standard minimal comme le PSR-2 peut aussi être ajouté à la dette technique. Le reste de la clarté ne pourra être évalué que par l'humain, par la fréquence des interrogations auxquelles devra faire face le relecteur.

#### 1.2.2 Outils d'analyse

La maintenabilité d'une application entre dans le calcul de la dette technique. Si cette dernière ne se limite pas au seul cadre des dix lignes directrices du SIG, nous avons vu précédemment que leur non-respect augmenterait la dette. Toujours dans le but d'obtenir des métriques concrètes, il existe des moyens d'analyse automatisés pour les règles mesurables à l'aide de ces outils.

- PHP Mess Detector est un outil complet et multi-facettes. Il permet de définir des limites à ne pas dépasser au niveau unitaire, en limitant la taille des méthodes et leur complexité cyclomatique. Il agit aussi au niveau de l'architecture en détectant des violations du SRP ainsi que le couplage entre les classes. Enfin, au niveau de la mise en œuvre il détecte le code inutilisé, et fixe des règles quant au nommage des variables et des classes.
- SonarQube établit des mesures à plusieurs niveaux de la base de code, certaines identiques à celles de PHP-MD, d'autres plus poussées comme un calcul automatique de la dette technique en nombre de jours. Il donne une mesure précise de la taille de la base de code en nombre de lignes, signale les unités de code susceptibles de contenir des bogues, mesure la duplication… Toutes ces mesures vont permettre de déterminer la fiabilité, la sécurité, la maintenabilité, et au final la possibilité de mise en production de l'application.
- PHPCodeSniffer, en détectant les violations des normes de code telles PSR-2 permettra de s'assurer d'un style de code suffisamment clair. Il permet de plus de définir des règles supplémentaires à ce sujet afin de définir un style de code sur mesure pour un projet ou une équipe si les normes courantes paraissaient insuffisantes.
- Tout framework de tests unitaires, PHPUnit ou Atoum dans l'écosystème PHP, intègre des fonctions de mesure précise de la couverture de code.
- Enfin n'oublions pas que les environnements de développement intégrés (IDE) offrent pour la plupart une intégration de certains des outils précédents. PHPStorm de JetBrains intègre facilement des validations par PHP-MD et PHP-CS, en cours d'écriture ou à la demande.

Nous pouvons désormais établir une correspondance de ces outils avec les lignes directrices du SIG dans un tableau :

| Ligne directrice | Outils |
|---|---|
| **Lignes unitaires** | |
| Taille des unités de code | PHP Mess Detector |
| Simplicité des unités de code | |
| **Lignes architecturales** | |
| Séparation en modules | PHP Mess Detector, SonarQube |
| Taille de la base de code | SonarQube |
| **Lignes de mise en œuvre** | |
| Tests automatisés | PHPUnit, Atoum, Humbug |
| Clarté du code | PHPCodeSniffer |

<aside class="note-2026">

**Note 2026.** Outillage daté. PSR-2 a été remplacée par PSR-12 puis par PER Coding Style, Humbug par Infection. Aujourd'hui, la base est PHPStan ou Psalm, Rector et PHP-CS-Fixer, et l'intégration continue passe le plus souvent par GitHub Actions ou GitLab CI.

</aside>

Toutes les lignes ne sont pas mesurables. Toutefois, l'utilisation régulière des outils disponibles permettra de cadrer le développement en vue d'une forte maintenabilité. C'est l'un des buts des plateformes d'intégration continue telles Jenkins : les différentes contributions à la base de code devront passer une batterie de validations avant de pouvoir être mises en production. Sonar ou PHPCodeSniffer s'intègrent très bien à Jenkins.

Seul SonarQube propose une mesure précise de la dette technique en nombre de jours. Les métriques fournies par tous ces outils peuvent donc paraître insuffisantes à l'évaluation de la dette mais elles apportent tout de même des éléments concrets pour les prises de décisions quant à sa gestion de la dette décrite dans la partie 1.1.

### 1.3 Conclusion de la partie 1

Dans cette partie nous avons défini le concept de dette technique, mis en avant ses effets et proposé des méthodes pour sa gestion. Au niveau du développeur, les lignes directrices du SIG permettent de fixer un niveau d'exigences dont on peut assurer le respect par l'utilisation systématique d'outils d'analyse, utilisables dans un processus d'intégration continue. Certains de ces outils prétendent même chiffrer précisément la dette technique.

Un élément a cependant été volontairement écarté de notre exposé : c'est la part du framework dans la dette technique. En tant que technologie support du projet, la modernité du framework devra aussi être prise en compte comme nous le verrons au chapitre suivant.

[^2]: Informaticien et théoricien du développement logiciel, inventeur du concept du wiki et de la méthodologie « Extreme Programming » en collaboration avec Kent Beck et Ron Jeffries.
[^3]: Informaticien britannique, auteur et conférencier, spécialiste de l'analyse et la modélisation orientée objets, l'UML et les patrons de conception, auteur notamment des ouvrages « Refactoring » et « Patterns Of Entreprise Application Architecture », co-auteur du « Manifeste Agile ».
