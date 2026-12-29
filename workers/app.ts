import { createRequestHandler } from "react-router";
import { runSync } from "../app/lib/sync.server";
import { cleanupRateLimits } from "../app/lib/rateLimit.server";

declare module "react-router" {
	export interface AppLoadContext {
		cloudflare: {
			env: Env;
			ctx: ExecutionContext;
		};
	}
}

const requestHandler = createRequestHandler(
	() => import("virtual:react-router/server-build"),
	import.meta.env.MODE,
);

export default {
	fetch(request, env, ctx) {
		// One address for each page: the bare domain sends visitors and search engines to www.
		// The /api/ addresses answer on both, so a caller that does not follow redirects keeps working.
		const url = new URL(request.url);
		if (url.hostname === "wesummitmountains.com" && !url.pathname.startsWith("/api/") && (request.method === "GET" || request.method === "HEAD")) {
			url.hostname = "www.wesummitmountains.com";
			url.protocol = "https:";
			return Response.redirect(url.toString(), 301);
		}
		return requestHandler(request, {
			cloudflare: { env, ctx },
		});
	},

	async scheduled(event, env, ctx) {
		ctx.waitUntil(
			Promise.all([
				runSync(env).then((result) => {
					console.log(
						`Sync complete (${result.mode}): ${result.contactsSynced} contacts, ${result.articlesSynced} articles, ${result.csatSurveysSynced} csat, ${result.articleRefsSynced} refs upserted; ${result.contactsDeleted}/${result.articlesDeleted}/${result.csatSurveysDeleted}/${result.articleRefsDeleted} deleted`,
					);
				}).catch((error) => {
					console.error("Sync failed:", error);
				}),
				cleanupRateLimits(env.DB).then((deleted) => {
					if (deleted > 0) console.log(`Rate limit cleanup: ${deleted} rows deleted`);
				}).catch((error) => {
					console.error("Rate limit cleanup failed:", error);
				}),
			]),
		);
	},
} satisfies ExportedHandler<Env>;
