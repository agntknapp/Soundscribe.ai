// OpenNext Cloudflare configuration for Soundscribe.ai
// See: https://opennext.js.org/cloudflare/caching
import { defineCloudflareConfig } from "@opennextjs/cloudflare/config";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";

export default defineCloudflareConfig({
	// R2 cache with regional layer for better performance
	// Uses "long-lived" mode by default (30-minute ISR/SSG reuse)
	incrementalCache: withRegionalCache(r2IncrementalCache, {
		mode: "long-lived",
	}),
	// Force bundle Radix UI dependencies to avoid runtime module errors
	cloudFront: {
		externalDependencies: ["@radix-ui/react-toast"],
	},
});
