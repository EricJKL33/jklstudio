// Tout le contenu du portfolio, en français, anglais et espagnol, au même endroit.
// Pour modifier un texte du site, c'est ici qu'il faut venir :
// les composants se contentent d'afficher ces données.

import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

import mystic from '../assets/projects/mystic.png';
import wisp from '../assets/projects/wisp.jpeg';
import umen from '../assets/projects/umen.png';
import rohi from '../assets/projects/rohi-psy.png';

/** Un texte écrit dans les trois langues du site. */
export type Localized = Record<Lang, string>;

/** Affiche un élément qui peut être un simple texte ou un texte traduit. */
export function localize(value: string | Localized, lang: Lang): string {
	return typeof value === 'string' ? value : value[lang];
}

// ─── Profil ─────────────────────────────────────────────────────────────────

export const profile = {
	name: 'Eric Gicquel',
	role: {
		fr: 'Factotum technique',
		en: 'Technical all-rounder',
		es: 'Factótum técnico',
	} satisfies Localized,
	// Les métiers qui défilent sur le panneau du haut, avant de s'arrêter sur le rôle.
	// Cinq, pas plus : au-delà, un lecteur pressé attend trop longtemps le rôle (2,6 s ici)
	trades: [
		{ fr: 'Musicien', en: 'Musician', es: 'Músico' },
		{ fr: 'Moniteur de voile', en: 'Sailing instructor', es: 'Monitor de vela' },
		{ fr: 'Électricien', en: 'Electrician', es: 'Electricista' },
		{ fr: 'Développeur web', en: 'Web developer', es: 'Desarrollador web' },
		{ fr: 'Technicien de maintenance', en: 'Maintenance technician', es: 'Técnico de mantenimiento' },
	] satisfies Localized[],
	tagline: {
		fr: 'Technicien de maintenance en biotech\xa0: équipements de laboratoire, métrologie, qualification. Formé en électrotechnique, puis au développement web. Je parle français, anglais et espagnol.',
		en: 'Biotech maintenance technician: lab equipment, metrology, qualification. Trained in electrical engineering, then in web development. I speak French, English and Spanish.',
		es: 'Técnico de mantenimiento en biotecnología: equipos de laboratorio, metrología y cualificación. Formado en electrotecnia y, después, en desarrollo web. Hablo francés, inglés y español.',
	} satisfies Localized,
	availability: {
		fr: 'Ouvert aux opportunités, en France et en Espagne',
		en: 'Open to opportunities in France and Spain',
		es: 'Abierto a oportunidades en Francia y España',
	} satisfies Localized,
	bio: {
		// Mise en forme légère, lue par HomePage : {domaine|texte} = couleur de la ligne du domaine,
		// **texte** = gras, ==texte== = surligné jaune (une seule fois, sur la phrase clé)
		fr: [
			'Aujourd’hui, je suis {technique|technicien de maintenance en biotech}. Avant, j’ai été {technique|électricien} sur des chantiers, {code|développeur web}, puis {technique|technicien multitechnique}. ==Je m’adapte, j’apprends, et je construis.==',
			'J’ai aussi {transmettre|formé des moniteurs de voile}, {service|répondu à des clients en anglais} et {creation|sonorisé des concerts}. Mon fil rouge\xa0: **la technique**, et l’envie de comprendre comment ça marche.',
			'Je travaille **avec l’IA** pour apprendre et construire plus vite, et je vérifie ce qu’elle produit. Ce site est construit avec Claude Code, et **son code est public**.',
			'Je parle **français, anglais et espagnol**, et je cherche à continuer **en France ou en Espagne**.',
		],
		en: [
			'Today I am a {technique|maintenance technician in biotech}. Before that I was an {technique|electrician} on building sites, a {code|web developer}, then a {technique|multi-technical maintenance technician}. ==I adapt, I learn, and I build.==',
			'I have also {transmettre|trained sailing instructors}, {service|helped customers in English} and {creation|run sound for concerts}. The common thread: **technical work**, and wanting to understand how things work.',
			'I work **with AI** to learn and build faster, and I check what it produces. This site was built with Claude Code, and **its code is public**.',
			'I speak **French, English and Spanish**, and I am looking to continue **in France or Spain**.',
		],
		es: [
			'Hoy soy {technique|técnico de mantenimiento en biotecnología}. Antes fui {technique|electricista} de obra, {code|desarrollador web} y {technique|técnico de mantenimiento multitécnico}. ==Me adapto, aprendo y construyo.==',
			'También he {transmettre|formado a monitores de vela}, {service|atendido a clientes en inglés} y {creation|sonorizado conciertos}. Mi hilo conductor: **la técnica** y las ganas de entender cómo funcionan las cosas.',
			'Trabajo **con la IA** para aprender y construir más rápido, y reviso lo que produce. Esta web está hecha con Claude Code y **su código es público**.',
			'Hablo **francés, inglés y español**, y busco seguir mi camino **en Francia o en España**.',
		],
	} satisfies Record<Lang, string[]>,
	links: {
		github: 'https://github.com/EricJKL33',
		linkedin: 'https://www.linkedin.com/in/eric-gicquel/',
		soundcloud: 'https://on.soundcloud.com/bRIbVcsz8WPMRpl9z3',
	},
};

