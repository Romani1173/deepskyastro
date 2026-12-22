export type Lang = 'ca' | 'es' | 'en';
export type CategoryKey = 'galaxies' | 'nebulae' | 'clusters' | 'sun';

export const languages: Lang[] = ['ca', 'es', 'en'];

export const categories: Array<{
	key: CategoryKey;
	value: 'Galàxies' | 'Nebuloses' | 'Cúmuls i Estrelles' | 'Sol';
	labels: Record<Lang, string>;
	slugs: Record<Lang, string>;
}> = [
	{ key: 'galaxies', value: 'Galàxies', labels: { ca: 'Galàxies', es: 'Galaxias', en: 'Galaxies' }, slugs: { ca: 'Gal%C3%A0xies', es: 'Galaxias', en: 'Galaxies' } },
	{ key: 'nebulae', value: 'Nebuloses', labels: { ca: 'Nebuloses', es: 'Nebulosas', en: 'Nebulae' }, slugs: { ca: 'Nebuloses', es: 'Nebulosas', en: 'Nebulae' } },
	{ key: 'clusters', value: 'Cúmuls i Estrelles', labels: { ca: 'Cúmuls i estrelles', es: 'Cúmulos y estrellas', en: 'Clusters and stars' }, slugs: { ca: 'C%C3%BAmuls%20i%20Estrelles', es: 'Cumulos-y-estrellas', en: 'Clusters-and-stars' } },
	{ key: 'sun', value: 'Sol', labels: { ca: 'Sol', es: 'Sol', en: 'Sun' }, slugs: { ca: 'Sol', es: 'Sol', en: 'Sun' } },
];

