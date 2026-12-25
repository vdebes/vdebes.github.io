---
title: "Conclusion"
order: 5
description: "Conclusion générale et bibliographie."
---

Au-delà de l'expérience subjective des développeurs sur un projet donné, des lignes directrices si elles sont suivies ou non, et des principes de modélisation s'ils sont respectés ou violés, aident à déterminer la qualité d'un code existant et à produire du nouveau code. Si un doute subsistait, alors des outils de métrique pourront confirmer la thèse selon laquelle un code est maintenable et de qualité.

Un framework peut peser lourdement dans la capacité de production d'un tel code. À travers l'exemple de CodeIgniter, nous avons pu voir les limites d'un tel outil et les effets délétères des implémentations qu'il encourage.

Des frameworks plus modernes invitent les développeurs à changer d'approche, à ne plus aborder l'application comme une simple surcouche à une base de données, mais plutôt comme un ensemble d'objets liés entre eux, découpés en contextes bornés découplés les uns des autres. Une telle conception incite à se poser des questions nouvelles par rapport au développement CodeIgniter, à suivre de bonnes pratiques et à respecter ces principes piliers en programmation orientée objet, comme les principes SOLID.

Toutefois, dans l'entreprise, un projet réunit des êtres humains, et aucune technologie ne peut à ce jour garantir un respect total de ces pratiques et principes. Seule l'adhésion de toute l'équipe à l'objectif de qualité et de maintenabilité le peut.

De plus, les choix valables aujourd'hui ne le seront plus forcément demain. Le projet de l'entreprise digitale en forte croissance, tout comme les technologies auxquelles il est adossé, évoluera inévitablement. Une technologie choisie judicieusement aujourd'hui pourra montrer ses limites au cours des trois prochaines années, les besoins du projet ayant évolué jusqu'à dépasser ses capacités.

Le framework fait partie de ces choix technologiques, et n'est donc pas la solution à tous les maux. Il ne peut garantir qu'une réécriture d'application aujourd'hui ne soit pas à refaire dans deux ou trois ans. À ce moment-là, si nous nous en tenons à l'utilisation du framework telle que décrite dans sa documentation, le code purement métier, les règles de celui-ci, seront diluées dans le code propre au framework. Le code métier sera alors couplé au framework, ce qui rendra une potentielle migration complexe car il faudra extraire cette connaissance de la base de code globale.

L'architecture hexagonale propose une solution pour isoler le domaine métier d'une application de toute autre couche applicative vulnérable au futur. Le framework ou l'infrastructure ne sont alors plus que des détails d'implémentation. Les objets métiers, leurs relations entre eux, les événements que déclenchent leurs changements d'états et les processus déclenchés par ces derniers, résident au cœur de l'hexagone et n'ont pas de dépendance envers l'extérieur de celui-ci. Le framework dépend du code métier, et non l'inverse. Ainsi, dans l'éventualité où le framework deviendrait obsolète, ce découplage total permettrait de n'avoir «qu'à» connecter un nouveau framework sur le domaine.

Toutefois, les concepts liés à l'architecture hexagonale et plus largement au domain driven design sont des concepts avancés pour lesquels une littérature agrémentée d'exemples concrets d'implémentation fait aujourd'hui défaut. Le poids de leurs promesses est donc à pondérer de la complexité introduite. La complexité a un coût et représente un risque. Elle rallonge les temps de développement, nécessite une expertise interne, une adhésion de toute l'équipe, et augmente inévitablement le coût d'entrée de nouveaux développeurs sur le projet, annihilant par là même un avantage important de tout framework largement utilisé.

<aside class="note-2026">

**Note 2026.** Cette littérature est aujourd'hui abondante, par exemple *Advanced Web Application Architecture* (Matthias Noback, 2020) ou *Hexagonal Architecture Explained* (Alistair Cockburn et Juan Manuel Garrido de Paz, 2024).

</aside>

Au final, est-ce que le coût d'une refonte totale d'un code fortement couplé au framework le supportant dépasse largement celui de l'implémentation d'une architecture hexagonale ? Est-ce qu'un code basé sur un framework bien utilisé, dans le respect des dix lignes directrices du SIG et des principes SOLID, largement testé et régulièrement factorisé, n'aura pas un coût de migration dans cinq ans proche du coût d'implémentation d'une architecture avancée aujourd'hui ? Le temps de résoudre cette question épineuse, combien de concurrents ne se seront pas posé cette question et auront pris l'entreprise de vitesse sur son marché avec leurs solutions développées en mode RAD ?

## Bibliographie

- Craig Larman, *Applying UML and Patterns* (citation en exergue)
- Martin Fowler, *Technical Debt Quadrant* — http://martinfowler.com/bliki/TechnicalDebtQuadrant.html
- Sven Johann, Eberhard Wolff, *Managing Technical Debt* — https://www.infoq.com/articles/managing-technical-debt
- Joost Visser, Sylvan Rigal, Rob van der Leek, Pascal van Eck, Gijs Wijnholds, *Building Maintainable Software: Ten Guidelines for Future-Proof Code*, 2016 — ISBN 978-1491953525
- Martin Fowler, *Refactoring: Improving the Design of Existing Code*, 1999
- Carlo Pescio, *Notes on Software Design: Mass, Gravity and Inertia*, 2009 — http://www.carlopescio.com/2009/01/notes-on-software-design-chapter-3-mass.html
- Robert C. Martin, *Agile Software Development, Principles, Patterns, and Practices*, 2002 — ISBN 978-0135974445
- Robert C. Martin, *Clean Code: A Handbook of Agile Software Craftsmanship*, 2008 — ISBN 978-0132350884
- PHP-FIG, *PSR-2: Coding Style Guide* — http://www.php-fig.org/psr/psr-2/
- Paul M. Jones, *A History Of PHP Frameworks/Library Collections* — https://github.com/pmjones/php-history#a-history-of-php-frameworkslibrary-collections
- *PHP Framework MVC Benchmark*, 2011 — https://www.ruilog.com/blog/view/b6f0e42cf705.html
- Phil Sturgeon, *5 Things CodeIgniter Cannot Do Without a Rewrite*, 2012 — https://philsturgeon.uk/codeigniter/2012/12/05/5-things-codeigniter-cannot-do-without-a-rewrite/
- Martin Fowler, *ORM Hate*, 2012 — http://martinfowler.com/bliki/OrmHate.html
- Martin Fowler, *Anemic Domain Model* — http://www.martinfowler.com/bliki/AnemicDomainModel.html
- Mattias Noback, *Hexagonal Architecture - Message-Oriented Software Design*, 2015 — https://youtu.be/K1EJBmwg9EQ
- Chris Fidao, *Hexagonal Architecture (with Laravel)*, 2014 — https://youtu.be/6SBjKOwVq0o
- Benjamin Eberlei, *Decouple your application with (Domain-)Events*, 2013 — https://youtu.be/K9jub4JPpcc
- Alistair Cockburn, *Hexagonal Architecture*, 2005 — http://alistair.cockburn.us/Hexagonal+architecture
