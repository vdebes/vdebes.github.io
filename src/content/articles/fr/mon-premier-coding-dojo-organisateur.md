---
cle: my-first-coding-dojo-as-organizer
title: "Mon premier coding dojo en tant qu'organisateur"
description: "Un premier coding dojo au travail, organisé avec un collègue et presque sans expérience : ce qui a marché, ce qui reste à améliorer."
date: 2020-02-04
type: archive
serie: Coding dojo
traduitDe: en
---

Aujourd'hui, j'ai organisé mon premier coding dojo au travail, avec l'aide d'un collègue. Nous n'avions ni l'un ni l'autre presque aucune expérience de ce genre d'événement : je n'y avais participé que deux fois (un kata d'event storming et un global day of code retreat). J'« essaie » de pratiquer le TDD autant que possible, mais je ne suis pas spécialiste non plus.

Le résultat a prouvé qu'il n'en faut pas beaucoup pour lancer le sien.

## Préparation

[The Coding Dojo Handbook](https://leanpub.com/codingdojohandbook) d'Emily Bache m'a beaucoup aidé, même si je n'en ai lu que 25 %. Pour une première, nous avons accepté de partir d'une idée approximative du dojo parfait et de l'améliorer au fil des itérations.

Pour gagner du temps, j'avais préparé un dépôt avec un projet configuré et l'outillage minimal pour commencer à coder : un bootstrap, une classe métier, une classe de test, un premier test au vert, quelques fixtures et, bien sûr, un framework de test. Les participants n'avaient qu'à faire `git clone` et `composer install` pour démarrer… dans un monde idéal où l'on ne laisse jamais le moindre détail de côté.

### À améliorer

De fait, nous avons perdu du temps à donner à chacun les droits de commit sur le dépôt du kata. J'aurais dû prévenir les participants de ce dont ils avaient besoin (un IDE, une connexion wifi, un compte GitHub), récupérer leurs identifiants GitHub et les inviter sur le projet avant le dojo.

### Bilan

Les participants ont trouvé la préparation correcte et n'ont eu aucun mal à se lancer.

## Outils

Chacun est venu avec son ordinateur. Le randori était découpé en itérations de 5 minutes, avec un binôme navigateur et pilote (driver). Le pilote partageait son écran dans un appel Slack. Cela a plutôt bien fonctionné.

Nous utilisions tous le même IDE, mais chacun avec ses habitudes. Personnellement, quand je code en TDD, j'aime avoir l'écran partagé en deux : le test à gauche, la classe testée à droite. Certains collègues préfèrent l'inverse, d'autres un seul fichier sur toute la largeur de l'écran…

### À améliorer

Sur Slack, la lecture était un peu difficile. La prochaine fois, nous augmenterons un peu la taille de police pour que l'écran partagé soit plus lisible.

Quant aux habitudes de chacun, nous ferons de notre mieux pour définir une approche plus standardisée, afin d'éviter la confusion à chaque changement de pilote.

### Bilan

Nous n'avons rencontré aucune limitation bloquante côté outils.

## Choix du problème

Le [problème des chiffres romains](https://codingdojo.org/kata/RomanNumerals/) semblait rapide à comprendre et assez difficile à résoudre : une difficulté bien adaptée à un premier dojo.

## Enseignements

En résumé, les participants ont convenu avoir appris :

* à s'écouter les uns les autres, surtout quand on est pilote ;
* qu'il est parfois difficile d'exprimer clairement une idée ou une intention, surtout quand on est navigateur ;
* ce qu'est l'egoless programming, notamment quand l'un d'entre nous a fait demi-tour vers la fin pour adopter une approche complètement différente. Nous l'avons tous laissé développer son idée, et nous avons découvert qu'il était sur la bonne voie, alors que nous foncions tous dans une impasse ;
* qu'il est parfois difficile, quand on est pilote, de ne pas anticiper et de ne pas taper avant que le navigateur ait donné ses instructions ;
* des astuces d'IDE : dès les 10 premières minutes, chacun avait appris au moins une nouvelle astuce.

## Conclusion

### ROTI

Sur 5 : 3, 3, 4, 4, 5. Moyenne : 3,8. Dans l'ensemble, l'événement a été bien accueilli, par les développeurs comme par le management, ce qui est très encourageant.

### À améliorer

Comme nous voulions un randori et pensions que le problème n'était « pas si dur », nous avons visé quelque chose de très dynamique, avec très peu de temps pour la discussion. Beaucoup de participants auraient aimé avoir plus de temps pour définir une approche avant de coder. La prochaine fois, nous essaierons donc un autre format, pour laisser plus de place à la discussion.

### La prochaine fois

Je passe la main pour la prochaine itération. Mon co-organisateur fera binôme avec un autre collègue, participant cette fois-ci, pour organiser le prochain dojo. C'est une façon de partager le savoir-faire et d'aider tous ceux qui veulent faire de ce genre d'événement un vrai rituel agile.

> C'était fun ! On reviendra !