// ─── Projets ────────────────────────────────────────────────────────────────

export interface Project {
	id: string;
	title: Localized;
	description: Localized;
	tags: (string | Localized)[];
	url: string;
	image: ImageMetadata;
	imageAlt: Localized;
}

const project = {
	wisp: {
		id: 'wisp',
		title: { fr: 'Wisp Campus', en: 'Wisp Campus', es: 'Wisp Campus' },
		description: {
			fr: 'Site de présentation et de gestion des inscriptions.',
			en: 'Presentation and registration management website.',
			es: 'Web de presentación y gestión de inscripciones.',
		},
		tags: ['WordPress', 'Elementor', 'JavaScript'],
		url: 'https://wisp-campus.com/',
		image: wisp,
		imageAlt: {
			fr: 'Page d’accueil du site Wisp Campus',
			en: 'Wisp Campus website home page',
			es: 'Página de inicio de la web de Wisp Campus',
		},
	},
	umen: {
		id: 'umen',
		title: { fr: 'uMEn mutuelles', en: 'uMEn mutuelles', es: 'uMEn mutuelles' },
		description: {
			fr: 'Site d’une mutuelle santé.',
			en: 'Website for a health insurance company.',
			es: 'Web de una mutua de salud.',
		},
		tags: ['WordPress', 'Elementor', 'PHP', 'JavaScript'],
		url: 'https://www.umen-mutuelles.fr',
		image: umen,
		imageAlt: {
			fr: 'Page d’accueil du site uMEn mutuelles',
			en: 'uMEn mutuelles website home page',
			es: 'Página de inicio de la web de uMEn mutuelles',
		},
	},
	rohi: {
		id: 'rohi',
		title: { fr: 'RoHi Psychology', en: 'RoHi Psychology', es: 'RoHi Psychology' },
		description: {
			fr: 'Site vitrine pour une psychologue, avec réservation de séances en ligne.',
			en: 'Showcase website for a psychologist, with online session booking.',
			es: 'Web corporativa para una psicóloga, con reserva de sesiones online.',
		},
		tags: [
			{ fr: 'Site vitrine', en: 'Showcase site', es: 'Web corporativa' },
			{ fr: 'Réservation en ligne', en: 'Online booking', es: 'Reserva online' },
		],
		url: 'https://rohipsychology.com',
		image: rohi,
		imageAlt: {
			fr: 'Page d’accueil du site RoHi Psychology',
			en: 'RoHi Psychology website home page',
			es: 'Página de inicio de la web de RoHi Psychology',
		},
	},
	mystic: {
		id: 'mystic',
		title: { fr: 'Voyages Mystiques', en: 'Mystic Trips', es: 'Viajes Místicos' },
		description: {
			fr: 'Site de voyage atypique, développé en équipe en 24 heures.',
			en: 'An unusual travel website, built as a team in 24 hours.',
			es: 'Una web de viajes atípica, desarrollada en equipo en 24 horas.',
		},
		tags: ['Hackathon', { fr: 'Travail en équipe', en: 'Teamwork', es: 'Trabajo en equipo' }],
		url: 'https://hackathon1-wcs.vercel.app',
		image: mystic,
		imageAlt: {
			fr: 'Page d’accueil du site Voyages Mystiques',
			en: 'Mystic Trips website home page',
			es: 'Página de inicio de la web Viajes Místicos',
		},
	},
} satisfies Record<string, Project>;

/** Projets qui ne sont rattachés à aucune étape précise du parcours. */
export const otherProjects: Project[] = [project.rohi];

// ─── Les lignes du réseau : un domaine = une couleur ─────────────────────────
// Comme sur un plan de métro, chaque domaine du parcours est une « ligne » de couleur.
// Les couleurs elles-mêmes sont dans BaseLayout.astro (variables --l-…).
// Pour changer la couleur d'une station, il suffit de changer son champ `colors` plus bas.

export type Domain = 'creation' | 'technique' | 'code' | 'service' | 'transmettre' | 'vie';

/** Une couleur de ligne : le domaine et, pour la technique et le code, la nuance (1 claire → 3 foncée). */
export interface LineColor {
	domain: Domain;
	shade?: 1 | 2 | 3;
}

/** La légende du réseau, dans l'ordre d'affichage. `shades` = nombre de nuances de la ligne. */
export const domains: { id: Domain; label: Localized; shades: number }[] = [
	{ id: 'creation', label: { fr: 'Création', en: 'Creation', es: 'Creación' }, shades: 1 },
	{ id: 'technique', label: { fr: 'Technique', en: 'Technical', es: 'Técnica' }, shades: 3 },
	{ id: 'code', label: { fr: 'Code', en: 'Code', es: 'Código' }, shades: 3 },
	{
		id: 'service',
		label: { fr: 'Service et relation client', en: 'Service and customer care', es: 'Servicio y atención al cliente' },
		shades: 1,
	},
	{ id: 'transmettre', label: { fr: 'Transmettre', en: 'Sharing knowledge', es: 'Transmitir' }, shades: 1 },
	{ id: 'vie', label: { fr: 'Chemin de vie', en: 'Life path', es: 'Camino de vida' }, shades: 1 },
];

