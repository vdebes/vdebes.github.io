import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Mémoire de fin d'études (2017), découpé en chapitres.
const memoire = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/memoire' }),
	schema: z.object({
		title: z.string(),
		order: z.number(),
		description: z.string(),
	}),
});

/**
 * Articles du blog : src/content/articles/fr/*.md et src/content/articles/en/*.md.
 * La langue est donnée par le dossier ; le nom du fichier devient l'adresse de l'article.
 *
 * Frontmatter :
 *   cle          Identifiant commun aux deux traductions d'un même article (ex. « goulot-review »).
 *   title        Titre de l'article.
 *   description  Chapeau : une ou deux phrases affichées sous le titre et dans l'index.
 *   date         Date de publication (AAAA-MM-JJ).
 *   type         these | constat | solution | grille | lab | archive
 *                archive : texte d'une autre époque, conservé tel quel (date = date d'écriture).
 *   parcours     Numéro dans le parcours (1 à 11), si l'article en fait partie.
 *   repondA      Numéros des articles du parcours auxquels celui-ci répond ou s'appuie.
 *   serie        Série parallèle éventuelle (ex. « Souveraineté », « Software factory »).
 *   enBref       Points clés affichés en tête d'article (la conclusion d'abord).
 *   test         Pour une grille de décision : la question qui sert de test.
 *   inacheve     Archive restée à l'état de brouillon, publiée inachevée.
 *   traduitDe    Langue d'origine, si l'article est une traduction (fr | en).
 *   brouillon    true : l'article n'apparaît nulle part sur le site.
 */
const articles = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
	schema: z.object({
		cle: z.string().optional(),
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		type: z.enum(['these', 'constat', 'solution', 'grille', 'lab', 'archive']),
		parcours: z.number().int().min(1).optional(),
		repondA: z.array(z.number().int()).default([]),
		serie: z.string().optional(),
		enBref: z.array(z.string()).default([]),
		test: z.string().optional(),
		inacheve: z.boolean().default(false),
		traduitDe: z.enum(['fr', 'en']).optional(),
		brouillon: z.boolean().default(false),
	}),
});

export const collections = { memoire, articles };
