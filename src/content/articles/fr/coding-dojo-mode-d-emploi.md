---
cle: coding-dojo-how-to
title: "Coding dojo, mode d'emploi"
description: "Se lancer dans les coding dojos : des conseils pour démarrer, tirés de mon expérience et teintés de mes opinions."
date: 2022-03-20
type: archive
serie: Coding dojo
traduitDe: en
---

Deux ans ont passé depuis [mon premier coding dojo en tant qu'organisateur](/articles/mon-premier-coding-dojo-organisateur/). J'en ai sans doute organisé quatre ou cinq autres depuis. Ce n'est pas énorme, mais cela a suffi à éveiller la curiosité dans mon entreprise actuelle. D'autres équipes en ont entendu parler et prennent le train en marche. Certaines posent des questions ; d'autres non, et se lancent à leur façon. Pour les premières, voici quelques conseils sur __comment démarrer__, tirés de mon expérience et teintés de mes opinions (vous ne serez peut-être pas toujours d'accord).

## Apprendre soi-même les bases

On pourrait se dire __« allez, essayons ce truc de dojo et on verra bien »__, mais on risque de ne pas convaincre son public si les gens ne sont pas aussi curieux et enthousiastes que soi. C'est précisément pour cela, parce que je veux un impact immédiat et fort, que je préfère me préparer et éclairer le chemin.

### Avoir un peu d'expérience du TDD

Il n'en faut probablement pas beaucoup quand le public ne connaît pas le TDD. Mon premier dojo en tant qu'organisateur a eu lieu quelques mois après un global day of code retreat. Je me souviens que j'étais encore assez novice en TDD à l'époque. J'ai ensuite essayé quelques katas simples chez moi, j'ai accroché, puis j'ai ressenti le besoin de partager.

### Apprendre des meilleurs