// ─── Parcours : les stations de la ligne, de la plus ancienne à la plus récente ──

/** Les pays dont le drapeau est dessiné dans Flag.astro. */
export type Country = 'uk' | 'peru' | 'bolivia' | 'colombia' | 'mexico';

export const countryNames: Record<Country, Localized> = {
	uk: { fr: 'Royaume-Uni', en: 'United Kingdom', es: 'Reino Unido' },
	peru: { fr: 'Pérou', en: 'Peru', es: 'Perú' },
	bolivia: { fr: 'Bolivie', en: 'Bolivia', es: 'Bolivia' },
	colombia: { fr: 'Colombie', en: 'Colombia', es: 'Colombia' },
	mexico: { fr: 'Mexique', en: 'Mexico', es: 'México' },
};

export interface Station {
	/** Ancre de la station dans la page (ex. #station-newp). */
	id: string;
	/** Libellé court affiché sur la ligne du haut de page ; absent = station non affichée en haut. */
	hero?: Localized;
	/** Libellé court du plan de la ligne (parcours, sur ordinateur) quand la station n'a pas de libellé « hero ». */
	short?: Localized;
	period: Localized;
	title: Localized;
	place: Localized;
	/** Petits drapeaux affichés à côté du lieu. */
	flags?: Country[];
	/** Ce que j'y ai fait, en une ou deux phrases. */
	description: Localized;
	/** Ce que cette étape m'a apporté pour le développement web. */
	takeaway?: Localized;
	/** Projets réalisés à cette étape : les « correspondances ». */
	projects: Project[];
	/** Outils ou savoir-faire de cette étape. */
	stack: (string | Localized)[];
	/** Vrai pour le poste actuel : on y construit encore, on n'en « garde » rien pour l'instant. */
	current?: boolean;
	/** Vrai pour les étapes du métier de développeur. */
	dev?: boolean;
	/** La ou les lignes de couleur de la station. Deux couleurs = station mixte (point coupé en deux). */
	colors: LineColor[];
	/** Une correspondance vers un lien externe (ex. mes compositions sur SoundCloud). */
	link?: { href: string; label: Localized };
	/** Deux métiers en alternance : un bloc par saison, à la place de la description.
	 *  Chaque saison prend la couleur de la ligne de même rang (colors[0], colors[1]). */
	seasons?: { label: Localized; role: Localized; text: Localized }[];
}

