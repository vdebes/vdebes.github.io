import rss from '@astrojs/rss';
import { articlesPublies, url } from './articles';
import { ROUTES, type Lang } from './i18n';

const TEXTES = {
	fr: {
		description: "Ce que l'IA change réellement au développement logiciel : constats, preuves, solutions.",
		memoire: ['La place du framework dans la dette technique (mémoire 2017)', "Mémoire de fin d'études présenté en 2017, republié tel quel."],
	},
	en: {
		description: 'What AI really changes in software development: findings, evidence, solutions.',
		memoire: ['The Role of Frameworks in Technical Debt (2017 thesis)', 'Bachelor’s thesis submitted in 2017, republished as is (in French).'],
	},
};

export async function flux(lang: Lang, site: URL) {
	const t = TEXTES[lang];
	const articles = await articlesPublies(lang);
	return rss({
		title: 'Vincent Debes',
		description: t.description,
		site,
		customData: `<language>${lang === 'fr' ? 'fr-FR' : 'en-GB'}</language>`,
		items: [
			...articles.map((a) => ({ title: a.data.title, description: a.data.description, pubDate: a.data.date, link: url(a) })),
			{ title: t.memoire[0], description: t.memoire[1], link: ROUTES.memoire[lang] },
		],
	});
}
