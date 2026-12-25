export type Lang = 'fr' | 'en';
export const LANGS: Lang[] = ['fr', 'en'];
export const autre = (lang: Lang): Lang => (lang === 'fr' ? 'en' : 'fr');

/** Adresses des pages fixes, par langue. */
export const ROUTES = {
	accueil: { fr: '/', en: '/en/' },
	parcours: { fr: '/parcours/', en: '/en/background/' },
	memoire: { fr: '/memoire/', en: '/en/thesis/' },
	rss: { fr: '/rss.xml', en: '/en/rss.xml' },
} as const;

export const prefixeArticles = (lang: Lang) => (lang === 'fr' ? '/articles/' : '/en/articles/');

export const UI = {
	fr: {
		role: 'Tech lead — architecture, qualité logicielle, IA',
		nav: { memoire: 'Mémoire 2017', index: 'Index', parcours: 'Parcours', apropos: 'À propos' },
		autreLangue: 'English', autreLangueCourt: 'EN',
		dateLocale: 'fr-FR',
		types: { these: 'Thèse', constat: 'Constat', solution: 'Solution', grille: 'Grille', lab: 'Lab', archive: 'Archive' },
		article: { parcours: 'Parcours', type: 'Type', repondA: 'Répond à', publie: 'Publié le', lecture: 'Lecture', sommaire: 'Dans cet article', appuie: "S'appuie sur", enBref: 'En bref', ecrit: 'Écrit le',
			archive: (d: string) => `Article d'archive écrit le ${d}, conservé tel quel : seules les fautes ont été corrigées. Les pratiques et les outils évoqués sont ceux de l'époque.`,
			inacheve: 'Ce texte était resté à l\'état de brouillon ; il est publié inachevé.',
			traduit: { en: 'Traduit de l\'anglais en 2026.', fr: 'Traduit du français en 2026.' } },
	},
	en: {
		role: 'Tech lead — architecture, software quality, AI',
		nav: { memoire: '2017 thesis', index: 'Index', parcours: 'Background', apropos: 'About' },
		autreLangue: 'Français', autreLangueCourt: 'FR',
		dateLocale: 'en-GB',
		types: { these: 'Thesis', constat: 'Finding', solution: 'Solution', grille: 'Rule', lab: 'Lab', archive: 'Archive' },
		article: { parcours: 'Series', type: 'Type', repondA: 'Answers', publie: 'Published', lecture: 'Reading time', sommaire: 'In this article', appuie: 'Builds on', enBref: 'In short', ecrit: 'Written',
			archive: (d: string) => `Archive article written on ${d}, kept as it was: only typos have been fixed. The practices and tools it mentions are those of the time.`,
			inacheve: 'This text was left as a draft; it is published unfinished.',
			traduit: { en: 'Translated from English in 2026.', fr: 'Translated from French in 2026.' } },
	},
} as const;
