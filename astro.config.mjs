// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// https://astro.build/config
export default defineConfig({
	site: 'https://vdebes.github.io',
	i18n: {
		defaultLocale: 'fr',
		locales: ['fr', 'en'],
		routing: { prefixDefaultLocale: false },
	},
	markdown: {
		shikiConfig: { theme: 'github-light' },
		processor: satteri({
			features: {
				gfm: {
					// Libellés français pour les notes de bas de page (anglais par défaut).
					footnotes: {
						label: 'Notes',
						backLabel: "Retour à l'appel de note {reference}",
					},
				},
			},
		}),
	},
});