export const copy = {
	ca: {
		siteDescription: 'Un recull personal de fotografies de cel profund.',
		homeSeoTitle: 'Astrofotografia de cel profund de Juan José Romero',
		homeSeoDescription: 'Galeria personal d’astrofotografia de Juan José Romero: nebuloses, galàxies, cúmuls estel·lars i el Sol, amb dades de captura, equip i processament.',
		gallerySeoDescription: 'Galeria d’astrofotografia de cel profund de Juan José Romero: nebuloses, galàxies, cúmuls estel·lars i el Sol, amb dades de captura, equip i processat de cada imatge.',
		equipmentSeoDescription: 'L’equip d’astrofotografia de Juan José Romero: telescopis, càmeres, filtres, muntura, tren de guiatge i electrònica, peça a peça.',
		homeIntro: 'Una mirada al cel profund a través de l’astrofotografia de Juan José Romero.',
		home: 'Inici', catalogue: 'Galeria', articles: 'Articles', visibilityPlanner: 'Visibilitat', equipmentAnalyzer: 'Analitzador', planning: 'Planificació', captureSequencer: 'Captura', myNight: 'La teva nit', myEquipment: 'Equip', siteMap: 'Descobreix la web', imageUse: 'Ús de les imatges', all: 'Tots', backHome: 'Tornar a la portada', backCatalogue: 'Tornar a la galeria',
		explore: 'Explora la galeria', categoryNav: 'Filtra per categoria', search: 'Cerca a la galeria', searchPlaceholder: 'M 31, NGC 2237, …',
		order: 'Ordena', recent: 'Data: recents', name: 'Nom: A–Z', allConstellations: 'Totes', object: 'objecte', objects: 'objectes', photographedObject: 'objecte fotografiat', photographedObjects: 'objectes fotografiats',
		noResults: "No s'ha trobat cap objecte amb aquesta cerca.", emptyCategory: 'Encara no hi ha cap fotografia en aquesta categoria.',
		viewPhoto: 'Veure la fitxa de', astroPhoto: 'Fotografia astronòmica de', constellation: 'Constel·lació', exposure: 'Exposició', includesProcess: 'Inclou el flux de postprocessament', featureLegend: 'Indicadors disponibles', processIndicator: 'Flux de postprocessament', processTooltip: 'Diagrama del procés seguit a PixInsight.', visibilityIndicator: 'Visibilitat anual', visibilityTooltip: (period: string) => `Visibilitat al llarg de l’any a les 00:00 UTC. Per sobre de 30°: ${period}.`, homeVisibilityTooltip: 'Descobreix i compara molts objectes visibles durant la setmana escollida des del centre de Catalunya.', homePlanningTooltip: 'Analitza un únic objecte durant set nits des de la ubicació que triïs, sempre en UTC.', openDirect: 'Obrir directament', featurePreview: 'Vista ampliada del recurs',
		homeSessionPreparation: 'Prepara la sessió', homeSessionPreparationTooltip: 'Descobreix objectius, comprova l’enquadrament del teu equip i planifica la captura.',
		generalInfo: 'Informació general', photoNotebook: 'Quadern de la fotografia', category: 'Categoria', date: 'Data', reprocessingDate: 'Data de reprocessament', captureSessions: 'Sessions de captura', capture: 'Captura', totalTime: 'Temps total', subframes: 'Subframes', gainOffset: 'Guany / Offset', calibration: 'Calibratge',
		equipment: 'Equip', telescope: 'Telescopi', camera: 'Càmera', filters: 'Filtres', mount: 'Muntura', guiding: 'Guiat', focuser: 'Enfocador', filterWheel: 'Roda de filtres',
		processingEnvironment: 'Processat i entorn', processing: 'Processat', acquisition: 'Adquisició', place: 'Lloc', sky: 'Cel', annualVisibility: 'Visibilitat anual', visibilityChart: 'Diagrama de visibilitat anual de', visibilityCaption: (days: number) => `${days} dies l’any per sobre de +30° a les 00:00 UTC des de 41° N, 1,5° E.`, detailedVisibility: 'Veure la visibilitat completa', planFromLocation: 'Planificar des de la meva ubicació', additionalVersions: 'Versions addicionals', enlarge: 'Ampliar', enlargedImage: 'Imatge ampliada', closeImage: 'Tancar la imatge ampliada', previousImage: 'Imatge anterior', nextImage: 'Imatge següent',
		languageSelector: 'Selecciona l’idioma', backToCategory: (category: string) => `Tornar a ${category}`, categoryDescription: (category: string) => `Fotografies de ${category.toLocaleLowerCase('ca')} de la meva galeria de cel profund.`, previousObject: 'Objecte anterior', nextObject: 'Objecte següent', photoNavigation: 'Navegació entre objectes',
	},
	es: {
		siteDescription: 'Una colección personal de fotografías de cielo profundo.',
		homeSeoTitle: 'Astrofotografía de cielo profundo de Juan José Romero',
		homeSeoDescription: 'Galería personal de astrofotografía de Juan José Romero: nebulosas, galaxias, cúmulos estelares y el Sol, con datos de captura, equipo y procesado.',
		gallerySeoDescription: 'Galería de astrofotografía de cielo profundo de Juan José Romero: nebulosas, galaxias, cúmulos estelares y el Sol, con datos de captura, equipo y procesado de cada imagen.',
		equipmentSeoDescription: 'El equipo de astrofotografía de Juan José Romero: telescopios, cámaras, filtros, montura, tren de guiado y electrónica, pieza a pieza.',
		homeIntro: 'Una mirada al cielo profundo a través de la astrofotografía de Juan José Romero.',
		home: 'Inicio', catalogue: 'Galería', articles: 'Artículos', visibilityPlanner: 'Visibilidad', equipmentAnalyzer: 'Analizador', planning: 'Planificación', captureSequencer: 'Captura', myNight: 'Tu noche', myEquipment: 'Equipo', siteMap: 'Descubre la web', imageUse: 'Uso de las imágenes', all: 'Todas', backHome: 'Volver a la portada', backCatalogue: 'Volver a la galería',
		explore: 'Explora la galería', categoryNav: 'Filtrar por categoría', search: 'Buscar en la galería', searchPlaceholder: 'M 31, NGC 2237, …',
		order: 'Ordenar', recent: 'Fecha: recientes', name: 'Nombre: A–Z', allConstellations: 'Todas', object: 'objeto', objects: 'objetos', photographedObject: 'objeto fotografiado', photographedObjects: 'objetos fotografiados',
		noResults: 'No se ha encontrado ningún objeto con esta búsqueda.', emptyCategory: 'Todavía no hay ninguna fotografía en esta categoría.',
		viewPhoto: 'Ver la ficha de', astroPhoto: 'Fotografía astronómica de', constellation: 'Constelación', exposure: 'Exposición', includesProcess: 'Incluye el flujo de posprocesado', featureLegend: 'Indicadores disponibles', processIndicator: 'Flujo de posprocesado', processTooltip: 'Diagrama del proceso seguido en PixInsight.', visibilityIndicator: 'Visibilidad anual', visibilityTooltip: (period: string) => `Visibilidad a lo largo del año a las 00:00 UTC. Por encima de 30°: ${period}.`, homeVisibilityTooltip: 'Descubre y compara muchos objetos visibles durante la semana elegida desde el centro de Cataluña.', homePlanningTooltip: 'Analiza un único objeto durante siete noches desde la ubicación que elijas, siempre en UTC.', openDirect: 'Abrir directamente', featurePreview: 'Vista ampliada del recurso',
		homeSessionPreparation: 'Prepara tu sesión', homeSessionPreparationTooltip: 'Descubre objetivos, comprueba el encuadre de tu equipo y planifica la captura.',
		generalInfo: 'Información general', photoNotebook: 'Cuaderno de la fotografía', category: 'Categoría', date: 'Fecha', reprocessingDate: 'Fecha de reprocesado', captureSessions: 'Sesiones de captura', capture: 'Captura', totalTime: 'Tiempo total', subframes: 'Subframes', gainOffset: 'Ganancia / Offset', calibration: 'Calibración',
		equipment: 'Equipo', telescope: 'Telescopio', camera: 'Cámara', filters: 'Filtros', mount: 'Montura', guiding: 'Guiado', focuser: 'Enfocador', filterWheel: 'Rueda de filtros',
		processingEnvironment: 'Procesado y entorno', processing: 'Procesado', acquisition: 'Adquisición', place: 'Lugar', sky: 'Cielo', annualVisibility: 'Visibilidad anual', visibilityChart: 'Diagrama de visibilidad anual de', visibilityCaption: (days: number) => `${days} días al año por encima de +30° a las 00:00 UTC desde 41° N, 1,5° E.`, detailedVisibility: 'Ver la visibilidad completa', planFromLocation: 'Planificar desde mi ubicación', additionalVersions: 'Versiones adicionales', enlarge: 'Ampliar', enlargedImage: 'Imagen ampliada', closeImage: 'Cerrar la imagen ampliada', previousImage: 'Imagen anterior', nextImage: 'Imagen siguiente',
		languageSelector: 'Selecciona el idioma', backToCategory: (category: string) => `Volver a ${category}`, categoryDescription: (category: string) => `Fotografías de ${category.toLocaleLowerCase('es')} de mi galería de cielo profundo.`, previousObject: 'Objeto anterior', nextObject: 'Objeto siguiente', photoNavigation: 'Navegación entre objetos',
	},
	en: {
		siteDescription: 'A personal collection of deep-sky photographs.',
		homeSeoTitle: 'Deep-Sky Astrophotography by Juan José Romero',
		homeSeoDescription: 'Juan José Romero’s personal astrophotography gallery: nebulae, galaxies, star clusters and the Sun, with capture, equipment and processing details.',
		gallerySeoDescription: 'Juan José Romero’s deep-sky astrophotography gallery: nebulae, galaxies, star clusters and the Sun, with capture, equipment and processing details for every image.',
		equipmentSeoDescription: 'Juan José Romero’s astrophotography equipment: telescopes, cameras, filters, mount, guiding train and electronics, piece by piece.',
		homeIntro: 'A personal view of the deep sky through the astrophotography of Juan José Romero.',
		home: 'Home', catalogue: 'Gallery', articles: 'Articles', visibilityPlanner: 'Visibility', equipmentAnalyzer: 'Analyser', planning: 'Planning', captureSequencer: 'Capture', myNight: 'Your night', myEquipment: 'Equipment', siteMap: 'Discover the website', imageUse: 'Image use', all: 'All', backHome: 'Back to the home page', backCatalogue: 'Back to the gallery',
		explore: 'Explore the gallery', categoryNav: 'Filter by category', search: 'Search the gallery', searchPlaceholder: 'M 31, NGC 2237, …',
		order: 'Sort', recent: 'Date: newest', name: 'Name: A–Z', allConstellations: 'All', object: 'object', objects: 'objects', photographedObject: 'photographed object', photographedObjects: 'photographed objects',
		noResults: 'No objects match this search.', emptyCategory: 'There are no photographs in this category yet.',
		viewPhoto: 'View the details for', astroPhoto: 'Astronomical photograph of', constellation: 'Constellation', exposure: 'Exposure', includesProcess: 'Includes the post-processing workflow', featureLegend: 'Available indicators', processIndicator: 'Post-processing workflow', processTooltip: 'Diagram of the process followed in PixInsight.', visibilityIndicator: 'Annual visibility', visibilityTooltip: (period: string) => `Visibility throughout the year at 00:00 UTC. Above 30°: ${period}.`, homeVisibilityTooltip: 'Discover and compare many objects visible during the chosen week from central Catalonia.', homePlanningTooltip: 'Analyse one object over seven nights from the location you choose, always in UTC.', openDirect: 'Open directly', featurePreview: 'Enlarged resource preview',
		homeSessionPreparation: 'Prepare your session', homeSessionPreparationTooltip: 'Discover targets, check your equipment framing and plan the capture.',
		generalInfo: 'General information', photoNotebook: 'Photograph notebook', category: 'Category', date: 'Date', reprocessingDate: 'Reprocessing date', captureSessions: 'Capture sessions', capture: 'Capture', totalTime: 'Total time', subframes: 'Subframes', gainOffset: 'Gain / Offset', calibration: 'Calibration',
		equipment: 'Equipment', telescope: 'Telescope', camera: 'Camera', filters: 'Filters', mount: 'Mount', guiding: 'Guiding', focuser: 'Focuser', filterWheel: 'Filter wheel',
		processingEnvironment: 'Processing and environment', processing: 'Processing', acquisition: 'Acquisition', place: 'Location', sky: 'Sky', annualVisibility: 'Annual visibility', visibilityChart: 'Annual visibility chart for', visibilityCaption: (days: number) => `${days} days per year above +30° at 00:00 UTC from 41° N, 1.5° E.`, detailedVisibility: 'View complete visibility', planFromLocation: 'Plan from my location', additionalVersions: 'Additional versions', enlarge: 'Enlarge', enlargedImage: 'Enlarged image', closeImage: 'Close enlarged image', previousImage: 'Previous image', nextImage: 'Next image',
		languageSelector: 'Select language', backToCategory: (category: string) => `Back to ${category}`, categoryDescription: (category: string) => `Photographs of ${category.toLocaleLowerCase('en')} from my deep-sky gallery.`, previousObject: 'Previous object', nextObject: 'Next object', photoNavigation: 'Object navigation',
	},
} as const;

