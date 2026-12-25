import { getCollection, type CollectionEntry } from 'astro:content';
import { prefixeArticles, UI, type Lang } from './i18n';

export type Article = CollectionEntry<'articles'>;

export const CLASSES = {
	these: 't-these', constat: 't-constat', solution: 't-solution', grille: 't-grille', lab: 't-lab', archive: 't-archive',
} as const;

/** Langue d'un article, donnée par son dossier (fr/ ou en/). */
export const langue = (a: Article): Lang => (a.id.startsWith('en/') ? 'en' : 'fr');
/** Nom de l'article dans son adresse, sans le dossier de langue. */
export const slug = (a: Article) => a.id.replace(/^(fr|en)\//, '');
export const url = (a: Article) => `${prefixeArticles(langue(a))}${slug(a)}/`;

/** Articles publiés (hors brouillons) d'une langue, du plus récent au plus ancien. */
export async function articlesPublies(lang: Lang): Promise<Article[]> {
	const tous = await getCollection('articles', (a) => !a.data.brouillon && langue(a) === lang);
	return tous.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Traduction publiée d'un article dans l'autre langue, si elle existe. */
export async function traduction(a: Article): Promise<Article | undefined> {
	if (!a.data.cle) return undefined;
	const tous = await getCollection('articles', (b) => !b.data.brouillon && langue(b) !== langue(a));
	return tous.find((b) => b.data.cle === a.data.cle);
}

/** Articles du parcours, dans l'ordre de lecture. */
export function parcours(articles: Article[]): Article[] {
	return articles.filter((a) => a.data.parcours !== undefined).sort((a, b) => a.data.parcours! - b.data.parcours!);
}

export const formatDate = (d: Date, lang: Lang) =>
	d.toLocaleDateString(UI[lang].dateLocale, { day: '2-digit', month: '2-digit', year: 'numeric' });
