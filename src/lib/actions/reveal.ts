import type { Action } from 'svelte/action';
import { on } from 'svelte/events';
import { prefersReducedMotion } from 'svelte/motion';

export type RevealOptions = {
	delay?: number;
	x?: number;
	y?: number;
	duration?: number;
	immediate?: boolean;
	ready?: boolean;
};

/** Enhance HTML with a one-time CSS entrance; no-JS and reduced-motion stay visible. */
export const reveal: Action<HTMLElement, RevealOptions | false | undefined> = (
	node,
	options = {}
) => {
	if (typeof window === 'undefined') return;
	let revealed = false;
	let observer: IntersectionObserver | undefined;
	let removeListeners: (() => void)[] = [];
	node.setAttribute('data-reveal', '');

	function clearAnimation() {
		for (const remove of removeListeners) remove();
		removeListeners = [];
		node.classList.remove('animate-reveal');
		for (const property of ['--reveal-delay', '--reveal-x', '--reveal-y', '--reveal-duration']) {
			node.style.removeProperty(property);
		}
	}

	function cancel() {
		clearAnimation();
		node.classList.remove('reveal-waiting');
		observer?.disconnect();
		observer = undefined;
	}

	function complete() {
		node.classList.add('reveal-complete');
	}

	/** Consume the entrance even when reduced motion skips or cancels it. */
	function animate() {
		cancel();
		revealed = true;
		if (options === false || prefersReducedMotion.current) {
			complete();
			return;
		}
		const { delay = 0, x = 0, y = 40, duration = 600 } = options;
		node.style.setProperty('--reveal-delay', `${delay}ms`);
		node.style.setProperty('--reveal-x', `${x}px`);
		node.style.setProperty('--reveal-y', `${y}px`);
		node.style.setProperty('--reveal-duration', `${duration}ms`);
		const finished = (event: AnimationEvent) => {
			if (event.target === node && event.animationName === 'reveal') {
				complete();
				clearAnimation();
			}
		};
		removeListeners = [on(node, 'animationend', finished), on(node, 'animationcancel', finished)];
		node.classList.add('animate-reveal');
	}

	function refresh() {
		cancel();
		if (options === false) {
			complete();
			return;
		}
		if (revealed) return;
		if (prefersReducedMotion.current) {
			revealed = true;
			complete();
			return;
		}
		if (options.ready === false) {
			if (!options.immediate || window.scrollY < window.innerHeight) {
				node.classList.add('reveal-waiting');
			} else {
				complete();
			}
			return;
		}
		if (options.immediate) {
			revealed = true;
			if (window.scrollY < window.innerHeight) animate();
			else complete();
			return;
		}
		if (typeof IntersectionObserver === 'undefined') {
			complete();
			return;
		}
		observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) animate();
			},
			{ threshold: 0.1 }
		);
		observer.observe(node);
	}

	refresh();
	return {
		update(value = {}) {
			options = value;
			refresh();
		},
		destroy() {
			cancel();
			complete();
		}
	};
};