export const sessionPreparationCopy = {
	ca: { eyebrow: 'Recorregut de preparació', title: 'Prepara la teva sessió', intro: 'Cinc eines relacionades, però independents. Pots començar per qualsevol punt segons el que necessitis.', start: 'Pots començar per qualsevol eina', visibility: 'Descobreix objectius', visibilityHelp: 'Compara què pots fotografiar durant una setmana des de la ubicació de referència.', analyser: 'Comprova el teu equip', analyserHelp: 'Calcula el camp de visió i comprova com encaixa un objecte en el teu enquadrament.', planning: 'Planifica la captura', planningHelp: 'Estudia un objecte durant set nits des de la ubicació que triïs.', capture: 'Seqüencia la captura', captureHelp: 'Converteix el temps disponible en lights, filtres, dithers i autofocus.', openVisibility: 'Obre l’eina Visibilitat', openAnalyser: 'Obre l’eina Analitzador d’equip', openPlanning: 'Obre l’eina Planificació', openCapture: 'Obre el Seqüenciador de captura', returnToSession: 'Torna a Prepara la teva sessió', openSession: 'Prepara la teva sessió', returnToVisibility: 'Torna a Visibilitat' },
	es: { eyebrow: 'Recorrido de preparación', title: 'Prepara tu sesión', intro: 'Cinco herramientas relacionadas, pero independientes. Puedes comenzar por cualquier punto según lo que necesites.', start: 'Puedes comenzar por cualquier herramienta', visibility: 'Descubre objetivos', visibilityHelp: 'Compara qué puedes fotografiar durante una semana desde la ubicación de referencia.', analyser: 'Comprueba tu equipo', analyserHelp: 'Calcula el campo de visión y comprueba cómo encaja un objeto en tu encuadre.', planning: 'Planifica la captura', planningHelp: 'Estudia un objeto durante siete noches desde la ubicación que elijas.', capture: 'Secuencia la captura', captureHelp: 'Convierte el tiempo disponible en lights, filtros, dithers y autofocus.', openVisibility: 'Abrir herramienta Visibilidad', openAnalyser: 'Abrir herramienta Analizador de equipo', openPlanning: 'Abrir herramienta Planificación', openCapture: 'Abrir Secuenciador de captura', returnToSession: 'Volver a Prepara tu sesión', openSession: 'Prepara tu sesión', returnToVisibility: 'Volver a Visibilidad' },
	en: { eyebrow: 'Preparation path', title: 'Prepare your session', intro: 'Five related but independent tools. Start at whichever point matches what you need.', start: 'You can start with any tool', visibility: 'Discover targets', visibilityHelp: 'Compare what you can photograph during a week from the reference location.', analyser: 'Check your equipment', analyserHelp: 'Calculate the field of view and see how a target fits within your frame.', planning: 'Plan the capture', planningHelp: 'Study one target over seven nights from a location of your choice.', capture: 'Sequence the capture', captureHelp: 'Turn the available time into lights, filters, dithers and autofocus runs.', openVisibility: 'Open Visibility tool', openAnalyser: 'Open Equipment analyser', openPlanning: 'Open Planning tool', openCapture: 'Open Capture sequencer', returnToSession: 'Back to Prepare your session', openSession: 'Prepare your session', returnToVisibility: 'Back to Visibility' },
} as const;

