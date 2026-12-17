export type Lang = 'en' | 'fr' | 'pt';

export const LANGS: Lang[] = ['en', 'fr', 'pt'];

export const COLLECTIONS = { en: 'blog', fr: 'blogFr', pt: 'blogPt' } as const;

export const UI = {
	en: { htmlLang: 'en', ogLocale: 'en_GB', dateLocale: 'en-us', minRead: 'min read', updated: 'Updated', allPosts: '← All posts', label: 'English', short: 'EN' },
	fr: { htmlLang: 'fr', ogLocale: 'fr_FR', dateLocale: 'fr-fr', minRead: 'min de lecture', updated: 'Mis à jour le', allPosts: '← Tous les articles', label: 'Français', short: 'FR' },
	pt: { htmlLang: 'pt-BR', ogLocale: 'pt_BR', dateLocale: 'pt-br', minRead: 'min de leitura', updated: 'Atualizado em', allPosts: '← Todos os artigos', label: 'Português', short: 'PT' },
} as const;

export const DISCLAIMER = {
	fr: { text: 'Cet article a été traduit automatiquement de l’anglais.', link: 'Lire l’original' },
	pt: { text: 'Este artigo foi traduzido automaticamente do inglês.', link: 'Leia o original' },
} as const;

export const HOME = {
	en: {
		eyebrow: 'The Scolah engineering blog',
		heading: 'Notes from the team building Scolah.',
		intro: "We build software for schools, families and the social protection programmes that look after them, and we run it in our cloud and on our customers' own servers. This is where we write about how.",
		note: undefined,
	},
	fr: {
		eyebrow: 'Le blog technique de Scolah',
		heading: 'Les notes de l’équipe qui construit Scolah.',
		intro: 'Nous concevons des logiciels pour les écoles, les familles et les programmes de protection sociale qui veillent sur elles, et nous les exploitons dans notre cloud comme sur les serveurs de nos clients. C’est ici que nous racontons comment.',
		note: 'Articles traduits automatiquement de l’anglais.',
	},
	pt: {
		eyebrow: 'O blog de engenharia da Scolah',
		heading: 'Notas da equipe que constrói a Scolah.',
		intro: 'Criamos software para escolas, famílias e os programas de proteção social que cuidam delas, e o operamos na nossa nuvem e nos servidores dos nossos clientes. É aqui que contamos como.',
		note: 'Artigos traduzidos automaticamente do inglês.',
	},
} as const;

export const CHROME = {
	en: { blog: 'Blog', about: 'About', home: 'Scolah Engineering home', github: 'Scolah on GitHub', footer: 'Written by the people who build it.', docs: 'Docs', language: 'Language' },
	fr: { blog: 'Blog', about: 'À propos', home: 'Accueil de Scolah Engineering', github: 'Scolah sur GitHub', footer: 'Écrit par celles et ceux qui le construisent.', docs: 'Documentation', language: 'Langue' },
	pt: { blog: 'Blog', about: 'Sobre', home: 'Início do Scolah Engineering', github: 'Scolah no GitHub', footer: 'Escrito por quem constrói.', docs: 'Documentação', language: 'Idioma' },
} as const;

export const ABOUT = {
	en: {
		title: 'About',
		description: 'Who writes the Scolah engineering blog.',
		heading: 'We build Scolah.',
		p1: 'Scolah makes software for the people who look after children and families: the free Scolah app that connects families with their school, and the Scolah Compass suite that social protection programmes use to register households, manage cases, pay benefits and account for every budget line and box of stock.',
		p2: 'Our products run in our cloud and on servers our customers own, in places where the network is the exception rather than the rule. Most of the interesting engineering comes from that combination.',
		p3: 'This blog is where the team writes about how we build and run it. Want to know more about the products? Visit {site} or read the {docs}.',
		docsLink: 'documentation',
		note: undefined,
	},
	fr: {
		title: 'À propos',
		description: 'Qui écrit le blog technique de Scolah.',
		heading: 'Nous construisons Scolah.',
		p1: 'Scolah conçoit des logiciels pour celles et ceux qui prennent soin des enfants et des familles : l’application gratuite Scolah, qui relie les familles à leur école, et la suite Scolah Compass, que les programmes de protection sociale utilisent pour enregistrer les ménages, gérer les dossiers, verser les prestations et rendre compte de chaque ligne budgétaire et de chaque carton de stock.',
		p2: 'Nos produits tournent dans notre cloud et sur des serveurs qui appartiennent à nos clients, dans des endroits où le réseau est l’exception plutôt que la règle. L’essentiel de l’ingénierie intéressante naît de cette combinaison.',
		p3: 'Ce blog est l’endroit où l’équipe raconte comment nous les construisons et les exploitons. Vous voulez en savoir plus sur les produits ? Rendez-vous sur {site} ou consultez la {docs}.',
		docsLink: 'documentation',
		note: 'Page traduite automatiquement de l’anglais.',
	},
	pt: {
		title: 'Sobre',
		description: 'Quem escreve o blog de engenharia da Scolah.',
		heading: 'Nós construímos a Scolah.',
		p1: 'A Scolah cria software para quem cuida de crianças e famílias: o aplicativo gratuito Scolah, que conecta as famílias à escola, e a suíte Scolah Compass, que os programas de proteção social usam para cadastrar famílias, gerenciar casos, pagar benefícios e prestar contas de cada linha do orçamento e de cada caixa do estoque.',
		p2: 'Nossos produtos rodam na nossa nuvem e em servidores dos nossos clientes, em lugares onde a rede é a exceção, e não a regra. A maior parte da engenharia interessante nasce dessa combinação.',
		p3: 'Este blog é onde a equipe conta como construímos e operamos tudo isso. Quer saber mais sobre os produtos? Visite {site} ou leia a {docs}.',
		docsLink: 'documentação',
		note: 'Página traduzida automaticamente do inglês.',
	},
} as const;

export function aboutPath(lang: Lang): string {
	return lang === 'en' ? '/about/' : `/${lang}/about/`;
}

export function docsUrl(lang: Lang): string {
	return lang === 'en' ? 'https://docs.scolah.com' : `https://docs.scolah.com/${lang}/`;
}

export function homePath(lang: Lang): string {
	return lang === 'en' ? '/' : `/${lang}/`;
}

export function postPath(lang: Lang, slug: string): string {
	return lang === 'en' ? `/blog/${slug}/` : `/${lang}/blog/${slug}/`;
}
