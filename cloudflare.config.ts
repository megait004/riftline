import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
	worker: {
		name: "riftline-duel-7f42",
		compatibilityDate: "2026-06-01",
		entrypoint: "cloud/room.js",
		workersDev: true,
		previewUrls: false,
		env: {
			ROOMS: bindings.durableObject({
				/**
				 * cf migrate: `ROOMS` binds to `Handshake`, which this Worker exports. Use `exports.Handshake` from `cloudflare:workers` (or `ctx.exports.Handshake`) instead: it's typed, and in a Preview it stays inside the Preview. Then remove `ROOMS` from `worker.env`.
				 * @see https://developers.cloudflare.com/workers/runtime-apis/context/#exports
				 */
				worker: "riftline-duel-7f42",
				exportName: "Handshake",
			}),
		},
		exports: {
			Handshake: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
