import type { LocalizedSeo } from '../i18n';

// Solo para el <head>. El título editorial, el resumen, la firma y el texto siguen en las colecciones.
export const articleSeo: Partial<Record<string, LocalizedSeo>> = {
	'apilat-amb-pixinsight': {
		ca: { title: 'Com apilar imatges amb WBPP a PixInsight', description: 'Segueix el procés de calibratge, registre i apilat amb WBPP a PixInsight, des de les carpetes de la nebulosa Roseta fins als fitxers finals.' },
		es: { title: 'Cómo apilar imágenes con WBPP en PixInsight', description: 'Aprende a calibrar, registrar y apilar imágenes con WBPP en PixInsight, desde las carpetas de la nebulosa Roseta hasta los archivos finales.' },
		en: { title: 'How to stack images in PixInsight with WBPP', description: 'Follow a Rosette Nebula example through calibration, registration and stacking in PixInsight. See how to organise files and configure the WBPP pipeline.' },
	},
	'astrofotografia-multisessio': {
		ca: { title: 'Astrofotografia multisessió amb NINA i WBPP', description: 'Organitza les preses de diverses nits, configura els noms de fitxer a NINA i agrupa les imatges per filtre i sessió a WBPP amb l’exemple de M 81 i M 82.' },
		es: { title: 'Astrofotografía multisesión con NINA y WBPP', description: 'Organiza las tomas de M 81 y M 82 de varias noches, configura los nombres de archivo en NINA y agrupa las imágenes por filtro y sesión en WBPP.' },
		en: { title: 'Multi-session astrophotography with NINA and WBPP', description: 'Organise files from several nights, set naming patterns in NINA and group frames by filter and session in WBPP using M 81 and M 82 as an example.' },
	},
	'fitxers-de-correccio': {
		ca: { title: 'Bias, darks, flats i dark flats en astrofotografia', description: 'Què corregeix cada tipus de presa de calibratge? Compara bias, darks, flats i dark flats, com es capturen i com es creen els fitxers mestres.' },
		es: { title: 'Bias, darks, flats y dark flats en astrofotografía', description: '¿Qué corrige cada toma de calibración? Compara bias, darks, flats y dark flats, aprende a capturarlos y a crear los archivos maestros.' },
		en: { title: 'How to take bias, dark, flat and dark flat frames', description: 'Compare four types of calibration frames in astrophotography. See what each corrects, how to capture it and how to create master frames.' },
	},
	'iniciacio-astrofotografia': {
		ca: { title: 'Com començar en astrofotografia amb telescopi', description: 'Prepara la primera sessió d’astrofotografia. Repassa l’equip, l’equilibratge de la muntura, la posada en estació, el guiatge i l’enfocament.' },
		es: { title: 'Cómo empezar en astrofotografía con telescopio', description: 'Prepara tu primera sesión de astrofotografía. Repasa el equipo, el equilibrado de la montura, la puesta en estación, el guiado y el enfoque.' },
		en: { title: 'Getting started with telescope astrophotography', description: 'Prepare for your first imaging session. Set up and balance the mount, align it with the celestial pole, then work through guiding, focus and capture.' },
	},
	'mapejant-sol-amb-pixinsight': {
		ca: { title: 'Com situar les regions solars actives a PixInsight', description: 'Aprèn a dibuixar una graella de coordenades heliogràfiques i a alinear-la amb una fotografia del Sol a PixInsight per localitzar les regions actives.' },
		es: { title: 'Cómo situar regiones solares activas en PixInsight', description: 'Aprende a dibujar una rejilla de coordenadas heliográficas y a alinearla con una fotografía del Sol en PixInsight para localizar las regiones activas.' },
		en: { title: 'How to map solar active regions in PixInsight', description: 'Draw a heliographic coordinate grid, align it with a photograph of the Sun in PixInsight and use solar reference maps to identify active regions.' },
	},
	'mascares-a-pixinsight': {
		ca: { title: 'Com crear màscares a PixInsight pas a pas', description: 'Crea màscares de luminància, d’estrelles i de color a PixInsight amb exemples de M 31 i M 8. Aprèn quan fer servir StarMask, GAME i ColorMask.' },
		es: { title: 'Cómo crear máscaras en PixInsight paso a paso', description: 'Crea máscaras de luminancia, estrellas y color en PixInsight con ejemplos de M 31 y M 8. Aprende cuándo usar StarMask, GAME y ColorMask.' },
		en: { title: 'How to create masks in PixInsight step by step', description: 'Create luminance, star and colour masks in PixInsight with examples from M 31 and M 8. Learn when to use StarMask, GAME and ColorMask.' },
	},
	'pixinsight-fase-lineal': {
		ca: { title: 'Processament lineal a PixInsight pas a pas', description: 'Segueix el flux de processament lineal a PixInsight, des del retall i l’extracció de gradients fins al calibratge del color i la reducció del soroll.' },
		es: { title: 'Procesado lineal en PixInsight paso a paso', description: 'Sigue el flujo de procesado lineal en PixInsight, desde el recorte y la extracción de gradientes hasta la calibración del color y la reducción de ruido.' },
		en: { title: 'Linear processing in PixInsight step by step', description: 'Follow a linear processing workflow in PixInsight, from cropping and gradient removal to colour calibration, deconvolution and noise reduction.' },
	},
	'pixinsight-fase-no-lineal': {
		ca: { title: 'Processament no lineal a PixInsight pas a pas', description: 'Segueix el processament de la nebulosa Roseta a PixInsight. Compara estirats, ajusta el contrast i recombina les estrelles amb la nebulosa.' },
		es: { title: 'Procesado no lineal en PixInsight paso a paso', description: 'Sigue el procesado de la nebulosa Roseta en PixInsight. Compara estirados, ajusta el contraste y vuelve a combinar las estrellas con la nebulosa.' },
		en: { title: 'Nonlinear processing in PixInsight step by step', description: 'Follow the Rosette Nebula through nonlinear processing in PixInsight. Compare stretches, adjust contrast and combine the stars with the starless image.' },
	},
	'planificar-sessio-astronomica': {
		ca: { title: 'Com planificar una sessió d’astrofotografia', description: 'Consulta la fase de la Lluna, les hores de foscor i la previsió del temps. Tria un objecte i comprova’n el recorregut i l’enquadrament abans de sortir.' },
		es: { title: 'Cómo planificar una sesión de astrofotografía', description: 'Consulta la fase lunar, las horas de oscuridad y la previsión meteorológica. Elige un objeto y comprueba su trayectoria y encuadre antes de salir.' },
		en: { title: 'How to plan an astrophotography session', description: 'Check the Moon, hours of darkness, weather and seeing. Choose a deep-sky target and preview its path and framing before you head out.' },
	},
	'snr-en-astrofotografia-amateur': {
		ca: { title: 'Relació senyal-soroll (SNR) en astrofotografia', description: 'Aprèn a mesurar la relació senyal-soroll (SNR) i compara com hi influeixen el temps d’exposició, l’apilat, el calibratge i la refrigeració del sensor.' },
		es: { title: 'Relación señal-ruido (SNR) en astrofotografía', description: 'Aprende a medir la relación señal-ruido y compara cómo influyen el tiempo de exposición, el apilado, la calibración y la refrigeración del sensor.' },
		en: { title: 'Signal-to-noise ratio (SNR) in astrophotography', description: 'Learn how to measure signal-to-noise ratio (SNR) and compare the effects of exposure time, stacking, calibration and sensor cooling on your images.' },
	},
};