Je recommande vivement la lecture de [The Coding Dojo Handbook d'Emily Bache](https://leanpub.com/codingdojohandbook). Je pense que c'est lui qui a lancé mon parcours. Il m'a donné :

* une meilleure idée de la nature de l'exercice,
* ses différentes structures,
* les pièges à surveiller,
* de nombreux ingrédients pour en varier les saveurs,
* et même des katas pour commencer.

On trouve sur internet une liste sans fin d'articles, parfois contradictoires, sur les coding dojos et le TDD. Mais pourquoi perdre du temps à chercher et trier l'information quand on peut avoir tout le nécessaire pour démarrer dans un seul livre vendu quelques euros ? Je n'ai aucun lien avec l'autrice, mais je trouve qu'elle a fait un excellent travail, et elle mérite d'être citée et de vendre beaucoup d'exemplaires.

## Se préparer

Peut-être qu'un jour vous serez tellement rodé que vous arriverez les mains vides, choisirez un problème l'heure précédant la séance, entrerez, taperez quelques commandes et commencerez à coder ou à animer. En attendant que vous (et moi) atteigniez ce niveau de maîtrise…

Le mieux est de se préparer à fond :

* Créez un dépôt git avec tout l'outillage nécessaire installé et configuré. Un premier test est indispensable.
* Choisissez un problème et expliquez-le dans un fichier README.
* Fixez l'objectif de la séance (introduire le TDD, illustrer le refactoring ou des patterns, présenter un nouvel outil…).
* Choisissez les règles et les contraintes de la séance.
* Adaptez le problème et les règles, c'est-à-dire la difficulté globale, au public.
* L'idéal est de résoudre le problème à l'avance, une ou plusieurs fois. Vous repérerez ainsi les manques de votre préparation : si vous vous posez des questions, votre public se les posera sans doute aussi.
* Si vous voulez que les participants poussent leurs solutions sur votre dépôt, invitez-les quelques jours avant et assurez-vous qu'ils puissent pousser avant le début du dojo.

## Insister sur les bases

Quand on apprend quelque chose de nouveau, mieux vaut commencer petit et s'en tenir aux bases. Les bases sont les fondations d'une pratique (comme les gammes en musique ou le jeu de jambes en boxe), un endroit où revenir maintes fois sur le chemin de la maîtrise (c'est le passionné d'arts martiaux et ancien instructeur de krav maga qui parle).

Les bases que votre groupe doit maîtriser au plus vite :

* Les [règles du TDD](http://butunclebob.com/ArticleS.UncleBob.TheThreeRulesOfTdd) et son rythme : petits pas, red-green-refactor. Commencer toujours par un test qui échoue peut sembler contre-intuitif pour certains et difficile à intégrer.
* Un commit à chaque itération, aussi petite soit-elle. Cela garantit de pouvoir revenir en arrière sans rien perdre si l'on reste bloqué à l'itération suivante.
* La séparation des rôles [pilote-navigateur](https://martinfowler.com/articles/on-pair-programming.html#DriverAndNavigator) : aucun des deux ne doit jamais essayer de prendre le travail de l'autre. L'animateur doit y veiller, et les participants doivent suivre une discipline stricte pour que l'exercice se déroule sans accroc.

## Commencer petit

Choisissez des katas très simples pour les deux ou trois premières séances. Vous devez vous habituer à animer ce genre d'événement, et votre public doit s'habituer au TDD.

Les katas que je recommande :

* [Hello World](https://codingdojo.org/kata/Hello/) : avec des exigences bonus, comme introduction au TDD.
* [Fizz Buzz](https://codingdojo.org/kata/FizzBuzz/) : reste très simple, ce qui laisse de la place pour ajouter des contraintes comme le ping-pong pair programming.
* [Tennis](https://codingdojo.org/kata/Tennis/) : un peu plus difficile, mais pas beaucoup. C'est là que vous pouvez introduire de nouvelles contraintes, selon les derniers progrès du groupe.

Contraintes et styles, par ordre de difficulté :

* Pilote-navigateur, limité à 3 à 5 minutes. Commencez par la durée la plus longue et réduisez-la si vous voyez que le public n'est pas assez impliqué.
* Le [ping-pong](https://martinfowler.com/articles/on-pair-programming.html#PingPong) pair programming.
* Le [test-commit-revert](https://www.honeybadger.io/blog/ruby-tcr-test-commit-revert/) : prudence avec celui-ci, il est difficile et parfois frustrant pour certains. Essayez-le sur un problème que le groupe a déjà résolu et apprécié. Il les poussera à trouver des pas plus petits que la première fois.

Il existe bien d'autres contraintes, à trouver dans [__The Coding Dojo Handbook__](https://leanpub.com/codingdojohandbook) ou à imaginer soi-même. Mais attention, n'en faites pas trop trop vite. Les développeurs aussi ont un ego et des émotions ; si vous les faites trop échouer, ils y prendront moins de plaisir. N'oubliez pas que ces séances doivent être intenses mais **FUN**.

## Itérer sans dévier

Séance après séance, vous vous forgerez un idéal de la pratique, et je pense que c'est une bonne chose d'avoir une destination en tête. En attendant, si vos premières séances réussissent, vous verrez vos participants s'enthousiasmer. Au point, parfois, de multiplier les suggestions pour les séances suivantes.

* Notez-les toutes, écoutez ce que disent les gens, écrivez-le, cherchez ce qui peut vous aider à progresser. Ces retours valent de l'or, ne les gaspillez pas.
* Apprenez aussi à dire : « ce n'est pas ma vision des choses, pourquoi ne pas essayer **toi-même** de cette façon ? ». Avec cette posture, vous restez d'abord concentré sur les bases et sur la direction que vous aviez prévue, tout en embarquant quelqu'un d'autre dans la démarche. Plus on organise d'événements, mieux c'est, je pense. Alors acceptez les opinions différentes, encouragez les gens à essayer, restez bienveillant et disponible, favorisez la discussion, proposez votre aide. Je ne vois aucune compétition dans l'organisation de ces événements ; au contraire, mon but personnel est de propager le feu.

## Conclusion

### Opinions personnelles

* Un coding dojo peut illustrer beaucoup de choses, mais le TDD en est la base. Avant de chercher à innover, je recommande de s'en tenir aux bases. J'ai moi-même essayé d'innover : c'est beaucoup de travail, pour un résultat incertain. Au début, je veux créer une dynamique, et prendre du plaisir ensemble est à mon avis le meilleur moyen d'y parvenir.
* Pendant un dojo, les participants doivent être sous une certaine pression. Le temps, la complexité et les contraintes doivent viser à les mettre « dans la zone » (voire dans un état de flow). Vérifiez régulièrement leur implication et adaptez-vous vite, en augmentant ou en relâchant la pression par les contraintes.
* Si vous n'êtes pas d'accord avec tout ou partie de ceci, trouvez votre propre style et partagez-le. La diversité aidera à distinguer ce qui marche de ce qui ne marche pas.

### Bilan

Ce n'est que le début du chemin pour moi. Je compte emporter cette pratique dans ma prochaine entreprise et la partager avec le plus de monde possible. Prochaine étape : publier quelques aide-mémoire pour l'animateur, sur le déroulé du ping-pong, le test-commit-revert ou certaines de mes propres expériences. À suivre !
