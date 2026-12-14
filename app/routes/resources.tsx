import type { Route } from "./+types/resources";
import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import SectionHeaderText from "~/components/SectionHeaderText";
import { buildMeta } from "~/lib/seo";

const TITLE = "Resources | We Summit Mountains";
const DESCRIPTION =
	"Training series and guides from We Summit Mountains on Salesforce, AI and system integration.";

const PUBLISHED = "admin_approval = 1 AND publish_status = 'Published'";

export function meta({ }: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/resources" });
}

interface SeriesPart {
	sf_id: string;
	name: string;
	subtitle: string | null;
	short_description: string | null;
}

interface Series {
	sf_id: string;
	name: string;
	subtitle: string | null;
	short_description: string | null;
	parts: SeriesPart[];
}

// A series is a published article that has published child articles.
export async function loader({ context }: Route.LoaderArgs) {
	const db = context.cloudflare.env.DB;
	const { results: hubs } = await db.prepare(
		`SELECT sf_id, name, subtitle, short_description FROM articles
		WHERE ${PUBLISHED} AND sf_id IN (SELECT parent_article_id FROM articles WHERE parent_article_id IS NOT NULL AND ${PUBLISHED})
		ORDER BY name ASC`
	).all<Omit<Series, "parts">>();

	const series: Series[] = [];
	for (const hub of hubs) {
		const { results: parts } = await db.prepare(
			`SELECT sf_id, name, subtitle, short_description FROM articles
			WHERE parent_article_id = ? AND ${PUBLISHED} ORDER BY article_order ASC, name ASC`
		).bind(hub.sf_id).all<SeriesPart>();
		series.push({ ...hub, parts });
	}
	return { series };
}

type ResourceType = "Training Series" | "Guide" | "Checklist" | "Template" | "Video" | "Article";

interface Resource {
	id: string;
	type: ResourceType;
	topic: string;
	title: string;
	summary: string | null;
	detail: string;
	href: string;
}

const TYPE_ACTION: Record<ResourceType, string> = {
	"Training Series": "START THE SERIES",
	Guide: "READ THE GUIDE",
	Checklist: "GET THE CHECKLIST",
	Template: "GET THE TEMPLATE",
	Video: "WATCH THE VIDEO",
	Article: "READ THE ARTICLE",
};

const TYPE_FILTER: Record<ResourceType, string> = {
	"Training Series": "Training Series",
	Guide: "Guides",
	Checklist: "Checklists",
	Template: "Templates",
	Video: "Videos",
	Article: "Articles",
};

const TYPE_ORDER: ResourceType[] = ["Training Series", "Guide", "Checklist", "Template", "Video", "Article"];

// A series is one resource. Each part of it is a guide.
function toResources(series: Series[]): Resource[] {
	const out: Resource[] = [];
	for (const item of series) {
		const count = item.parts.length;
		out.push({ id: item.sf_id, type: "Training Series", topic: "Salesforce", title: item.name, summary: item.short_description ?? item.subtitle, detail: `${count} parts`, href: `/article/${item.sf_id}` });
		item.parts.forEach((part, index) => {
			out.push({ id: part.sf_id, type: "Guide", topic: "Salesforce", title: part.name, summary: part.short_description ?? part.subtitle, detail: `Part ${index + 1} of ${count}`, href: `/article/${part.sf_id}` });
		});
	}
	return out;
}

export default function Resources() {
	const { series } = useLoaderData<typeof loader>();
	const resources = toResources(series);
	const featured = resources.find((resource) => resource.type === "Training Series") ?? resources[0];
	return (
		<>
			<PageHero />
			{resources.length === 0 && <EmptyState />}
			{featured && <FeaturedResource resource={featured} />}
			{resources.length > 0 && <ResourceGrid resources={resources} />}
		</>
	);
}

