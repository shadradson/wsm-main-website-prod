// Search engine data (schema.org JSON-LD) for the service pages and the articles.
import { SITE_URL, SITE_NAME, SITE_LOGO } from "~/lib/seo";

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };

interface Crumb {
	name: string;
	path: string;
}

/** Breadcrumb list. Home is added as the first entry. */
export function breadcrumbSchema(crumbs: Crumb[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: crumb.name,
			item: `${SITE_URL}${crumb.path}`,
		})),
	};
}

export function serviceSchema({ name, description, path }: { name: string; description: string; path: string }) {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		"@id": `${SITE_URL}${path}#service`,
		name,
		serviceType: name,
		description,
		url: `${SITE_URL}${path}`,
		provider: ORGANIZATION,
		areaServed: { "@type": "Country", name: "United States" },
	};
}

export function articleSchema({ headline, description, path, image, author }: {
	headline: string;
	description: string;
	path: string;
	image?: string;
	author?: string;
}) {
	const url = `${SITE_URL}${path}`;
	return {
		"@context": "https://schema.org",
		"@type": "Article",
		"@id": `${url}#article`,
		headline,
		description,
		url,
		mainEntityOfPage: url,
		...(image ? { image } : {}),
		author: author ? { "@type": "Person", name: author, worksFor: ORGANIZATION } : ORGANIZATION,
		publisher: {
			"@type": "Organization",
			"@id": ORGANIZATION["@id"],
			name: SITE_NAME,
			logo: { "@type": "ImageObject", url: SITE_LOGO },
		},
	};
}
