---
title: "3. Au-delà des frameworks"
order: 4
description: "Les limites de tout framework, et l'architecture hexagonale comme solution."
---

Il serait dangereux de penser que la migration vers un nouveau framework apporte une solution à tous les maux. CodeIgniter était extrêmement populaire en 2012 et rien ne laissait présager du retard qu'il allait accumuler dans les années qui allaient suivre. Nous avons vu précédemment que des projets comme Symfony offrent des garanties supplémentaires de leur pérennité et leur modernité, mais cela ne permet pas de conclure que le framework ne connaisse aucune limitation ou n'ait plus jamais à être remplacé. C'est un outil, et chaque année des outils plus performants voient le jour.

De plus, la performance d'un outil réside aussi dans les mains de celui qui l'utilise. Et s'il est vrai qu'il faille un outil adapté au travail à accomplir, son adéquation ne garantit pas son utilisation optimale. Le savoir-faire des développeurs reste primordial. C'est pourquoi dans cette partie nous traiterons des limites des frameworks et présenterons quelques possibilités pour «aller plus loin».

### 3.1 Limites des frameworks

Le terme «limite» est à considérer ici dans le contexte de la documentation des frameworks. Un framework peut être limité par sa structure et ses partis-pris d'architecture comme nous l'avons vu dans le cas de CodeIgniter, mais avant d'atteindre cette limite, ce sont les limites de l'utilisation courante que l'on en fait, en suivant la documentation, et celles du savoir-faire des développeurs qui sont atteintes. Dans les points qui vont suivre, chacune des limites présentées peut être dépassée par le savoir-faire de développeurs experts sachant se détacher du framework qu'ils utilisent.

#### 3.1.1 Mauvaises pratiques toujours possibles

Comme nous l'avons démontré dans la deuxième partie de notre exposé, Symfony est moins permissif que CodeIgniter et offre des solutions «clé en main» pour garder la base de code claire et maintenable. La nature découplée du framework et son système d'injection des dépendances diminueront aussi grandement la probabilité de fuite de logique métier entre les différentes couches de l'application. Cependant, le framework ne fait que «cadrer» le travail, il peut limiter les mauvaises pratiques mais ne peut pas les empêcher totalement.