export const stations: Station[] = [
	{
		id: 'son',
		colors: [{ domain: 'creation' }, { domain: 'technique', shade: 1 }],
		link: {
			href: profile.links.soundcloud,
			label: {
				fr: 'Écouter mes compositions',
				en: 'Listen to my compositions',
				es: 'Escuchar mis composiciones',
			},
		},
		hero: { fr: 'Musique et son', en: 'Music and sound', es: 'Música y sonido' },
		period: { fr: '2010 – 2012', en: '2010 – 2012', es: '2010 – 2012' },
		title: {
			fr: 'Musicien et technicien son',
			en: 'Musician and sound technician',
			es: 'Músico y técnico de sonido',
		},
		place: {
			fr: 'CIAM et IREM, Bordeaux',
			en: 'CIAM and IREM, Bordeaux',
			es: 'CIAM e IREM, Burdeos',
		},
		description: {
			fr: 'Après un bac pro en électrotechnique, formation de musicien professionnel et de technicien son : enregistrement en studio et sonorisation de concerts. Guitariste dans un groupe de jazz-funk, pianiste et compositeur.',
			en: 'After a vocational diploma in electrical engineering, I trained as a professional musician and sound technician: studio recording and live concert sound. Guitarist in a jazz-funk band, pianist and composer.',
			es: 'Tras un título profesional francés en electrotecnia (bac pro), me formé como músico profesional y técnico de sonido: grabación en estudio y sonorización de conciertos. Guitarrista en un grupo de jazz-funk, pianista y compositor.',
		},
		takeaway: {
			fr: 'L’oreille du détail et la patience du mixage : on règle, on écoute, on recommence.',
			en: 'An ear for detail and the patience of mixing: adjust, listen, start again.',
			es: 'El oído para el detalle y la paciencia de la mezcla: ajustar, escuchar, volver a empezar.',
		},
		projects: [],
		stack: [
			{ fr: 'Enregistrement studio', en: 'Studio recording', es: 'Grabación en estudio' },
			{ fr: 'Sonorisation', en: 'Live sound', es: 'Sonorización' },
			{ fr: 'Électrotechnique', en: 'Electrical engineering', es: 'Electrotecnia' },
		],
	},
	{
		id: 'amerique-latine',
		colors: [{ domain: 'vie' }],
		hero: { fr: 'Amérique latine', en: 'Latin America', es: 'América Latina' },
		period: { fr: '2013 – 2014', en: '2013 – 2014', es: '2013 – 2014' },
		title: {
			fr: 'Voyage et volontariat',
			en: 'Travel and volunteering',
			es: 'Viaje y voluntariado',
		},
		place: {
			fr: 'Pérou, Bolivie, Colombie et Mexique',
			en: 'Peru, Bolivia, Colombia and Mexico',
			es: 'Perú, Bolivia, Colombia y México',
		},
		flags: ['peru', 'bolivia', 'colombia', 'mexico'],
		description: {
			fr: 'Près d’un an de volontariat : travaux agricoles dans une ferme près de Nazca, au Pérou, puis un chantier de construction de maison à Palomino, en Colombie.',
			en: 'Almost a year of volunteering: farm work near Nazca, Peru, then a house-building site in Palomino, Colombia.',
			es: 'Casi un año de voluntariado: trabajo en una granja cerca de Nazca, en Perú, y después en la obra de una casa en Palomino, Colombia.',
		},
		takeaway: {
			fr: 'L’espagnol au quotidien, et l’habitude de m’adapter vite à un nouvel environnement.',
			en: 'Spanish every day, and the habit of adapting quickly to a new environment.',
			es: 'El español en el día a día, y la costumbre de adaptarme rápido a un entorno nuevo.',
		},
		projects: [],
		stack: [],
	},
	{
		id: 'bristol',
		colors: [{ domain: 'service' }],
		hero: { fr: 'Bristol', en: 'Bristol', es: 'Bristol' },
		period: { fr: '2015 – 2018', en: '2015 – 2018', es: '2015 – 2018' },
		title: {
			fr: 'Service et support client',
			en: 'Customer service and support',
			es: 'Atención y soporte al cliente',
		},
		place: {
			fr: 'Bristol, Royaume-Uni',
			en: 'Bristol, United Kingdom',
			es: 'Bristol, Reino Unido',
		},
		flags: ['uk'],
		description: {
			fr: 'Trois ans en Angleterre : la vente et le service en restauration, puis téléconseiller chez Teleperformance pour le site e-commerce de Marks & Spencer, à traiter les demandes et les tickets clients par téléphone et e-mail. En parallèle, technicien bénévole à Ujima Radio.',
			en: 'Three years in England: sales and food service, then customer advisor at Teleperformance for the Marks & Spencer online store, handling customer requests and tickets by phone and email. Alongside, volunteer technician at Ujima Radio.',
			es: 'Tres años en Inglaterra: venta y hostelería, y después teleoperador en Teleperformance para la tienda online de Marks & Spencer, gestionando solicitudes y tickets de clientes por teléfono y correo. En paralelo, técnico voluntario en Ujima Radio.',
		},
		takeaway: {
			fr: 'Un anglais courant (C1) et le réflexe de partir du besoin de l’utilisateur.',
			en: 'Fluent English (C1) and the reflex of starting from the user’s need.',
			es: 'Un inglés fluido (C1) y el reflejo de partir de la necesidad del usuario.',
		},
		projects: [],
		stack: [
			{ fr: 'Relation client', en: 'Customer relations', es: 'Relación con el cliente' },
			{ fr: 'Gestion de tickets', en: 'Ticket handling', es: 'Gestión de tickets' },
			{ fr: 'Radio', en: 'Radio', es: 'Radio' },
		],
	},
	{
		id: 'voile',
		colors: [{ domain: 'transmettre' }, { domain: 'technique', shade: 2 }],
		hero: { fr: 'Voile et électricité', en: 'Sailing and electrics', es: 'Vela y electricidad' },
		period: { fr: '2018 – 2023', en: '2018 – 2023', es: '2018 – 2023' },
		title: {
			fr: 'Moniteur de voile l’été, électricien l’hiver',
			en: 'Sailing instructor in summer, electrician in winter',
			es: 'Monitor de vela en verano, electricista en invierno',
		},
		place: {
			fr: 'Hourtin et Bordeaux',
			en: 'Hourtin and Bordeaux, France',
			es: 'Hourtin y Burdeos',
		},
		description: {
			fr: 'Diplômé du BPJEPS Voile, j’ai enseigné la voile légère à des groupes de tous âges et formé des moniteurs, comme formateur régional FFV. L’hiver, électricien en intérim pour INEO, Eiffage, SPIE ou ERS, sur des chantiers de bâtiment : câblage, installation et dépannage.',
			en: 'With a state sailing instructor diploma (BPJEPS), I taught dinghy sailing to groups of all ages and trained new instructors as a regional trainer for the French Sailing Federation. In winter, temporary electrician for INEO, Eiffage, SPIE and ERS on building sites: wiring, installation and troubleshooting.',
			es: 'Con el título de monitor de vela (BPJEPS), enseñé vela ligera a grupos de todas las edades y formé a monitores como formador regional de la Federación Francesa de Vela. En invierno, electricista temporal para INEO, Eiffage, SPIE o ERS en obras de edificación: cableado, instalación y reparación.',
		},
		takeaway: {
			fr: 'Préparer, sécuriser, transmettre : planifier selon la météo et diagnostiquer une avarie, c’est déjà déboguer.',
			en: 'Prepare, secure, teach: planning around the weather and assessing damage on board is already debugging.',
			es: 'Preparar, asegurar, enseñar: planificar según el tiempo y diagnosticar una avería a bordo ya es depurar.',
		},
		seasons: [
			{
				label: { fr: 'L’été', en: 'Summer', es: 'Verano' },
				role: { fr: 'Moniteur de voile.', en: 'Sailing instructor.', es: 'Monitor de vela.' },
				text: {
					fr: 'BPJEPS Voile en poche, j’ai enseigné la voile légère à tous les âges et formé des moniteurs comme formateur régional FFV.',
					en: 'With a state sailing diploma (BPJEPS), I taught dinghy sailing to all ages and trained new instructors for the French Sailing Federation.',
					es: 'Con el diploma oficial francés de monitor de vela (BPJEPS), enseñé vela ligera a todas las edades y formé a monitores para la Federación Francesa de Vela.',
				},
			},
			{
				label: { fr: 'L’hiver', en: 'Winter', es: 'Invierno' },
				role: { fr: 'Électricien.', en: 'Electrician.', es: 'Electricista.' },
				text: {
					fr: 'En intérim pour INEO, Eiffage, SPIE ou ERS, sur des chantiers de bâtiment : câblage, installation et dépannage.',
					en: 'Temporary assignments for INEO, Eiffage, SPIE and ERS on building sites: wiring, installation and troubleshooting.',
					es: 'Trabajo temporal para INEO, Eiffage, SPIE o ERS en obras de edificación: cableado, instalación y reparación.',
				},
			},
		],
		projects: [],
		stack: [
			{ fr: 'Pédagogie', en: 'Teaching', es: 'Pedagogía' },
			{ fr: 'Sécurité', en: 'Safety', es: 'Seguridad' },
			{ fr: 'Diagnostic de pannes', en: 'Fault finding', es: 'Diagnóstico de averías' },
		],
	},
	{
		id: 'wild-code-school',
		colors: [{ domain: 'code', shade: 1 }],
		hero: { fr: 'Code', en: 'Code', es: 'Código' },
		dev: true,
		period: { fr: '2023 – 2024', en: '2023 – 2024', es: '2023 – 2024' },
		title: {
			fr: 'Formation développeur web et mobile',
			en: 'Web and mobile developer training',
			es: 'Formación de desarrollador web y móvil',
		},
		place: { fr: 'Wild Code School', en: 'Wild Code School', es: 'Wild Code School' },
		description: {
			fr: 'Titre professionnel RNCP de niveau 5 en full-stack JavaScript : trois projets, deux hackathons, des sprints Agile, des démos et une veille technologique régulière.',
			en: 'State-certified level 5 diploma (RNCP) in full-stack JavaScript: three projects, two hackathons, Agile sprints, demos and regular tech watch.',
			es: 'Título profesional oficial francés (RNCP), nivel 5 del Marco Europeo de Cualificaciones, en JavaScript full-stack: tres proyectos, dos hackathons, sprints ágiles, demos y vigilancia tecnológica constante.',
		},
		projects: [project.mystic],
		stack: ['JavaScript', 'React', 'Node.js', 'SQL', 'Agile / Scrum'],
	},
	{
		id: 'dsin-gironde',
		colors: [{ domain: 'code', shade: 2 }],
		dev: true,
		short: { fr: 'Stage DSIN', en: 'DSIN internship', es: 'Prácticas DSIN' },
		period: { fr: 'Oct. 2023 – avr. 2024', en: 'Oct 2023 – Apr 2024', es: 'Oct. 2023 – abr. 2024' },
		title: {
			fr: 'Développeur web, stage de six mois',
			en: 'Web developer, six-month internship',
			es: 'Desarrollador web, prácticas de seis meses',
		},
		place: {
			fr: 'DSIN, Département de la Gironde',
			en: 'IT department, Gironde County Council',
			es: 'Departamento de informática, Diputación de Gironda',
		},
		description: {
			fr: 'Développement et maintenance des applications web du Département, avec un projet principal : migrer l’interface d’une application vers React en adaptant son back-end.',
			en: 'Developing and maintaining the council’s web applications, with one main project: migrating an application’s interface to React and adapting its back end.',
			es: 'Desarrollo y mantenimiento de las aplicaciones web de la Diputación, con un proyecto principal: migrar la interfaz de una aplicación a React adaptando su back-end.',
		},
		projects: [],
		stack: ['React', 'JavaScript', 'Java', 'Grails'],
	},
	{
		id: 'newp',
		colors: [{ domain: 'code', shade: 3 }],
		hero: { fr: 'Agence Newp', en: 'Newp agency', es: 'Agencia Newp' },
		dev: true,
		period: { fr: '2024 – 2025', en: '2024 – 2025', es: '2024 – 2025' },
		title: { fr: 'Développeur web', en: 'Web developer', es: 'Desarrollador web' },
		place: { fr: 'Newp, agence web', en: 'Newp, web agency', es: 'Newp, agencia web' },
		description: {
			fr: 'Création et maintenance de sites sur mesure pour les clients de l’agence, de la demande du client à la mise en ligne.',
			en: 'Building and maintaining custom websites for the agency’s clients, from the client’s request to launch.',
			es: 'Creación y mantenimiento de webs a medida para los clientes de la agencia, desde la petición del cliente hasta la puesta en línea.',
		},
		projects: [project.wisp, project.umen],
		stack: ['WordPress', 'Elementor', 'PHP', 'JavaScript', 'jQuery'],
	},
	{
		id: 'energia',
		colors: [{ domain: 'technique', shade: 3 }],
		hero: { fr: 'Energia', en: 'Energia', es: 'Energia' },
		period: { fr: 'Janv. – avr. 2025', en: 'Jan – Apr 2025', es: 'Ene. – abr. 2025' },
		title: {
			fr: 'Technicien de maintenance multitechnique',
			en: 'Multi-technical maintenance technician',
			es: 'Técnico de mantenimiento multitécnico',
		},
		place: { fr: 'Energia', en: 'Energia', es: 'Energia' },
		description: {
			fr: 'Vérification des installations électriques et des systèmes de sécurité, gestion technique centralisée (GTC), maintenance préventive et corrective.',
			en: 'Checking electrical installations and safety systems, building management systems (BMS), preventive and corrective maintenance.',
			es: 'Verificación de instalaciones eléctricas y sistemas de seguridad, gestión técnica centralizada (GTC), mantenimiento preventivo y correctivo.',
		},
		takeaway: {
			fr: 'Le lien entre le matériel et le logiciel : des systèmes pilotés par l’informatique, à vérifier et à maintenir.',
			en: 'Where hardware meets software: computer-controlled systems to check and maintain.',
			es: 'El vínculo entre hardware y software: sistemas controlados por ordenador que hay que revisar y mantener.',
		},
		projects: [],
		stack: [
			{ fr: 'GTC', en: 'BMS', es: 'GTC' },
			{ fr: 'Maintenance', en: 'Maintenance', es: 'Mantenimiento' },
		],
	},
	{
		id: 'ers',
		colors: [{ domain: 'technique', shade: 3 }],
		hero: { fr: 'ERS Group', en: 'ERS Group', es: 'ERS Group' },
		period: { fr: 'Mai 2025 – août 2026', en: 'May 2025 – Aug 2026', es: 'Mayo 2025 – ago. 2026' },
		title: {
			fr: 'Technicien de maintenance itinérant',
			en: 'Mobile maintenance technician',
			es: 'Técnico de mantenimiento itinerante',
		},
		place: { fr: 'ERS Group, Mérignac', en: 'ERS Group, Mérignac', es: 'ERS Group, Mérignac' },
		description: {
			fr: 'Une mission d’intérim de plus d’un an : d’abord en maintenance itinérante, puis sur un site fixe, le centre commercial Mérignac Soleil.',
			en: 'A temporary assignment that lasted more than a year: first as a mobile technician, then based on one site, the Mérignac Soleil shopping centre.',
			es: 'Un trabajo temporal de más de un año: primero como técnico itinerante y después en un lugar fijo, el centro comercial Mérignac Soleil.',
		},
		projects: [],
		stack: [],
	},
	{
		id: 'ademtech',
		current: true,
		colors: [{ domain: 'technique', shade: 3 }],
		hero: { fr: 'Ademtech', en: 'Ademtech', es: 'Ademtech' },
		period: { fr: 'Depuis sept. 2026', en: 'Since Sep 2026', es: 'Desde sept. 2026' },
		title: {
			fr: 'Technicien de maintenance',
			en: 'Maintenance technician',
			es: 'Técnico de mantenimiento',
		},
		place: {
			fr: 'Ademtech, biotechnologie, Pessac',
			en: 'Ademtech, biotech company, Pessac',
			es: 'Ademtech, biotecnología, Pessac',
		},
		description: {
			fr: 'Un poste créé à mon arrivée dans une PME qui fabrique des kits de diagnostic in vitro. Inventaire et cycle de vie des équipements, qualification QI / QO / QP, suivi des étalonnages, maintenance préventive et corrective, devis et prestataires, rédaction de procédures.',
			en: 'A role created when I joined a small company making in vitro diagnostic (IVD) kits. Equipment inventory and life cycle, IQ / OQ / PQ qualification, calibration follow-up, preventive and corrective maintenance, quotes and contractors, equipment procedures.',
			es: 'Un puesto creado con mi llegada a una pyme que fabrica kits de diagnóstico in vitro (IVD). Inventario y ciclo de vida de los equipos, cualificación IQ / OQ / PQ, seguimiento de calibraciones, mantenimiento preventivo y correctivo, presupuestos y proveedores, redacción de procedimientos.',
		},
		takeaway: {
			fr: 'Une maintenance structurée et documentée, dans un milieu où chaque geste doit être prouvé.',
			en: 'Structured, documented maintenance, in a field where every action must be recorded.',
			es: 'Un mantenimiento estructurado y documentado, en un entorno donde cada intervención debe quedar registrada.',
		},
		projects: [],
		stack: [
			{ fr: 'Maintenance de labo', en: 'Lab maintenance', es: 'Mantenimiento de laboratorio' },
			{ fr: 'Métrologie', en: 'Metrology', es: 'Metrología' },
			{ fr: 'Qualification QI / QO / QP', en: 'IQ / OQ / PQ qualification', es: 'Cualificación IQ / OQ / PQ' },
			{ fr: 'Qualité et traçabilité', en: 'Quality and traceability', es: 'Calidad y trazabilidad' },
			{ fr: 'Suivi des prestataires', en: 'Managing contractors', es: 'Gestión de proveedores' },
		],
	},
];

