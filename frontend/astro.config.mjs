// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://b0unc.github.io',
	base: '/personal-website',
	vite: {
		plugins: [tailwindcss()],
	},
});
