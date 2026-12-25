import { articlesPublies, parcours, slug, traduction } from './articles';
import type { Lang } from './i18n';

/** Chemins statiques des articles d'une langue, avec leurs voisins dans le parcours. */
export async function cheminsArticles(lang: Lang) {
	const articles = await articlesPublies(lang);
	const etapes = parcours(articles);
	return Promise.all(articles.map(async (article) => {
		const i = etapes.findIndex((e) => e.id === article.id);
		return {
			params: { slug: slug(article) },
			props: {
				article,
				precedent: i > 0 ? etapes[i - 1] : undefined,
				suivant: i >= 0 ? etapes[i + 1] : undefined,
				liens: etapes.filter((e) => article.data.repondA.includes(e.data.parcours!)),
				traduction: await traduction(article),
			},
		};
	}));
}
