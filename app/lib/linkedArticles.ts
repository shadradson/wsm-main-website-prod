// Which article records get a page of their own.
//
// A record that is Published with Admin Approval can still be one the site only shows as a
// card (a client card, a testimonial) or does not show at all (an older article). Those get
// no article page and no sitemap entry. An article gets a page when a page on the site links
// to it: a case study, a resource series or one of its parts, or an article a route links by Id.

export const PUBLISHED = "admin_approval = 1 AND publish_status = 'Published'";

// Articles a route links by Id.
// Empty for now. Add an Id here when a route links to an article that is not a case study or a series.
export const LINKED_ARTICLE_IDS: string[] = [];

// SQL condition on the articles table (no alias). Use together with PUBLISHED.
export const LINKED_ARTICLE = `(
	(article_category = 'Case Study' AND service IS NOT NULL)
	OR sf_id IN (SELECT parent_article_id FROM articles WHERE parent_article_id IS NOT NULL AND ${PUBLISHED})
	OR parent_article_id IN (SELECT sf_id FROM articles WHERE ${PUBLISHED})
	${LINKED_ARTICLE_IDS.length ? `OR sf_id IN (${LINKED_ARTICLE_IDS.map((id) => `'${id}'`).join(", ")})` : ""}
)`;

// Hidden articles: the page opens for someone who has the address, but no page on the site links to it,
// the sitemap leaves it out, and it asks search engines not to index it. These are the compliance and
// security documents, kept reachable so they can be sent to a client who asks.
export const HIDDEN_ARTICLE_IDS = [
	"a05TP00000Cx4lRYAR", // Security and Compliance (links the four below)
	"a05TP00000ClXHlYAN", // WSM Privacy Policy (client data)
	"a05TP00000AJa6rYAD", // Our Security Policy
	"a05TP00000ClfdVYAR", // WSM Business Continuity Plan
	"a05TP00000D2tSLYAZ", // AI Safety and DevOps Strategy
];
export const HIDDEN_ARTICLE = `sf_id IN (${HIDDEN_ARTICLE_IDS.map((id) => `'${id}'`).join(", ")})`;
