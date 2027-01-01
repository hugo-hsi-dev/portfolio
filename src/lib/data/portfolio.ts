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
}

export const projects: Project[] = [
	{
		title: '1st Avenue Advisors',
		category: 'Client work at Praxis Loop',
		accent: 'gold',
		description:
			'Translated Figma designs into responsive Next.js and Tailwind components, using shadcn/ui for the interface and connecting frontend forms with backend mailing services.',
		technologies: ['Next.js', 'Tailwind CSS', 'shadcn/ui', 'Figma'],
		url: 'https://www.1staveadvisors.com/',
		image: {
			src: asset('/projects/advisors.png'),
			alt: '1st Avenue Advisors official Open Graph logo',
			fit: 'logo'
		}
	},
	{
		title: 'National Medal of Honor Museum',
		category: 'Client work at Praxis Loop',
		accent: 'gold',
		description:
			'Rebuilt the public site around a Next.js and Tailwind frontend, migrated 3,500 pages from WordPress to Prismic, and added Playwright visual checks in GitHub Actions to catch unintended layout changes.',
		technologies: ['Next.js', 'Tailwind CSS', 'Prismic', 'Playwright'],
		url: 'https://mohmuseum.org/',
		image: { src: asset('/projects/museum.png'), alt: 'National Medal of Honor Museum website' }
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
		role: 'Frontend Developer',
		company: 'Praxis Loop'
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