export const localeFor = (lang: Lang) => ({ ca: 'ca-ES', es: 'es-ES', en: 'en-GB' })[lang];
export const normalizeBase = (base = '/') => {
	const withLeadingSlash = base.startsWith('/') ? base : `/${base}`;
	return withLeadingSlash.endsWith('/') ? withLeadingSlash : `${withLeadingSlash}/`;
};
export const withBase = (path: string, base = '/') => `${normalizeBase(base)}${path.replace(/^\/+/, '')}`;
const pageHref = (path: string, base = '/') => {
	const href = withBase(path, base);
	return href.endsWith('/') ? href : `${href}/`;
};
export const homeHref = (lang: Lang, base = '/') => lang === 'ca' ? normalizeBase(base) : withBase(`${lang}/`, base);
export const galleryHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('galeria', base) : pageHref(`${lang}/${lang === 'en' ? 'gallery' : 'galeria'}`, base);
export const equipmentHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('equip', base) : pageHref(`${lang}/${lang === 'en' ? 'equipment' : 'equipo'}`, base);
export const articlesHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('articles', base) : pageHref(`${lang}/${lang === 'en' ? 'articles' : 'articulos'}`, base);
export const visibilityHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('visibilitat', base) : pageHref(`${lang}/${lang === 'en' ? 'visibility' : 'visibilidad'}`, base);
export const moonHref = (lang: Lang, base = '/') => pageHref({ ca: 'lluna', es: 'es/luna', en: 'en/moon' }[lang], base);
export const moonAnnualTitles = { ca: 'Vista anual de la Lluna', es: 'Vista anual de la Luna', en: 'Annual Moon view' };
export const moonAnnualHref = (lang: Lang, base = '/') => `${moonHref(lang, base)}${lang === 'en' ? 'annual' : 'anual'}/`;
export const moonGuideHref = (lang: Lang, base = '/') => `${moonHref(lang, base)}${lang === 'en' ? 'guide' : 'guia'}/`;
export const moonTitles = { ca: 'Lluna', es: 'Luna', en: 'Moon' };
export const planningHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('planificacio', base) : pageHref(`${lang}/${lang === 'en' ? 'planning' : 'planificacion'}`, base);
export const captureSequencerHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('sequenciador-captura', base) : pageHref(`${lang}/${lang === 'en' ? 'capture-sequencer' : 'secuenciador-captura'}`, base);
export const captureSequencerGuideHref = (lang: Lang, base = '/') => lang === 'ca'
	? pageHref('sequenciador-captura/guia', base)
	: pageHref(`${lang}/${lang === 'en' ? 'capture-sequencer/guide' : 'secuenciador-captura/guia'}`, base);
