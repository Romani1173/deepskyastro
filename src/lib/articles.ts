// Utilidades compartidas por la lista de artículos y las páginas web de cada artículo.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';
import { articleHref } from '../i18n';

export type Article = CollectionEntry<'articulos'>;
export type ArticleText = CollectionEntry<'articulosTexto'>;

export const topicNames = {
	ca: { Procesado: 'Processament', 'Captura y calibración': 'Captura i calibratge', 'Planificación': 'Planificació', 'Astronomía solar': 'Astronomia solar' },
	es: { Procesado: 'Procesado', 'Captura y calibración': 'Captura y calibración', 'Planificación': 'Planificación', 'Astronomía solar': 'Astronomía solar' },
	en: { Procesado: 'Processing', 'Captura y calibración': 'Capture and calibration', 'Planificación': 'Planning', 'Astronomía solar': 'Solar astronomy' },
} as const;

/** Título y resumen del artículo en el idioma de la página. */
export const localizedArticle = (article: Article, lang: Lang) => {
	if (lang === 'ca' || !article.data.traducciones) return { titulo: article.data.titulo, resumen: article.data.resumen };
	return article.data.traducciones[lang];
};

/** Minutos de lectura aproximados (200 palabras por minuto, sin contar las imágenes). */
export const readingMinutes = (body = '') => Math.max(1, Math.round(body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').split(/\s+/).length / 200));

/** Textos web disponibles, indexados por `translationKey/idioma`. */
export const articleTexts = async () => new Map((await getCollection('articulosTexto')).map((entry) => [entry.id, entry]));

export const textFor = (texts: Map<string, ArticleText>, article: Article, lang: Lang) => texts.get(`${article.data.translationKey}/${lang}`);

/** URL de la versión web del artículo en ese idioma, o `undefined` si solo hay PDF. */
export const articleWebHref = (texts: Map<string, ArticleText>, article: Article, lang: Lang, base = '/') => {
	const text = textFor(texts, article, lang);
	return text ? articleHref(lang, text.data.ruta ?? article.data.slug, base) : undefined;
};

/** Rutas estáticas de las páginas web de los artículos para un idioma. */
export const articlePaths = async (lang: Lang) => {
	const [articles, texts] = await Promise.all([getCollection('articulos'), articleTexts()]);
	return articles.flatMap((article) => {
		const text = textFor(texts, article, lang);
		return text ? [{ params: { slug: text.data.ruta ?? article.data.slug }, props: { article, text } }] : [];
	});
};

// Se priorizan las continuaciones por tema. La fecha solo desempata o completa las tarjetas.
const suggestedReading: Record<string, string[]> = {
	'apilat-amb-pixinsight': ['fitxers-de-correccio', 'astrofotografia-multisessio'],
	'astrofotografia-multisessio': ['apilat-amb-pixinsight', 'fitxers-de-correccio'],
	'fitxers-de-correccio': ['apilat-amb-pixinsight', 'snr-en-astrofotografia-amateur'],
	'iniciacio-astrofotografia': ['planificar-sessio-astronomica', 'fitxers-de-correccio'],
	'mapejant-sol-amb-pixinsight': ['pixinsight-fase-no-lineal', 'mascares-a-pixinsight'],
	'mascares-a-pixinsight': ['pixinsight-fase-lineal', 'pixinsight-fase-no-lineal'],
	'pixinsight-fase-lineal': ['pixinsight-fase-no-lineal', 'mascares-a-pixinsight'],
	'pixinsight-fase-no-lineal': ['mascares-a-pixinsight', 'mapejant-sol-amb-pixinsight'],
	'planificar-sessio-astronomica': ['iniciacio-astrofotografia', 'astrofotografia-multisessio'],
	'snr-en-astrofotografia-amateur': ['fitxers-de-correccio', 'apilat-amb-pixinsight'],
};

export function relatedArticles(article: Article, articles: Article[], texts: Map<string, ArticleText>, lang: Lang) {
	const preferred = suggestedReading[article.data.translationKey] ?? [];
	const rank = (candidate: Article) => {
		const index = preferred.indexOf(candidate.data.translationKey);
		if (index !== -1) return index;
		return preferred.length + (candidate.data.tema === article.data.tema ? 0 : 1);
	};
	return articles
		.filter((candidate) => candidate.id !== article.id && textFor(texts, candidate, lang))
		.sort((a, b) => rank(a) - rank(b) || b.data.fecha.getTime() - a.data.fecha.getTime())
		.slice(0, 2);
}