Parmi les mauvaises pratiques toujours possibles, la concentration de logique dans les contrôleurs reste la plus probable. Le contrôleur, de par sa place de chef d'orchestre, a accès au plus grand nombre de composants de façon directe. On pourra donc être tenté, par ignorance ou pour aller plus vite, de placer les traitements dans les contrôleurs, et même Symfony ne peut empêcher cette dérive. Toutefois, si une équipe de développement est composée d'au moins un membre au fait de la nécessité de garder les contrôleurs légers, et pratique la revue de code systématique, alors nous pouvons facilement espérer que cette mauvaise pratique soit évitée. Certains outils de mesure présentés en partie 1.2.2 (Outils d'analyse) pourront aussi donner l'alerte mais pour que ces outils soient mis en place, il est préalablement nécessaire que les développeurs aient conscience de la nécessité de respecter les lignes directrices pour un code maintenable.

Au-delà des mauvaises pratiques se trouvent les mauvaises conceptions (designs), et là encore, aucun framework ne peut assurer la qualité de cette partie cruciale du travail de développement. Nous avons présenté quelques-unes des possibilités de Doctrine, l'ORM de Symfony, et mis en lumière le changement de paradigme auquel cet outil invite. S'il favorise la création d'un modèle de données très relationnel, en insistant sur cet aspect «relationnel», l'ORM n'empêche pas les choix erronés en matière de conception. Pour reprendre l'exemple en partie 2 d'une entité client dotée de plusieurs adresses, il sera ici possible de définir les adresses comme une collection plutôt qu'une relation. Cette violation de la première forme normale se traduira par une colonne JSON en base de données pouvant stocker un nombre indéterminé d'adresses, à la manière d'une base NoSQL. Cela peut se justifier dans des cas d'utilisation très précis qu'il convient de délimiter clairement, et ici il est très probable que cette décision aura des conséquences lourdes sur le code qui viendra s'appuyer sur cette donnée. Comment par exemple, avec ce design, récupérer tous les clients dotés d'une adresse située dans une ville donnée ?

Aucun framework ne peut «assurer» que toutes les bonnes pratiques soient respectées, il ne peut que guider vers leur respect. C'est donc bien là une limite de tout framework face à laquelle il faudra s'en remettre au savoir-faire et au professionnalisme des développeurs.

#### 3.1.2 Expressivité du code

Le framework à lui seul, Symfony autant que CodeIgniter, ne favorise pas l'expressivité du code, c'est-à-dire sa capacité à exprimer la nature et les comportements des objets manipulés. En vue de respecter la ligne directrice 1.2.1.3.2 (Clarté du code), une marge d'amélioration demeure entre le code couramment écrit à l'aide d'un framework et celui qui pourrait être écrit à l'aide de la POO, ses patrons de conception et ses principes fondamentaux.

Les outils de RAD, bien qu'extrêmement pratiques, accentuent ce phénomène en nous permettant de générer facilement du CRUD. Cette facilitation pousse le développeur à ne plus penser son code qu'à travers ces quatre actions. Greg Young[^5] considère le CRUD comme l'échec majeur de notre métier. En effet, il limite notre vision de l'application à une simple surcouche à la base de données et celle des objets métiers à une simple suite de getters-setters (accesseurs et mutateurs), ce que Martin Fowler décrit comme un modèle de domaine anémique[MF-ADM].

<aside class="note-2026">

**Note 2026.** C'est une paraphrase. En 2009, dans le podcast *Herding Code* ([épisode 51, « Our Grand Failure »](https://herdingcode.com/herding-code-51-greg-young-on-our-grand-failure-thoughts-on-dddd/)), Greg Young appelle « our greatest failure » le fait d'avoir imposé aux utilisateurs des logiciels centrés sur les données plutôt que sur les comportements.

</aside>

Pour illustrer ce propos, comparons un code typique d'un CRUD :

```php
<?php
$order->setStatus('paid');
$order->setPaidAmount(120);
$order->setPaidCurrency('EUR');
$order->setCustomer($customer);
```

Comparons-le à un code explicite :

```php
<?php
$money = new Money(120, new Currency('EUR')); // objet-valeur
$order->setCustomer($customer);
$order->setPaidMoney($money);
$order->pay(); // methode explicite qui changera le statut de la commande
```

La fonction du code ci-dessus est bien plus évidente que dans le cas d'un code CRUD. La représentation de l'objet $order reste identique, tout comme l'action effectuée sur cet objet (payer).

Il est même possible d'aller plus loin en encapsulant l'opération ou même en assignant la responsabilité du paiement au client plutôt qu'à la commande.

```php
// Encapsulation
$order->pay($customer, $money);
// autre possibilité encore plus explicite
$customer->pay($order, $money);
```

En se détachant de la logique du CRUD il est donc possible d'écrire un code plus explicite qui se passe presque de commentaires et a valeur de documentation. Or, Symfony comme beaucoup de frameworks n'y invite pas, même si bien évidemment il est possible d'implémenter ce style de code dans un projet, quel que soit le framework sur lequel il s'appuie, comme nous le verrons dans la partie 3.2 (L'Architecture hexagonale).

#### 3.1.3 Couplage du domaine au framework

Une application métier renferme du savoir, qui se matérialise sous forme de règles métiers et d'objets métiers. C'est là que réside la plus grande part de sa valeur. Dans l'éventualité d'une migration vers un nouveau framework, c'est cette valeur-là qui devra être préservée. Or, l'utilisation courante d'un framework mélange ce savoir, ces règles métiers, aux détails d'implémentation et couple les classes les contenant à différents composants du framework.

Prenons l'exemple du code suivant, envoyant un email lors de l'enregistrement d'un nouveau compte utilisateur :

```php
/**
 * Class SecurityController
 * @package UserBundle\Controller
 * @Route("/user")
 */
class SecurityController extends Controller
{
    /**
     * @Route("/register", name="security_register")
     * @Method({"GET","POST"})
     */
    public function registerAction(Request $request)
    {
        $newUser = new User();
        $form = $this->createForm(RegisterType::class, $newUser);
        $form->handleRequest($request);
        if ($form->isSubmitted() && $form->isValid()) {
            $em = $this->getDoctrine()->getManager();
            $em->persist($newUser);
            $em->flush();
            $message = \Swift_Message::newInstance()
                ->setSubject('Bienvenue chez Example')
                ->setFrom('admin@example.com')
                ->setTo($newUser->getEmail())
                ->setBody($this->renderView(
                    ':emails:register_confirm.html.twig',
                        ['user' => $newUser, 'date' => new \DateTime()]
                    ), 'text/html');
            $this->get('mailer')->send($message);
            $this->addFlash('success', 'Votre compte a été crée.');
            return $this->redirectToRoute('public_homepage');
        }
        return $this->render(':user:register.html.twig', [
            'form' => $form->createView(),
        ]);
    }
}
```

Nous pouvons ici identifier des dépendances :

- Doctrine : pour l'hydratation des entités (new User()) et la persistance (persist(), flush())
- Form : le composant Symfony de génération et traitement des formulaires
- HttpFoundation : pour l'hydratation du formulaire à partir de la requête (handleRequest())
- SwiftMailer : pour l'envoi d'email (send())
- Twig : pour générer les vues (renderView())
- FrameworkExtraBundle : pour les annotations Method et Route

La logique métier à sauvegarder ici est «quand un utilisateur s'enregistre il est persisté et reçoit un email». Tout le reste n'est que détails d'implémentation.

Si dans l'avenir le framework ou l'un de ses composants doit changer, tout ce code sera à réécrire. Ici nous pourrions décider de changer la bibliothèque gérant les emails, ou l'ORM par exemple.

### 3.2 L'Architecture hexagonale comme solution

Avertissement : ce chapitre est aujourd'hui présenté de façon purement théorique. Il est le résultat de lectures et de visionnages de différentes conférences promouvant des solutions architecturales découplées du framework comme l'architecture hexagonale[MN-HAMOSD][CF-HA], l'architecture pilotée par les événements[BE-DADE] (event-driven architecture), toutes recoupant des principes du Domain Driven Design. À ce stade de notre étude il manque une preuve de concept afin d'être en mesure d'expliquer cette architecture dans ses moindres détails. Nous ne présenterons donc ici que ses grandes lignes afin de donner un aperçu des possibilités offertes et souligner la relative complexité de cette solution.

#### 3.2.1 Ses promesses

L'architecture hexagonale, aussi appelée «Ports and Adapters» a été popularisée dès 2005 par Alistair Cockburn[^6] dans un article de blog[AC-HXA] aujourd'hui largement cité sur la toile.

Par une stratification de l'application en couches totalement isolées les unes des autres, cette architecture propose

- de mettre fin à la fuite de logique métier à travers les différentes couches
- de faciliter l'ajout de fonctionnalités sans modification importante de la base de code et sans effets de bord
- de pouvoir exécuter l'application sans intervention humaine tel un script
- de faciliter les tests

<aside class="note-2026">

**Note 2026.** J'emploie ici « couches » au sens d'espaces isolés. L'architecture hexagonale n'en distingue que deux : un intérieur, l'application, et un extérieur, reliés par des ports et des adaptateurs. Les couches concentriques décrites plus bas viennent plutôt de l'Onion Architecture et de la Clean Architecture.

</aside>

Cette approche répond aussi aux problématiques exposées en parties 3.1.2 (expressivité du code) et 3.1.3 (couplage du domaine au framework).

Bien évidemment, l'objectif ultime est de conserver une forte maintenabilité et une faible dette technique.

Dans une telle architecture la logique métier est isolée au centre de l'hexagone et totalement découplée de l'UI comme de la base de données. En définissant des interfaces et en délimitant les couches de l'application (boundaries), le développeur implémente des fonctionnalités à l'aide de bibliothèques totalement «cachées» au noyau de l'application. Correctement implémentée, cette architecture doit permettre de remplacer le framework utilisé par un autre sans toucher aux objets du domaine ni aux règles régissant leurs interactions.

L'architecture hexagonale permet d'isoler le savoir contenu dans l'application.

#### 3.2.2 Ses concepts clés

Implémenter une architecture hexagonale ou toute autre architecture indépendante d'un framework réclame de solides connaissances en POO, particulièrement en matière de patrons de conception. Les décrire tous efficacement demanderait de détailler le fonctionnement d'une preuve de concept.

Les principes SOLID évoqués en partie 1.2.1.2.1 (Séparation en modules) s'appliquent évidemment ici. En particulier le «D» pour «Dependency Inversion Principle» (Principe d'Inversion des Dépendances).

Le patron de conception «Command» est aussi largement utilisé, ainsi que le CQRS («Command Query Responsibility Segregation»).

![Architecture hexagonale](/memoire/architecture-hexagonale.svg)

*Illustration 11 : Architecture hexagonale — d'après Alistair Cockburn, [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)*

La base de code est donc divisée en couches, séparées par des frontières (boundaries) :

- Le domaine, au centre, contient les objets métiers, les modèles. C'est également dans cette couche que se trouvent les interfaces permettant de récupérer les données persistantes ainsi que les exceptions. Les modèles ici ne peuvent pas être basés sur un ORM, ils doivent être des POPOs (Plain Old PHP Objects). À ce sujet, certains acceptent que les entités Doctrine soient tout de même utilisées dans cette couche.
- L'application, au-dessus du domaine, contient les actions possibles sur les objets du domaine. C'est ici que se trouvent les commandes (actions d'écriture) et les requêtes (actions de lecture – à ne pas confondre avec les requêtes à la base de données).
- Le framework est la couche la plus périphérique de l'architecture et contient du code utilisé par la couche application mais «n'est pas l'application». Cette couche peut par exemple contenir la bibliothèque SwiftMailer et le code l'utilisant mais la décision de l'envoi d'un email sur un changement d'état d'un objet du domaine se trouvera dans la couche application.

Aux frontières de chaque couche se trouvent des interfaces définissant les modalités de communication entre les couches voisines. La couche supérieure implémente des interfaces définies dans la couche inférieure. La couche application implémentera donc des interfaces définies dans le domaine, à «la frontière» du domaine.

De la même manière, la couche framework implémentera des interfaces définies dans la couche application mais elle n'aura aucune connaissance de la couche domaine, et la couche application n'aura aucune connaissance de la couche framework. Ainsi, si dans cinq ans une migration vers un nouveau framework est décidée, seule la couche framework sera à réécrire en implémentant les interfaces de la couche application.

<aside class="note-2026">

**Note 2026.** J'inverse ici le sens des dépendances : c'est l'extérieur qui connaît le domaine, jamais l'inverse. Un repository Doctrine implémente ainsi une interface définie par le domaine. Et les entités Doctrine, simples objets PHP, peuvent très bien vivre dans le domaine.

</aside>

Nous voyons donc ici l'intérêt de cette architecture : les couches domaine et application sont totalement indépendantes du framework et invulnérables face au futur, tant qu'il n'est pas question de changement de langage évidemment.

### 3.3 Conclusion de la partie 3

Dans cette partie nous avons souligné les limites de tout framework et souligné le fait qu'aucun ne peut assurer totalement la maintenabilité du code ainsi que la résistance à l'obsolescence.

Pour conserver une forte maintenabilité, on pourra utiliser différents outils combinés dans un processus d'intégration continue : tests unitaires et fonctionnels, code style et code sniffers, calcul automatique de dette technique (SonarQube). Le facteur humain jouera aussi un grand rôle par le savoir-faire des développeurs et la pratique de la revue de code.

Malgré toutes ces précautions, un framework avancé comme Symfony, utilisé comme préconisé par sa documentation, mélangera des règles métier au milieu de sa base de code peu expressive couplée à ses différents composants. Cette «dilution» rendra une éventuelle migration vers un nouveau framework extrêmement laborieuse et risquée car il faudra alors extraire correctement toute cette logique d'un code couplé au framework.

Des experts proposent des solutions depuis plusieurs années mais malgré le nombre de conférences et d'articles sur ces sujets, les exemples concrets d'implémentation sont extrêmement rares. Ceci rend l'évaluation de la pertinence de ces solutions difficile, des preuves de concept devant être réalisées dans un processus de recherche et développement coûteux. Une solution reste de faire appel à des consultants experts sur ces sujets, mais cela a encore une fois un coût et ne garantit pas le succès.

<aside class="note-2026">

**Note 2026.** Ils existaient, mais encore peu en PHP : *Growing Object-Oriented Software, Guided by Tests* (Freeman et Pryce, 2009), *Implementing Domain-Driven Design* (Vernon, 2013), *Domain-Driven Design in PHP* (Buenosvinos, Soronellas et Akbary, 2016).

</aside>

[^5]: Informaticien américain, consultant et conférencier, spécialiste du Domain Driven Design et « inventeur » du terme CQRS
[^6]: Informaticien américain auteur entre autres de «Writing Effective Use Cases» et coauteur du «Manifeste Agile pour le Développement Logiciel»