export const myNightHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('la-meva-nit', base) : pageHref(`${lang}/${lang === 'en' ? 'my-night' : 'mi-noche'}`, base);
export const myNightGuideHref = (lang: Lang, base = '/') => lang === 'ca'
	? pageHref('la-meva-nit/guia', base)
	: pageHref(`${lang}/${lang === 'en' ? 'my-night/guide' : 'mi-noche/guia'}`, base);
export const sessionPreparationHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('prepara-la-sessio', base) : pageHref(`${lang}/${lang === 'en' ? 'prepare-your-session' : 'prepara-tu-sesion'}`, base);
export const siteMapHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('mapa-web', base) : pageHref(`${lang}/${lang === 'en' ? 'site-map' : 'mapa-web'}`, base);
export const imageUseHref = (lang: Lang, base = '/') => lang === 'ca' ? pageHref('us-de-les-imatges', base) : pageHref(lang === 'en' ? 'en/image-use' : 'es/uso-de-las-imagenes', base);
export const planningGuideHref = (lang: Lang, base = '/') => lang === 'ca'
	? pageHref('planificacio/guia', base)
	: pageHref(`${lang}/${lang === 'en' ? 'planning/guide' : 'planificacion/guia'}`, base);
export const visibilityGuideHref = (lang: Lang, base = '/') => lang === 'ca'
	? pageHref('visibilitat/guia', base)
	: lang === 'es' ? pageHref('es/visibilidad/guia', base) : pageHref('en/visibility/guide', base);
export const equipmentAnalyzerHref = (lang: Lang, base = '/') => lang === 'ca'
	? pageHref('laboratori/analitzador-equip', base)
	: lang === 'es' ? pageHref('es/laboratorio/analizador-equipo', base) : pageHref('en/lab/equipment-analyser', base);
export const equipmentAnalyzerGuideHref = (lang: Lang, base = '/') => lang === 'ca'
	? pageHref('laboratori/analitzador-equip/guia', base)
	: lang === 'es' ? pageHref('es/laboratorio/analizador-equipo/guia', base) : pageHref('en/lab/equipment-analyser/guide', base);