// ─── Compétences : le plan du réseau ────────────────────────────────────────

/**
 * Une compétence. Par défaut : « je sais faire ».
 * Avec explored: true, elle est seulement « abordée » : déjà manipulée, pas maîtrisée
 * (station en pointillés sur le site). Choix d'Eric, pour rester honnête sur son niveau.
 */
export type Skill = string | Localized | { label: string | Localized; explored: true };

export interface SkillGroup {
	title: Localized;
	/** La ligne de couleur de la famille (voir « Les lignes du réseau » plus haut). */
	color: LineColor;
	/** Le dessin au bout de la ligne (voir `pictos` dans StationPicto.astro). */
	picto: string;
	items: Skill[];
}

/** Le nom d'une compétence et son niveau, prêts à afficher. */
export function readSkill(skill: Skill, lang: Lang): { label: string; explored: boolean } {
	if (typeof skill === 'object' && 'label' in skill) {
		return { label: localize(skill.label, lang), explored: skill.explored };
	}
	return { label: localize(skill, lang), explored: false };
}

export const skillGroups: SkillGroup[] = [
	// L'ordre compte : d'abord ce qui fait la polyvalence (technique de terrain, IA),
	// puis les langues, que les employeurs en Espagne cherchent, et le web, pour ne pas réduire le profil au seul développement.
	{
		color: { domain: 'technique', shade: 2 },
		picto: 'outils',
		title: { fr: 'Technique de terrain', en: 'Hands-on technical', es: 'Técnica de campo' },
		items: [
			{ fr: 'Électricité', en: 'Electrics', es: 'Electricidad' },
			{ fr: 'Câblage', en: 'Wiring', es: 'Cableado' },
			{ fr: 'Diagnostic de pannes', en: 'Fault finding', es: 'Diagnóstico de averías' },
			{ fr: 'GTC', en: 'BMS', es: 'Gestión técnica (GTC)' },
			{ fr: 'Métrologie', en: 'Metrology', es: 'Metrología' },
			{ fr: 'Qualification d’équipements', en: 'Equipment qualification', es: 'Cualificación de equipos' },
			{ fr: 'Qualité et traçabilité', en: 'Quality and traceability', es: 'Calidad y trazabilidad' },
			{ fr: 'Rédaction de procédures', en: 'Writing procedures', es: 'Redacción de procedimientos' },
			{ fr: 'Maintenance de postes', en: 'Workstation maintenance', es: 'Mantenimiento de equipos' },
			{ fr: 'Son et enregistrement', en: 'Sound and recording', es: 'Sonido y grabación' },
		],
	},
	{
		color: { domain: 'code', shade: 2 },
		picto: 'ia',
		title: { fr: 'IA', en: 'AI', es: 'IA' },
		items: [
			'Claude Code',
			{ fr: 'Piloter des agents IA', en: 'Guiding AI agents', es: 'Dirigir agentes de IA' },
			{ fr: 'Rédiger des consignes claires', en: 'Writing clear prompts', es: 'Redactar instrucciones claras' },
			{ fr: 'Vérifier le travail produit', en: 'Reviewing the output', es: 'Revisar el resultado' },
		],
	},
	{
		color: { domain: 'vie' },
		picto: 'langues',
		title: { fr: 'Langues', en: 'Languages', es: 'Idiomas' },
		items: [
			{ fr: 'Français, langue maternelle', en: 'French, native', es: 'Francés, nativo' },
			{ fr: 'Anglais, C1', en: 'English, C1', es: 'Inglés, C1' },
			{ fr: 'Espagnol, C1', en: 'Spanish, C1', es: 'Español, C1' },
		],
	},
	{
		color: { domain: 'code', shade: 2 },
		picto: 'front',
		title: { fr: 'Front-end', en: 'Front-end', es: 'Front-end' },
		items: [
			'HTML',
			'CSS',
			'JavaScript',
			'React',
			'Astro',
			{ label: 'TypeScript', explored: true },
			{ label: 'jQuery', explored: true },
		],
	},
	{
		color: { domain: 'code', shade: 2 },
		picto: 'back',
		title: { fr: 'Back-end', en: 'Back-end', es: 'Back-end' },
		// Les compétences abordées en fin de rangée, après celles qu'Eric maîtrise
		items: [
			'Node.js',
			'SQL',
			{ label: 'PHP', explored: true },
			{ label: 'Java', explored: true },
			{ label: 'Grails', explored: true },
		],
	},
	{
		color: { domain: 'code', shade: 2 },
		picto: 'cms',
		title: { fr: 'CMS', en: 'CMS', es: 'CMS' },
		items: ['WordPress', 'Elementor'],
	},
	{
		color: { domain: 'code', shade: 2 },
		picto: 'methodes',
		title: { fr: 'Méthodes et outils', en: 'Methods and tools', es: 'Métodos y herramientas' },
		items: ['Git', 'Figma', 'SEO', 'UI / UX', 'Agile / Scrum'],
	},
	{
		color: { domain: 'transmettre' },
		picto: 'transmettre',
		title: { fr: 'Transmettre', en: 'Sharing knowledge', es: 'Transmitir' },
		items: [
			{ fr: 'Pédagogie', en: 'Teaching', es: 'Pedagogía' },
			{ fr: 'Formation de moniteurs', en: 'Training instructors', es: 'Formación de monitores' },
			{ fr: 'Relation client', en: 'Customer relations', es: 'Relación con el cliente' },
		],
	},

];

