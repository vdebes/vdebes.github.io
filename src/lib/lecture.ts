/** Temps de lecture estimé en minutes (230 mots/min), blocs de code exclus. */
export function tempsDeLecture(markdown = ''): number {
	const texte = markdown.replace(/```[\s\S]*?```/g, '');
	const mots = texte.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(mots / 230));
}
