# vdebes.github.io

Blog de Vincent Debes : ce que l'IA change réellement au développement logiciel, et le mémoire de 2017 sur la place du framework dans la dette technique.

Site statique construit avec [Astro](https://astro.build).

## Commandes

| Commande | Effet |
|---|---|
| `npm install` | Installe les dépendances |
| `npm run dev` | Lance le site en local |
| `npm run build` | Génère le site dans `dist/` |
| `npm run preview` | Sert localement le site généré |

## Langues

Le français est à la racine (`/`, `/parcours/`, `/memoire/`), l'anglais sous `/en/` (`/en/`, `/en/background/`, `/en/thesis/`). Le bouton FR / EN mène à la traduction de la page quand elle existe, sinon à l'accueil de l'autre langue. Les textes de l'interface sont dans `src/lib/i18n.ts`.

## Écrire

- **Articles** : un fichier Markdown par article, dans `src/content/articles/fr/` ou `src/content/articles/en/`. Le nom du fichier devient l'adresse de l'article. Deux traductions d'un même article partagent la même `cle`. Les champs de l'en-tête sont décrits dans `src/content.config.ts` ; `brouillon: true` masque un article.
- **Mémoire 2017** : `src/content/memoire/`, un fichier par chapitre ; schémas dans `public/memoire/`.

La page d'accueil se construit à partir du contenu : le parcours et les grilles de décision n'apparaissent qu'une fois des articles publiés.
