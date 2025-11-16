// OpenNext Cloudflare configuration for Soundscribe.ai
// See: https://opennext.js.org/cloudflare/caching
import { defineCloudflareConfig } from "@opennextjs/cloudflare/config";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";

export default defineCloudflareConfig({
	// Adapter: use Cloudflare Pages runtime
	adapter: "cloudflare-pages",
	// Enable the Pages Router integration so Pages handles Next.js routing
	pagesRouter: true,
	// R2 cache with regional layer for better performance
	// Uses "long-lived" mode by default (30-minute ISR/SSG reuse)
	incrementalCache: withRegionalCache(r2IncrementalCache, {
		mode: "long-lived",
	}),
	// Mark Paddle SDK as external - will be resolved at runtime on Cloudflare
	external: ["@paddle/paddle-node-sdk"],
});
