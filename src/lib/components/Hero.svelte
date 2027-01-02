<script lang="ts">
	import resumeUrl from '../../../resume/hugo-hsi-resume.pdf?url';
	import { reveal } from '$lib/actions/reveal';
	import Typewriter from './Typewriter.svelte';
	import Button from './Button.svelte';

	let { onNameVisibilityChange }: { onNameVisibilityChange: (visible: boolean) => void } = $props();
	let typewriterComplete = $state(false);
	/** Notify the navigation when the hero name enters or leaves the viewport. */
	function observeName(node: HTMLElement) {
		if (typeof IntersectionObserver === 'undefined') {
			onNameVisibilityChange(false);
			return;
		}
		const observer = new IntersectionObserver(([entry]) => {
			if (entry) onNameVisibilityChange(entry.isIntersecting);
		});
		observer.observe(node);
		return { destroy: () => observer.disconnect() };
	}
</script>

<section
	class="relative flex min-h-svh flex-col justify-center pt-24 pr-6 pb-16 pl-8 before:pointer-events-none before:absolute before:inset-0 before:bg-[url('/grain.svg')] before:opacity-[0.02] before:content-[''] lg:px-12"
	id="top"
	aria-labelledby="hero-title"
>
	<div
		class="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-8"
	>
		<div class="lg:col-span-8">
			<p
				class="mb-6 text-sm tracking-[0.2em] text-stone uppercase"
				data-reveal
				use:observeName
				use:reveal={{
					ready: typewriterComplete,
					immediate: true,
					delay: 300,
					y: 12,
					duration: 450
				}}
			>
				Hugo Hsi
			</p>
			<h1
				id="hero-title"
				class="mb-8 max-w-2xl font-serif text-4xl leading-[1.1] font-normal md:text-5xl lg:text-6xl"
			>
				<Typewriter
					text="Building interfaces from design to browser."
					onComplete={() => (typewriterComplete = true)}
				/>
			</h1>
			<p
				class="mb-10 max-w-lg text-base leading-[1.625] text-pretty text-slate"
				data-reveal
				use:reveal={{
					ready: typewriterComplete,
					immediate: true,
					delay: 450,
					y: 12,
					duration: 450
				}}
			>
				Frontend developer with a background in communication design. I turn designs into responsive
				websites and interface systems, with fullstack skills for the work behind the UI.
			</p>
			<div class="flex flex-wrap gap-4">
				<Button
					href="#projects"
					entrance={{
						ready: typewriterComplete,
						immediate: true,
						delay: 600,
						y: 12,
						duration: 450
					}}>View my work</Button
				>
				<Button
					href={resumeUrl}
					download="Hugo-Hsi-Resume.pdf"
					variant="outline"
					entrance={{
						ready: typewriterComplete,
						immediate: true,
						delay: 750,
						y: 12,
						duration: 450
					}}>Download resume</Button
				>
			</div>
		</div>
		<aside
			class="max-w-[22rem] font-serif text-sm leading-[1.625] text-pretty text-stone italic lg:col-span-4 lg:ml-auto lg:text-right"
			data-reveal
			use:reveal={{
				ready: typewriterComplete,
				immediate: true,
				delay: 900,
				x: 20,
				y: 0,
				duration: 450
			}}
		>
			<p>
				Beyond the keyboard, I'm a badminton coach, an avid gamer, and an active proponent of taking
				a proper break to do absolutely nothing. <span class="text-gold" aria-hidden="true">”</span>
			</p>
			<span class="mt-5 block font-sans text-[11px] tracking-[0.2em] uppercase not-italic"
				>Brooklyn, New York</span
			>
		</aside>
	</div>
</section>