// ─── Mentions légales et données personnelles ───────────────────────────────

/** `id: 'donnees'` : la partie ouverte par le lien placé sous le formulaire. */
export const legal: { title: Localized; sections: { id: string; title: Localized; text: Record<Lang, string[]> }[] } = {
	title: {
		fr: 'Mentions légales et données personnelles',
		en: 'Legal notice and personal data',
		es: 'Aviso legal y datos personales',
	},
	sections: [
		{
			id: 'editeur',
			title: { fr: 'Qui publie ce site', en: 'Who publishes this site', es: 'Quién publica esta web' },
			text: {
				fr: ['Eric Gicquel, à titre personnel et non professionnel. Pour me joindre, utilisez le formulaire de contact du site.'],
				en: ['Eric Gicquel, as a private individual, not as a business. To reach me, use the contact form on this site.'],
				es: ['Eric Gicquel, a título personal y no profesional. Para contactarme, utilice el formulario de la web.'],
			},
		},
		{
			id: 'hebergeur',
			title: { fr: 'Qui l’héberge', en: 'Who hosts it', es: 'Quién la aloja' },
			text: {
				fr: ['Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, États-Unis. Téléphone\xa0: +1\xa0650\xa0319\xa08930. Site\xa0: cloudflare.com.'],
				en: ['Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. Phone: +1\xa0650\xa0319\xa08930. Website: cloudflare.com.'],
				es: ['Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, Estados Unidos. Teléfono: +1\xa0650\xa0319\xa08930. Web: cloudflare.com.'],
			},
		},
		{
			id: 'donnees',
			title: { fr: 'Le formulaire de contact', en: 'The contact form', es: 'El formulario de contacto' },
			text: {
				fr: [
					'Votre nom, votre adresse e-mail et votre message me servent seulement à vous répondre. Les champs sont tous nécessaires\xa0: sans eux, je ne peux pas le faire. La base légale est mon intérêt légitime à répondre aux personnes qui m’écrivent.',
					'Votre message passe par Cloudflare, puis arrive dans ma boîte mail. Je suis le seul à le lire, et je ne le transmets à personne. Je le garde le temps de notre échange, puis je le supprime.',
					'Vous pouvez me demander de voir, de corriger ou de supprimer vos données, ou vous opposer à leur utilisation\xa0: écrivez-moi par le même formulaire. Si ma réponse ne vous convient pas, vous pouvez saisir la CNIL (cnil.fr).',
				],
				en: [
					'I use your name, your email address and your message only to reply to you. Every field is needed: without them I cannot reply. The legal basis is my legitimate interest in answering people who write to me.',
					'Your message goes through Cloudflare, then arrives in my mailbox. I am the only person who reads it, and I do not pass it on. I keep it for as long as our conversation lasts, then delete it.',
					'You can ask me to show, correct or delete your data, or object to its use: write to me through the same form. If my answer does not satisfy you, you can complain to the French data protection authority, the CNIL (cnil.fr).',
				],
				es: [
					'Utilizo su nombre, su correo electrónico y su mensaje solo para responderle. Todos los campos son necesarios: sin ellos no puedo hacerlo. La base legal es mi interés legítimo en responder a quienes me escriben.',
					'Su mensaje pasa por Cloudflare y llega a mi buzón de correo. Solo lo leo yo y no se lo transmito a nadie. Lo guardo mientras dure nuestra conversación y después lo borro.',
					'Puede pedirme ver, corregir o borrar sus datos, u oponerse a su uso: escríbame con el mismo formulario. Si mi respuesta no le convence, puede reclamar ante la autoridad francesa, la CNIL (cnil.fr).',
				],
			},
		},
		{
			id: 'visite',
			title: { fr: 'Pendant votre visite', en: 'During your visit', es: 'Durante su visita' },
			text: {
				fr: [
					'Le site ne mesure pas votre visite et n’affiche pas de publicité. Son seul cookie, «\xa0langue\xa0», retient pendant un an la langue que vous choisissez.',
					'Comme tout hébergeur, Cloudflare reçoit votre adresse IP pour vous envoyer les pages et protéger le site. C’est une société américaine\xa0: elle adhère au Data Privacy Framework, l’accord entre l’Union européenne et les États-Unis sur les données personnelles.',
				],
				en: [
					'This site does not track your visit and shows no advertising. Its only cookie, “langue”, remembers the language you choose for one year.',
					'Like any host, Cloudflare receives your IP address in order to send you the pages and protect the site. It is a US company, certified under the Data Privacy Framework, the agreement between the European Union and the United States on personal data.',
				],
				es: [
					'Esta web no mide su visita ni muestra publicidad. Su única cookie, «langue», recuerda durante un año el idioma que elige.',
					'Como cualquier proveedor de alojamiento, Cloudflare recibe su dirección IP para enviarle las páginas y proteger la web. Es una empresa estadounidense adherida al Data Privacy Framework, el acuerdo entre la Unión Europea y Estados Unidos sobre datos personales.',
				],
			},
		},
	],
};
