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
		visibilitySeoDescription: 'Quins objectes de cel profund es poden fotografiar aquesta setmana des del centre de Catalunya: alçada, períodes de visibilitat i gràfics anuals de cada objecte.',
		equipmentSeoDescription: 'L’equip d’astrofotografia de Juan José Romero: telescopis, càmeres, filtres, muntura, tren de guiatge i electrònica, peça a peça.',
		homeIntro: 'Una mirada al cel profund a través de l’astrofotografia de Juan José Romero.',
		home: 'Inici', catalogue: 'Galeria', articles: 'Articles', visibilityPlanner: 'Visibilitat', equipmentAnalyzer: 'Analitzador', planning: 'Planificació', captureSequencer: 'Captura', myNight: 'La meva nit', myEquipment: 'El meu equip', siteMap: 'Descobreix la web', imageUse: 'Ús de les imatges', all: 'Tots', backHome: 'Tornar a la portada', backCatalogue: 'Tornar a la galeria',
		explore: 'Explora la galeria', categoryNav: 'Filtra per categoria', search: 'Cerca a la galeria', searchPlaceholder: 'M 31, NGC 2237, …',
		order: 'Ordena', recent: 'Data: recents', name: 'Nom: A–Z', allConstellations: 'Totes', object: 'objecte', objects: 'objectes', photographedObject: 'objecte fotografiat', photographedObjects: 'objectes fotografiats',
		noResults: "No s'ha trobat cap objecte amb aquesta cerca.", emptyCategory: 'Encara no hi ha cap fotografia en aquesta categoria.',
		viewPhoto: 'Veure la fitxa de', astroPhoto: 'Fotografia astronòmica de', constellation: 'Constel·lació', exposure: 'Exposició', includesProcess: 'Inclou el flux de postprocessament', featureLegend: 'Indicadors disponibles', processIndicator: 'Flux de postprocessament', processTooltip: 'Diagrama del procés seguit a PixInsight.', visibilityIndicator: 'Visibilitat anual', visibilityTooltip: (period: string) => `Visibilitat al llarg de l’any a les 00:00 UTC. Per sobre de 30°: ${period}.`, homeVisibilityTooltip: 'Descobreix i compara molts objectes visibles durant la setmana escollida des del centre de Catalunya.', homePlanningTooltip: 'Analitza un únic objecte durant set nits des de la ubicació que triïs, sempre en UTC.', openDirect: 'Obrir directament', featurePreview: 'Vista ampliada del recurs',
		homeSessionPreparation: 'Prepara la sessió', homeSessionPreparationTooltip: 'Descobreix objectius, comprova l’enquadrament del teu equip i planifica la captura.',
		generalInfo: 'Informació general', photoNotebook: 'Quadern de la fotografia', category: 'Categoria', date: 'Data', captureSessions: 'Sessions de captura', capture: 'Captura', totalTime: 'Temps total', subframes: 'Subframes', gainOffset: 'Guany / Offset', calibration: 'Calibratge',
		equipment: 'Equip', telescope: 'Telescopi', camera: 'Càmera', filters: 'Filtres', mount: 'Muntura', guiding: 'Guiat', focuser: 'Enfocador', filterWheel: 'Roda de filtres',
		processingEnvironment: 'Processat i entorn', processing: 'Processat', acquisition: 'Adquisició', place: 'Lloc', sky: 'Cel', annualVisibility: 'Visibilitat anual', visibilityChart: 'Diagrama de visibilitat anual de', visibilityCaption: (days: number) => `${days} dies l’any per sobre de +30° a les 00:00 UTC des de 41° N, 1,5° E.`, detailedVisibility: 'Veure la visibilitat completa', planFromLocation: 'Planificar des de la meva ubicació', additionalVersions: 'Versions addicionals', enlarge: 'Ampliar', enlargedImage: 'Imatge ampliada', closeImage: 'Tancar la imatge ampliada', previousImage: 'Imatge anterior', nextImage: 'Imatge següent',
		languageSelector: 'Selecciona l’idioma', backToCategory: (category: string) => `Tornar a ${category}`, categoryDescription: (category: string) => `Fotografies de ${category.toLocaleLowerCase('ca')} de la meva galeria de cel profund.`, previousObject: 'Objecte anterior', nextObject: 'Objecte següent', photoNavigation: 'Navegació entre objectes',
	},
	es: {
		siteDescription: 'Una colección personal de fotografías de cielo profundo.',
		homeSeoTitle: 'Astrofotografía de cielo profundo de Juan José Romero',
		homeSeoDescription: 'Galería personal de astrofotografía de Juan José Romero: nebulosas, galaxias, cúmulos estelares y el Sol, con datos de captura, equipo y procesado.',
		gallerySeoDescription: 'Galería de astrofotografía de cielo profundo de Juan José Romero: nebulosas, galaxias, cúmulos estelares y el Sol, con datos de captura, equipo y procesado de cada imagen.',
		visibilitySeoDescription: 'Qué objetos de cielo profundo se pueden fotografiar esta semana desde el centro de Cataluña: altura, periodos de visibilidad y gráficos anuales de cada objeto.',
		equipmentSeoDescription: 'El equipo de astrofotografía de Juan José Romero: telescopios, cámaras, filtros, montura, tren de guiado y electrónica, pieza a pieza.',
		homeIntro: 'Una mirada al cielo profundo a través de la astrofotografía de Juan José Romero.',
		home: 'Inicio', catalogue: 'Galería', articles: 'Artículos', visibilityPlanner: 'Visibilidad', equipmentAnalyzer: 'Analizador', planning: 'Planificación', captureSequencer: 'Captura', myNight: 'Mi noche', myEquipment: 'Mi equipo', siteMap: 'Descubre la web', imageUse: 'Uso de las imágenes', all: 'Todas', backHome: 'Volver a la portada', backCatalogue: 'Volver a la galería',
		explore: 'Explora la galería', categoryNav: 'Filtrar por categoría', search: 'Buscar en la galería', searchPlaceholder: 'M 31, NGC 2237, …',
		order: 'Ordenar', recent: 'Fecha: recientes', name: 'Nombre: A–Z', allConstellations: 'Todas', object: 'objeto', objects: 'objetos', photographedObject: 'objeto fotografiado', photographedObjects: 'objetos fotografiados',
		noResults: 'No se ha encontrado ningún objeto con esta búsqueda.', emptyCategory: 'Todavía no hay ninguna fotografía en esta categoría.',
		viewPhoto: 'Ver la ficha de', astroPhoto: 'Fotografía astronómica de', constellation: 'Constelación', exposure: 'Exposición', includesProcess: 'Incluye el flujo de posprocesado', featureLegend: 'Indicadores disponibles', processIndicator: 'Flujo de posprocesado', processTooltip: 'Diagrama del proceso seguido en PixInsight.', visibilityIndicator: 'Visibilidad anual', visibilityTooltip: (period: string) => `Visibilidad a lo largo del año a las 00:00 UTC. Por encima de 30°: ${period}.`, homeVisibilityTooltip: 'Descubre y compara muchos objetos visibles durante la semana elegida desde el centro de Cataluña.', homePlanningTooltip: 'Analiza un único objeto durante siete noches desde la ubicación que elijas, siempre en UTC.', openDirect: 'Abrir directamente', featurePreview: 'Vista ampliada del recurso',
		homeSessionPreparation: 'Prepara tu sesión', homeSessionPreparationTooltip: 'Descubre objetivos, comprueba el encuadre de tu equipo y planifica la captura.',
		generalInfo: 'Información general', photoNotebook: 'Cuaderno de la fotografía', category: 'Categoría', date: 'Fecha', captureSessions: 'Sesiones de captura', capture: 'Captura', totalTime: 'Tiempo total', subframes: 'Subframes', gainOffset: 'Ganancia / Offset', calibration: 'Calibración',
		equipment: 'Equipo', telescope: 'Telescopio', camera: 'Cámara', filters: 'Filtros', mount: 'Montura', guiding: 'Guiado', focuser: 'Enfocador', filterWheel: 'Rueda de filtros',
		processingEnvironment: 'Procesado y entorno', processing: 'Procesado', acquisition: 'Adquisición', place: 'Lugar', sky: 'Cielo', annualVisibility: 'Visibilidad anual', visibilityChart: 'Diagrama de visibilidad anual de', visibilityCaption: (days: number) => `${days} días al año por encima de +30° a las 00:00 UTC desde 41° N, 1,5° E.`, detailedVisibility: 'Ver la visibilidad completa', planFromLocation: 'Planificar desde mi ubicación', additionalVersions: 'Versiones adicionales', enlarge: 'Ampliar', enlargedImage: 'Imagen ampliada', closeImage: 'Cerrar la imagen ampliada', previousImage: 'Imagen anterior', nextImage: 'Imagen siguiente',
		languageSelector: 'Selecciona el idioma', backToCategory: (category: string) => `Volver a ${category}`, categoryDescription: (category: string) => `Fotografías de ${category.toLocaleLowerCase('es')} de mi galería de cielo profundo.`, previousObject: 'Objeto anterior', nextObject: 'Objeto siguiente', photoNavigation: 'Navegación entre objetos',
	},
	en: {
		siteDescription: 'A personal collection of deep-sky photographs.',
		homeSeoTitle: 'Deep-Sky Astrophotography by Juan José Romero',
		homeSeoDescription: 'Juan José Romero’s personal astrophotography gallery: nebulae, galaxies, star clusters and the Sun, with capture, equipment and processing details.',
		gallerySeoDescription: 'Juan José Romero’s deep-sky astrophotography gallery: nebulae, galaxies, star clusters and the Sun, with capture, equipment and processing details for every image.',
		visibilitySeoDescription: 'Which deep-sky objects can be photographed this week from central Catalonia: altitude, visibility periods and yearly charts for each object.',
		equipmentSeoDescription: 'Juan José Romero’s astrophotography equipment: telescopes, cameras, filters, mount, guiding train and electronics, piece by piece.',
		homeIntro: 'A personal view of the deep sky through the astrophotography of Juan José Romero.',
		home: 'Home', catalogue: 'Gallery', articles: 'Articles', visibilityPlanner: 'Visibility', equipmentAnalyzer: 'Analyser', planning: 'Planning', captureSequencer: 'Capture', myNight: 'My night', myEquipment: 'My equipment', siteMap: 'Discover the website', imageUse: 'Image use', all: 'All', backHome: 'Back to the home page', backCatalogue: 'Back to the gallery',
		explore: 'Explore the gallery', categoryNav: 'Filter by category', search: 'Search the gallery', searchPlaceholder: 'M 31, NGC 2237, …',
		order: 'Sort', recent: 'Date: newest', name: 'Name: A–Z', allConstellations: 'All', object: 'object', objects: 'objects', photographedObject: 'photographed object', photographedObjects: 'photographed objects',
		noResults: 'No objects match this search.', emptyCategory: 'There are no photographs in this category yet.',
		viewPhoto: 'View the details for', astroPhoto: 'Astronomical photograph of', constellation: 'Constellation', exposure: 'Exposure', includesProcess: 'Includes the post-processing workflow', featureLegend: 'Available indicators', processIndicator: 'Post-processing workflow', processTooltip: 'Diagram of the process followed in PixInsight.', visibilityIndicator: 'Annual visibility', visibilityTooltip: (period: string) => `Visibility throughout the year at 00:00 UTC. Above 30°: ${period}.`, homeVisibilityTooltip: 'Discover and compare many objects visible during the chosen week from central Catalonia.', homePlanningTooltip: 'Analyse one object over seven nights from the location you choose, always in UTC.', openDirect: 'Open directly', featurePreview: 'Enlarged resource preview',
		homeSessionPreparation: 'Prepare your session', homeSessionPreparationTooltip: 'Discover targets, check your equipment framing and plan the capture.',
		generalInfo: 'General information', photoNotebook: 'Photograph notebook', category: 'Category', date: 'Date', captureSessions: 'Capture sessions', capture: 'Capture', totalTime: 'Total time', subframes: 'Subframes', gainOffset: 'Gain / Offset', calibration: 'Calibration',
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
