import type { Route } from "./+types/sitemap[.]xml";
import { PUBLISHED, LINKED_ARTICLE } from "~/lib/linkedArticles";

const SITE_URL = "https://www.wesummitmountains.com";

const staticPages = [
	{ path: "/", priority: "1.0", changefreq: "weekly" },
	{ path: "/about-us", priority: "0.8", changefreq: "monthly" },
	{ path: "/expertise", priority: "0.9", changefreq: "monthly" },
	{ path: "/ai-consulting", priority: "0.9", changefreq: "monthly" },
	{ path: "/salesforce-consulting", priority: "0.8", changefreq: "monthly" },
	{ path: "/system-integration-services", priority: "0.8", changefreq: "monthly" },
	{ path: "/fractional-cto-services", priority: "0.8", changefreq: "monthly" },
	// /mountain-rescue is left out on purpose: that page is sent to AEs directly.
	{ path: "/our-clients", priority: "0.8", changefreq: "weekly" },
	{ path: "/case-studies", priority: "0.8", changefreq: "weekly" },
	{ path: "/resources", priority: "0.7", changefreq: "weekly" },
	{ path: "/contact", priority: "0.7", changefreq: "monthly" },
	{ path: "/privacy", priority: "0.3", changefreq: "yearly" },
];

export async function loader({ context }: Route.LoaderArgs) {
	const db = context.cloudflare.env.DB;

	// No lastmod: the site does not store when a page's content last changed, and a wrong date is worse than none.
	// (synced_at is the time of the last sync, and a full sync resets it on every article.)
	// Fetch the published articles the site links to
	const { results: articles } = await db.prepare(
		`SELECT sf_id FROM articles
		WHERE ${PUBLISHED} AND ${LINKED_ARTICLE}`
	).all<{ sf_id: string }>();

	let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

	for (const page of staticPages) {
		xml += `
  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
	}

	for (const article of articles ?? []) {
		xml += `
  <url>
    <loc>${SITE_URL}/article/${article.sf_id}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
	}

	xml += `
</urlset>`;

	return new Response(xml, {
		headers: {
			"Content-Type": "application/xml",
			"Cache-Control": "public, max-age=3600, s-maxage=3600",
		},
	});
}
