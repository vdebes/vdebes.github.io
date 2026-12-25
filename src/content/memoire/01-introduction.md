---
title: "Résumé et introduction"
order: 1
description: "Résumé, contexte et problématique : quelle est la responsabilité du framework dans la dette technique ?"
---

> "The critical design tool for software development is a mind well educated in design principles. It is not the UML or any other technology."
> — Craig Larman[^1]

## Résumé

Une start-up digitale qui rencontre le succès entre en hyper croissance. Elle voit alors ses besoins en matière de logiciel suivre une augmentation exponentielle. Une telle entreprise doit, plus que tout autre, avec des ressources limitées, conserver un délai de mise sur le marché de ses innovations très court afin de rester compétitive.

Les solutions développées, de par les choix techniques qu'elles demandent, et de par leurs implémentations au niveau du code source, sont comme dans n'importe quel projet digital, vulnérables à la dette technique. Cette dette peut compromettre la réactivité de l'entreprise et sa capacité d'innovation.

Les applications produites nécessitent donc consolidation et modernisation cycliques afin de garder cette dette technique en dessous d'un certain seuil. Si cette dernière venait à devenir trop importante, une application pourrait devoir être réécrite entièrement.

- Quelles sont les marques d'une application maintenable, et à l'inverse, d'une dette technique forte ?
- En quoi un framework peut limiter la capacité de production des développeurs ?
- Qu'est-ce qu'un nouveau framework peut apporter de plus qu'un autre ? Le coût d'une migration est-il justifié ?
- Enfin, est-ce que le choix raisonné d'un framework garantit une résistance suffisante au futur ?

Ayant travaillé deux ans à la maintenance et à l'extension d'une application métier pour une start-up, j'ai été amené à me poser ces questions. Basée sur des technologies web et dédiée aux opérations de back-office, elle est transverse à tous les métiers de l'entreprise et renferme donc un grand nombre des « règles métiers » en cours au sein de la société. Elle a été développée à l'aide d'un framework populaire à l'époque de son choix, CodeIgniter.

Un exposé des bonnes pratiques actuelles en matière de développement d'applications maintenables, formalisées sous forme de «lignes directrices», nous montre clairement que ce framework a atteint ses limites et ne permet pas de respecter ces dernières. Non modulaire et basé sur PHP 5.2, il ne permet pas de découper l'application en domaines métiers plus petits. Implémentant une approche MVC minimaliste, il concentre trop de logique au niveau des contrôleurs. Très permissif, il permet même de disséminer cette logique dans les autres couches de l'application et n'encourage pas à suivre de bonnes pratiques.

Symfony 3, pour de nombreuses raisons, dont sa console pour le prototypage rapide, son ORM limitant l'écriture de code redondant, la segmentation du code que facilite sa structure, sa console facilitant le développement rapide d'applications (RAD), apparaît comme un candidat sérieux pour une réécriture et une migration progressive de l'application.

Toutefois, un framework n'est pas une solution ultime et ne peut garantir à lui seul un code clair et maintenable. Le respect des principes de conception et de développement évoqués au début de cet exposé peut aider à s'approcher au plus près de cet objectif mais la valeur d'une application métier réside aussi dans la transcription des règles métiers de l'entreprise. Ici, seuls des choix architecturaux sont à même de préserver cette valeur de l'obsolescence technologique. L'architecture hexagonale, en permettant une application totalement découplée du framework et des autres choix technologiques, promet de préserver le domaine métier de l'application des changements externes.

Cependant son implémentation ajoute une importante complexité qui doit être gérée avec expertise et acceptée par toute l'équipe en charge du projet. Si son adoption collégiale n'était pas envisageable, alors un code écrit à l'aide d'un framework maintenu, dans le respect des bonnes pratiques, largement testé afin de permettre sa factorisation lorsque nécessaire, pourrait offrir à l'entreprise les atouts qui lui sont nécessaires.

## Introduction

Une start-up se construit en avançant. Le produit proposé au départ est souvent un minimum viable, puis il s'étoffe au fur et à mesure des réponses apportées aux problématiques ou aux souhaits des clients. Le logiciel est un moyen de production au même titre qu'une machine-outil dans une entreprise industrielle, aux différences près que le produit est alors un service et repose sur des données. La croissance du projet logiciel est donc étroitement liée à celle de l'entreprise. Si la croissance de l'entreprise est forte, celle du projet logiciel devra suivre, avec des impératifs de coûts et de délais en conséquence. Le délai avant mise sur le marché (time to market) est un critère déterminant dans la percée puis la pérennité d'une start-up.

