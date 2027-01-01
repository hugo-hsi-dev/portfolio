import { asset } from '$app/paths';

export interface Project {
	title: string;
	category: string;
	accent: 'gold' | 'sage';
	description: string;
	technologies: string[];
	url?: string;
	image?: {
		src: string;
		alt: string;
		fit?: 'logo';
	};
}

export interface TimelineEntry {
	date: string;
	role: string;
	company: string;
	highlights?: string[];
}

export const projects: Project[] = [
	{
		title: 'National Medal of Honor Museum',
		category: 'Client work at Praxis Loop',
		accent: 'gold',
		description:
			'Built and continue to ship the public Next.js and Prismic site: page slices matched to the previous design, search and navigation, forms, and accessibility details such as readable text over photography and complete page titles.',
		technologies: ['Next.js', 'React', 'Tailwind CSS', 'Prismic', 'Playwright'],
		url: 'https://mohmuseum.org/',
		image: { src: asset('/projects/museum.png'), alt: 'National Medal of Honor Museum website' }
	},
	{
		title: '1st Avenue Advisors',
		category: 'Client work at Praxis Loop',
		accent: 'gold',
		description:
			'Built the careers experience on the Next.js site: opportunity listing and detail pages, a validated application form with file upload and error states, and later report and print views.',
		technologies: ['Next.js', 'React', 'Tailwind CSS', 'Prismic'],
		url: 'https://www.1staveadvisors.com/',
		image: {
			src: asset('/projects/advisors.png'),
			alt: '1st Avenue Advisors official Open Graph logo',
			fit: 'logo'
		}
	},
	{
		title: 'Praxis Loop',
		category: 'Company site at Praxis Loop',
		accent: 'gold',
		description:
			'Refined the company website interface, including identity details and an interactive footer, and fixed production build issues on the Next.js app.',
		technologies: ['Next.js', 'React', 'Tailwind CSS'],
		url: 'https://praxisloop.com/'
	},
	{
		title: 'Product dashboard',
		category: 'Product work at Praxis Loop',
		accent: 'gold',
		description:
			'Work on a React dashboard UI: campaign and prospect views, form and import flows, and frontend structure for a TanStack Start app. No public demo link.',
		technologies: ['React', 'TanStack Start', 'Tailwind CSS', 'Playwright']
	},
	{
		title: 'MineCentral',
		category: 'Personal project',
		accent: 'sage',
		description:
			'Built the MineCentral product interface in Next.js, from choosing a hosting plan through Stripe checkout and a dashboard for billing and instance monitoring.',
		technologies: ['Next.js', 'Tailwind CSS', 'Stripe', 'Coolify'],
		url: 'https://www.minecentral.net/',
		image: {
			src: asset('/projects/minecentral.png'),
			alt: 'MineCentral Minecraft server hosting website'
		}
	}
];

export const experience: TimelineEntry[] = [
	{
		date: '2025 — Present',
		role: '[Confirm role title]',
		company: 'Praxis Loop',
		highlights: [
			'Build and maintain client-facing Next.js sites, including the National Medal of Honor Museum and 1st Avenue Advisors.',
			'Implement responsive UI, forms, search, and content-driven pages, then keep layouts stable with visual and accessibility checks.',
			'Contribute frontend work on a product dashboard, including campaign views, import flows, and UI structure.'
		]
	},
	{
		date: '2022 — 2023',
		role: 'Production Designer',
		company: 'Lookout'
	},
	{
		date: '2021 — Present',
		role: 'Badminton Head Coach',
		company: 'Reflex'
	}
];

export const technologies = [
	{
		label: 'Frontend',
		items: [
			'HTML',
			'CSS',
			'JavaScript',
			'TypeScript',
			'React',
			'Next.js',
			'SvelteKit',
			'TanStack Start',
			'Tailwind CSS',
			'shadcn/ui'
		]
	},
	{
		label: 'Full stack',
		items: ['Node.js', 'REST APIs', 'PostgreSQL', 'SQLite', 'SQL', 'Prismic', 'WordPress', 'Stripe']
	},
	{
		label: 'Tooling & quality',
		items: ['Figma', 'Git', 'GitHub', 'Playwright', 'GitHub Actions', 'Vercel', 'Postman']
	}
];
export const education: TimelineEntry[] = [
	{ date: '2024', role: 'Full Stack Web Development Bootcamp', company: 'Columbia University' },
	{ date: '2023', role: 'Bachelor of Fine Arts in Communication Design', company: 'The New School' }
];