export const articleHref = (lang: Lang, slug: string, base = '/') => pageHref(`${lang === 'ca' ? 'articles' : `${lang}/${lang === 'en' ? 'articles' : 'articulos'}`}/${slug}`, base);
export const photoHref = (lang: Lang, id: string, base = '/') => lang === 'ca' ? pageHref(`foto/${id}`, base) : pageHref(`${lang}/${lang === 'en' ? 'photo' : 'foto'}/${id}`, base);
export const categoryHref = (lang: Lang, key: CategoryKey, base = '/') => {
	const category = categories.find((item) => item.key === key)!;
	const segment = lang === 'en' ? 'category' : 'categoria';
	return lang === 'ca' ? pageHref(`${segment}/${category.slugs.ca}`, base) : pageHref(`${lang}/${segment}/${category.slugs[lang]}`, base);
};
export const categoryByValue = (value: string) => categories.find((item) => item.value === value)!;

export const languageLinks = {
	home: (base = '/') => ({ ca: homeHref('ca', base), es: homeHref('es', base), en: homeHref('en', base) }),
	gallery: (base = '/') => ({ ca: galleryHref('ca', base), es: galleryHref('es', base), en: galleryHref('en', base) }),
	equipment: (base = '/') => ({ ca: equipmentHref('ca', base), es: equipmentHref('es', base), en: equipmentHref('en', base) }),
	articles: (base = '/') => ({ ca: articlesHref('ca', base), es: articlesHref('es', base), en: articlesHref('en', base) }),
	visibility: (base = '/') => ({ ca: visibilityHref('ca', base), es: visibilityHref('es', base), en: visibilityHref('en', base) }),
	moon: (base = '/') => ({ ca: moonHref('ca', base), es: moonHref('es', base), en: moonHref('en', base) }),
	moonAnnual: (base = '/') => ({ ca: moonAnnualHref('ca', base), es: moonAnnualHref('es', base), en: moonAnnualHref('en', base) }),
	moonGuide: (base = '/') => ({ ca: moonGuideHref('ca', base), es: moonGuideHref('es', base), en: moonGuideHref('en', base) }),
	planning: (base = '/') => ({ ca: planningHref('ca', base), es: planningHref('es', base), en: planningHref('en', base) }),
	captureSequencer: (base = '/') => ({ ca: captureSequencerHref('ca', base), es: captureSequencerHref('es', base), en: captureSequencerHref('en', base) }),
	captureSequencerGuide: (base = '/') => ({ ca: captureSequencerGuideHref('ca', base), es: captureSequencerGuideHref('es', base), en: captureSequencerGuideHref('en', base) }),
	myNight: (base = '/') => ({ ca: myNightHref('ca', base), es: myNightHref('es', base), en: myNightHref('en', base) }),
	myNightGuide: (base = '/') => ({ ca: myNightGuideHref('ca', base), es: myNightGuideHref('es', base), en: myNightGuideHref('en', base) }),
	sessionPreparation: (base = '/') => ({ ca: sessionPreparationHref('ca', base), es: sessionPreparationHref('es', base), en: sessionPreparationHref('en', base) }),
	siteMap: (base = '/') => ({ ca: siteMapHref('ca', base), es: siteMapHref('es', base), en: siteMapHref('en', base) }),
	imageUse: (base = '/') => ({ ca: imageUseHref('ca', base), es: imageUseHref('es', base), en: imageUseHref('en', base) }),
	planningGuide: (base = '/') => ({ ca: planningGuideHref('ca', base), es: planningGuideHref('es', base), en: planningGuideHref('en', base) }),
	equipmentAnalyzer: (base = '/') => ({ ca: equipmentAnalyzerHref('ca', base), es: equipmentAnalyzerHref('es', base), en: equipmentAnalyzerHref('en', base) }),
	equipmentAnalyzerGuide: (base = '/') => ({ ca: equipmentAnalyzerGuideHref('ca', base), es: equipmentAnalyzerGuideHref('es', base), en: equipmentAnalyzerGuideHref('en', base) }),
	visibilityGuide: (base = '/') => ({ ca: visibilityGuideHref('ca', base), es: visibilityGuideHref('es', base), en: visibilityGuideHref('en', base) }),
	category: (key: CategoryKey, base = '/') => ({ ca: categoryHref('ca', key, base), es: categoryHref('es', key, base), en: categoryHref('en', key, base) }),
	photo: (id: string, base = '/') => ({ ca: photoHref('ca', id, base), es: photoHref('es', id, base), en: photoHref('en', id, base) }),
};

/** Metadatos de búsqueda independientes de los nombres del menú y de la interfaz. */
export type LocalizedSeo = Record<Lang, { title: string; description: string }>;