function PageHero() {
	return (
		<section id="resources-hero" className="bg-gradient-to-br from-black to-wsm-cliff relative overflow-hidden">
			<div className="pt-28 pb-12 lg:pt-36 lg:pb-16 relative z-10">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="max-w-3xl">
						<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">
							Resources
						</p>
						<h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
							Tools for <span className="text-brand-sky">Your Climb</span>
						</h1>
						<p className="text-lg text-gray-300 leading-relaxed">Training and guides that help you get more from your software.</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function EmptyState() {
	return (
		<section id="resources-empty" className="bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
				<p className="text-lg text-gray-600">New resources are on the way.</p>
			</div>
		</section>
	);
}

function TypeIcon({ type }: { type: ResourceType }) {
	const paths: Record<ResourceType, string> = {
		"Training Series": "M4 6h10v4H4zM7 10v4h10v-4M10 14v4h10v-4H10",
		Guide: "M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5m0-13c2-1.5 5-2 8-1.5v13c-3-.5-6 0-8 1.5m0-13v13",
		Checklist: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2",
		Template: "M4 5h16v14H4zM4 10h16M10 10v9",
		Video: "M4 6h12v12H4zM16 10l4-2v8l-4-2",
		Article: "M6 4h9l4 4v12H6zM14 4v5h5M9 13h7M9 17h7",
	};
	return (
		<span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-wsm-cliff shrink-0">
			<svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#b1e2f5" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d={paths[type]} />
			</svg>
		</span>
	);
}

function FeaturedResource({ resource }: { resource: Resource }) {
	return (
		<section id="resources-featured" className="bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
				<p className="text-wsm-cliff font-medium text-sm uppercase tracking-widest mb-4">Featured Resource</p>
				<div className="flex flex-col lg:flex-row rounded-lg overflow-hidden shadow-lg border border-gray-200">
					<div className="lg:w-2/5 bg-gradient-to-br from-summit-dark to-wsm-cliff min-h-[180px] lg:min-h-[300px] flex items-center justify-center p-8">
						<img src="/images/MountainCompass.svg" alt="" className="max-h-[180px] opacity-90" />
					</div>
					<div className="lg:w-3/5 bg-white p-6 sm:p-10 flex flex-col gap-4">
						<div className="flex flex-wrap items-center gap-2">
							<span className="px-3 py-1 rounded-full bg-brand-sky text-summit-dark text-xs font-bold">{resource.type}</span>
							<span className="px-3 py-1 rounded-full border border-gray-300 text-gray-600 text-xs font-semibold">{resource.topic}</span>
							<span className="text-xs font-semibold text-gray-500">{resource.detail}</span>
						</div>
						<h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">{resource.title}</h2>
						{resource.summary && <p className="text-gray-600 leading-relaxed">{resource.summary}</p>}
						<Link to={resource.href} className="inline-flex self-start items-center px-6 py-3 bg-summit-dark text-white font-semibold hover:bg-wsm-mountain transition-colors">
							{TYPE_ACTION[resource.type]}
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}

function ResourceGrid({ resources }: { resources: Resource[] }) {
	const [active, setActive] = useState<ResourceType | "All">("All");
	// Only the types that have content get a filter.
	const types = TYPE_ORDER.filter((type) => resources.some((resource) => resource.type === type));
	const shown = active === "All" ? resources : resources.filter((resource) => resource.type === active);
	// Filter pills: the same pill as SimplePillSection (bg-gray-50, shadow-md), light blue when selected.
	const chip = (on: boolean) => `px-4 py-2 rounded-full text-sm font-[700] shadow-md transition-colors ${on ? "bg-brand-sky text-summit-dark" : "bg-gray-50 text-gray-700 hover:bg-white"}`;
	return (
		<section id="resources-all" className="bg-gray-100">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
				<SectionHeaderText title1="ALL" title2="RESOURCES" subtitle="Select a type to see what we have." theme="light" vertAlign="center" horzAlign="center" noPad="false" />
				<div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
					<button type="button" onClick={() => setActive("All")} aria-pressed={active === "All"} className={chip(active === "All")}>All</button>
					{types.map((type) => (
						<button key={type} type="button" onClick={() => setActive(type)} aria-pressed={active === type} className={chip(active === type)}>{TYPE_FILTER[type]}</button>
					))}
				</div>
				<div className="flex flex-wrap gap-4 lg:gap-6">
					{shown.map((resource) => (
						<Link key={resource.id} to={resource.href} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-1rem)] rounded-lg bg-white shadow-md border border-gray-200 p-6 flex flex-col gap-4 hover:shadow-lg hover:border-wsm-cliff transition">
							<div className="flex items-center gap-3">
								<TypeIcon type={resource.type} />
								<div>
									<p className="text-sm font-bold text-wsm-cliff uppercase tracking-wider">{resource.type}</p>
									<p className="text-xs font-semibold text-gray-500">{resource.topic} &middot; {resource.detail}</p>
								</div>
							</div>
							<h3 className="text-lg font-bold text-gray-900 leading-snug">{resource.title}</h3>
							{resource.summary && <p className="text-sm text-gray-600 leading-relaxed">{resource.summary}</p>}
							<span className="mt-auto text-sm font-semibold text-wsm-cliff">{TYPE_ACTION[resource.type]} &rarr;</span>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
