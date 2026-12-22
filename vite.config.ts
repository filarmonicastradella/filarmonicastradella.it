import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { mdsvex } from 'mdsvex';
import Icons from 'unplugin-icons/vite';

export default defineConfig({
	plugins: [
		// Icone Iconify come componenti Svelte, impacchettate alla build: nessuna richiesta esterna a runtime.
		Icons({ compiler: 'svelte' }),
		enhancedImages(),
		sveltekit({
			extensions: ['.svelte', '.md'],
			preprocess: [mdsvex({ extensions: ['.md'] })],

			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// Niente fallback: 404.html è la pagina /404, generata con il suo testo (dal 22/12/2026)
			adapter: adapter(),

			// Il CSS è poco (circa 11 kB compressi): incorporato nell'HTML non blocca la prima visualizzazione. Con bundleStrategy
			// 'single' SvelteKit lo ignora: lo incorpora scripts/inline-css.mjs dopo la build (dal 22/12/2026)
			inlineStyleThreshold: Infinity,

			// Un solo file JavaScript invece di una ventina (dal 28/11/2026): se arriva la pagina funziona, se non arriva resta
			// l'HTML completo. Con i file separati bastava che ne mancasse uno perché SvelteKit sostituisse la pagina con
			// l'errore «Internal Error»: lo strumento di test di Google ne scaricava solo alcuni e dava Soft 404
			output: { bundleStrategy: 'single' },

			// Le voci di navigazione puntano a pagine non ancora create: avvisa invece di far fallire la build.
			prerender: {
				// /404 non ha link che la raggiungano: va indicata a mano
				entries: ['*', '/404'],
				handleHttpError: 'warn',
				// Senza eventi in programma /calendario/[id] e /calendario/[id].ics non hanno pagine da generare, e senza articoli in Markdown pubblicati
				// nemmeno /articoli/[category]/[slug]: non è un errore, le altre route sì.
				handleUnseenRoutes: ({ routes, message }) => {
					const optional = ['/calendario/[id]', '/calendario/[id].ics', '/articoli/[category]/[slug]'];
					if (routes.some((route) => !optional.includes(route))) throw new Error(message);
				}
			}
		})
	]
});