export const toolSeo = {
	visibility: {
		ca: { title: 'Objectes de cel profund visibles aquesta setmana', description: 'Compara l’altura i les hores de visibilitat dels objectes de cel profund des del centre de Catalunya. Consulta els gràfics nocturns i anuals.' },
		es: { title: 'Qué fotografiar esta semana desde Cataluña', description: 'Compara la altura y las horas de visibilidad de los objetos de cielo profundo desde el centro de Cataluña. Consulta las gráficas nocturnas y anuales.' },
		en: { title: 'Deep-sky targets visible this week in Catalonia', description: 'Compare the altitude and visibility of deep-sky targets from central Catalonia. Explore nightly and annual charts to decide what to photograph.' },
	},
	visibilityGuide: {
		ca: { title: 'Com llegir els gràfics de visibilitat del cel', description: 'Aprèn a triar la setmana i la constel·lació, a interpretar l’altura dels objectes i a distingir l’hora local de l’hora UTC als gràfics.' },
		es: { title: 'Cómo leer las gráficas de visibilidad del cielo', description: 'Aprende a elegir semana y constelación, interpretar la altura de los objetos y distinguir la hora local de la hora UTC en las gráficas.' },
		en: { title: 'How to read deep-sky visibility charts', description: 'Choose a week and constellation, read the altitude curves and see when the visibility charts use local time or UTC.' },
	},
	planning: {
		ca: { title: 'Planificador d’astrofotografia per a 7 nits', description: 'Tria un objecte i una ubicació. Compara set nits segons l’altura de l’objecte, les hores útils i la presència de la Lluna.' },
		es: { title: 'Planificador de astrofotografía para 7 noches', description: 'Elige un objeto y una ubicación. Compara siete noches según la altura del objeto, las horas útiles de captura y la presencia de la Luna.' },
		en: { title: 'Seven-night astrophotography planner', description: 'Choose a target and observing location. Compare its altitude, available imaging time and moonlight across seven nights.' },
	},
	planningGuide: {
		ca: { title: 'Com triar la millor nit per fotografiar un objecte', description: 'Guia del planificador per cercar un objecte, fixar l’altura mínima, comparar el temps sense Lluna i comprovar l’enquadrament.' },
		es: { title: 'Cómo elegir la mejor noche de astrofotografía', description: 'Guía del planificador para buscar un objeto, fijar la altura mínima, comparar el tiempo sin Luna y comprobar el encuadre.' },
		en: { title: 'How to choose the best night to image a target', description: 'Learn how to find a target in the planner, set its minimum altitude, compare moonless imaging time and check the framing.' },
	},
	moon: {
		ca: { title: 'Fase i trajectòria de la Lluna des d’on observes', description: 'Consulta la fase, la il·luminació i l’altura de la Lluna durant cinc setmanes des de la teva ubicació. Tria una nit per veure’n la trajectòria.' },
		es: { title: 'Fase y trayectoria lunar desde tu ubicación', description: 'Consulta la fase, la iluminación y la altura de la Luna durante cinco semanas desde tu ubicación. Elige una noche para ver su trayectoria.' },
		en: { title: 'Moon phase and path from your location', description: 'Explore five weeks of lunar phases and illumination at your location. Select a night to see how high the Moon rises and when it sets.' },
	},
	moonGuide: {
		ca: { title: 'Com trobar hores de foscor sense Lluna', description: 'Interpreta les barres d’il·luminació lunar i la corba d’altura en UTC per trobar quan la Lluna és sota l’horitzó durant la nit astronòmica.' },
		es: { title: 'Cómo encontrar horas de oscuridad sin Luna', description: 'Interpreta las barras de iluminación lunar y la curva de altura en UTC para localizar los tramos de noche astronómica con la Luna bajo el horizonte.' },
		en: { title: 'How to find moonless hours for astrophotography', description: 'Read the lunar illumination bars and the altitude chart in UTC to find when the Moon is below the horizon during astronomical darkness.' },
	},
	equipmentAnalyzer: {
		ca: { title: 'Calculadora de camp de visió i escala de píxel', description: 'Calcula el camp de visió i els segons d’arc per píxel del telescopi i la càmera. Comprova l’enquadrament i avalua el mostreig i el guiatge.' },
		es: { title: 'Calculadora de campo de visión y escala de píxel', description: 'Calcula el campo de visión y los segundos de arco por píxel de tu telescopio y cámara. Comprueba el encuadre y evalúa el muestreo y el guiado.' },
		en: { title: 'Telescope field of view and pixel scale calculator', description: 'Calculate field of view and arcseconds per pixel for your telescope and camera. Check target framing, image sampling and guiding scale.' },
	},
	equipmentAnalyzerGuide: {
		ca: { title: 'Guia de mostreig i enquadrament en astrofotografia', description: 'Aprèn a interpretar l’escala de píxel, la relació entre el mostreig i el seeing, el camp de visió i l’escala de guiatge del teu equip.' },
		es: { title: 'Guía de muestreo y encuadre en astrofotografía', description: 'Aprende a interpretar la escala de píxel, la relación entre el muestreo y el seeing, el campo de visión y la escala de guiado de tu equipo.' },
		en: { title: 'Understanding image sampling and field of view', description: 'Learn how telescope focal length and camera pixel size affect framing and sampling, and how to interpret seeing and guiding scale in the analyser.' },
	},
	captureSequencer: {
		ca: { title: 'Calculadora de seqüències d’astrofotografia', description: 'Calcula quantes preses caben a la sessió o quan acaba una seqüència de NINA. Inclou el temps d’enfocament, de dither i de canvi de filtre.' },
		es: { title: 'Calculadora de secuencias de astrofotografía', description: 'Calcula cuántas tomas caben en la sesión o a qué hora termina una secuencia de NINA. Incluye tiempos de enfoque, dithering y cambios de filtro.' },
		en: { title: 'Astrophotography capture sequence calculator', description: 'Find how many exposures fit your session or when a NINA sequence will finish. Account for autofocus, dithering and filter changes.' },
	},
	captureSequencerGuide: {
		ca: { title: 'Guia de temps de captura i seqüències de NINA', description: 'Configura iteracions, filtres i temps entre preses. Aprèn a distingir la integració efectiva de la durada total en els dos modes de captura.' },
		es: { title: 'Guía de tiempos de captura y secuencias de NINA', description: 'Configura iteraciones, filtros y tiempos entre tomas. Aprende a distinguir la integración efectiva de la duración total en los dos modos de captura.' },
		en: { title: 'Guide to exposure timing and NINA sequences', description: 'Set iterations, filters and time between exposures. Learn how the sequencer calculates total integration, elapsed time and the end of your session.' },
	},
	myNight: {
		ca: { title: 'Pla de captura de diversos objectes en una nit', description: 'Organitza fins a quatre objectes segons l’altura, el temps disponible i la Lluna. Ajusta la durada de cada filtre i recalcula el pla de la nit.' },
		es: { title: 'Plan de captura de varios objetos por noche', description: 'Organiza hasta cuatro objetos según su altura, el tiempo disponible y la Luna. Ajusta la duración de cada filtro y recalcula el plan de la noche.' },
		en: { title: 'Multi-target astrophotography night planner', description: 'Schedule up to four targets in one night based on altitude, available time and moonlight. Adjust the time per filter and recalculate your plan.' },
	},
	myNightGuide: {
		ca: { title: 'Com repartir la nit entre objectes i filtres', description: 'Guia de La teva nit per triar objectes, interpretar l’ordre de captura i ajustar els minuts per filtre abans de recalcular el pla.' },
		es: { title: 'Cómo repartir la noche entre objetos y filtros', description: 'Guía de Tu noche para elegir objetos, interpretar el orden de captura y ajustar los minutos por filtro antes de recalcular el plan.' },
		en: { title: 'How to split imaging time across targets', description: 'Learn how Your night orders targets, how to set the time for each filter and what happens to fixed time slots when you recalculate.' },
	},
	sessionPreparation: {
		ca: { title: 'Eines per preparar una sessió d’astrofotografia', description: 'Tria què fotografiar, consulta la Lluna, comprova el camp de visió i planifica les exposicions amb les eines de DeepSkyAstro.' },
		es: { title: 'Herramientas para planificar tu astrofotografía', description: 'Elige qué fotografiar, consulta la Luna, comprueba el campo de visión y planifica las exposiciones de tu sesión con las herramientas de DeepSkyAstro.' },
		en: { title: 'Tools for planning an astrophotography session', description: 'Find a visible target, check the Moon, test the framing for your telescope and camera, and plan your exposures with DeepSkyAstro’s tools.' },
	},
} satisfies Record<string, LocalizedSeo>;

export const relatedResourcesLabel = { ca: 'Recursos relacionats', es: 'Recursos relacionados', en: 'Related resources' };
export const englishVisibilitySettings = 'The English tool uses a minimum of 4 hours above 30° and charts the fourth night of the selected period. The altitude, duration and night selectors are available in Catalan and Spanish.';
export const solarGalleryLabel = { ca: 'Galeria de fotografies del Sol', es: 'Galería de fotografías del Sol', en: 'Solar photography gallery' };
export const visibilityGuideLink = {
	ca: { label: 'Com funciona Visibilitat', tooltip: 'Guia per interpretar les gràfiques i planificar una nit' },
	es: { label: 'Cómo funciona Visibilidad', tooltip: 'Guía para interpretar las gráficas y planificar una noche' },
	en: { label: 'How Visibility works', tooltip: 'Guide to reading the charts and planning a night' },
};