L'entreprise dans laquelle s'inscrit cette étude est une start-up du digital en hyper croissance. Elle propose ses services à des grands comptes, au travers de sites internet et d'applications mobiles aux couleurs de ses clients, produits et déployés par ses services développement et graphisme.

## Contexte

Afin de gérer son réseau et les services mis en place pour ses clients, l'entreprise s'est très vite dotée d'un outil sur mesure. Cet outil qui répond aux besoins métiers en back-office, sera désigné comme "le back-office" pour la suite de cet exposé. Il permet à chaque département de l'entreprise d'exercer le métier qui lui est propre au quotidien. C'est donc une application transverse qui fournit une interface conviviale pour alimenter les bases de données sur lesquelles reposent les services offerts aux clients (sites web, applications mobiles, web services spécifiques).

Modernisé en 2014 avec une réécriture complète de PHP procédural vers un framework MVC alors populaire, CodeIgniter, ce back-office est depuis maintenu et étendu pour continuer de répondre aux besoins des différents départements de la société. Architecturé à un instant « t », avec les ressources et compétences disponibles à cet instant, ce logiciel a depuis connu une croissance organique.

## Problème traité

On entend par croissance organique des ajouts de fonctionnalités au gré des besoins, sur la base de code et le modèle de données existants, sans remise en cause ni perfectionnement de ces derniers. Comme évoqué plus tôt, la pente de cette croissance reflète celle de l'entreprise dont le métier se complexifie. Du même coup, l'application se complexifie elle aussi.

Les cas d'utilisation, les événements, les scénarios déclenchés lors de ces événements, les objets métiers ainsi que les règles qui leur sont attachés, constituent le « modèle de domaine ». Ce modèle s'est considérablement étendu. Traduisant savoir et activité de l'entreprise en abstractions orientées objets, il se doit d'être simple et explicite pour rester utile et exploitable autant par les experts métiers que par les développeurs. Le framework utilisé doit aider à la transcription de ce modèle de domaine en code source.

Par son approche du développement, orienté objets ou orienté base de données, par les outils natifs qu'il met à la disposition des développeurs, par la segmentation ou au contraire l'agrégation de logique à laquelle il invite, le framework a une influence déterminante sur la qualité et la lisibilité de cette transcription ainsi que sur la dette technique induite.

À ce jour, le code basé sur CodeIgniter apparaît comme de plus en plus difficilement maintenable, la dette technique semble très forte. Le framework est un outil dont le résultat dépend beaucoup de celui qui l'utilise, mais il reste possible que cet outil ne soit pas ou plus adapté à la tâche à accomplir.

Quelle est donc la responsabilité du framework dans cette dette technique ?

## Approche proposée

Cette étude a pour ambition de fournir des éléments objectifs permettant de déterminer le futur de l'application et éveiller l'attention des décideurs sur les opportunités et les risques du choix d'un framework, au niveau technique comme au niveau stratégique et managérial, qu'une migration et une réécriture aient lieu ou non.

Après une définition de la dette technique et de ses impacts sur l'entreprise, nous ferons un tour d'horizon des bonnes pratiques de développement actuelles, formalisées par des experts sous forme de «lignes directrices». Elles nous permettront de définir ce qu'est un code maintenable limitant la dette technique et de surveiller cette dernière à l'aide de métriques tangibles.

Dans une seconde partie nous évaluerons la place du framework dans la dette technique et son impact sur la maintenabilité du code en comparant deux frameworks : CodeIgniter et Symfony, à la lumière des lignes directrices détaillées en première partie. Ce parallèle mettra en lumière les limites de ce framework et les effets aujourd'hui délétères de son utilisation sur un projet d'envergure.

Le choix du framework comportant des risques, pour chacun des frameworks présentés notre évaluation de ceux-ci se portera sur les aspects techniques mais aussi non-techniques constituant des opportunités ou des menaces pour l'entreprise.

Enfin, nous aborderons les limites inhérentes à l'utilisation de tout framework et envisagerons des solutions liées à l'architecture même de l'application et à l'approche du développement adoptée, au-delà du framework utilisé.

Les enjeux sont d'augmenter la qualité du code, tant par sa clarté que par sa proximité avec le métier servi, ainsi que la résistance de l'application à l'obsolescence technologique.

[^1]: Informaticien canadien spécialiste de l'analyse et modélisation orientée objet (OOAD), du développement itératif, développement et modélisation Agile, auteur de nombreux textes sur les méthodes SCRUM.
