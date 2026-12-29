import type { Route } from "./+types/article.$id";
import { Link, useLoaderData } from "react-router";
import { useEffect, useState } from "react";
import { buildMeta, SITE_URL } from "~/lib/seo";
import { articleSchema, breadcrumbSchema } from "~/lib/structuredData";
import JsonLd from "~/components/JsonLd";
import ArticleCardSection from "~/components/ArticleCardSection";
import { isLightBackground } from "~/components/ClientCardLogo";
import "~/article-v2.css";
import { PAGE_CRUMBS, MAX_TRAIL_DEPTH, buildTrailParam } from "~/lib/types";
import { getRelatedArticles } from "~/lib/relatedArticles.server";
import { PUBLISHED, LINKED_ARTICLE, HIDDEN_ARTICLE, HIDDEN_ARTICLE_IDS } from "~/lib/linkedArticles";
import Transition from "~/components/Transition"
import { div } from "three/tsl";

function markdownToHtml(md: string): string {
	return md
		.replace(/^### (.+)$/gm, "<h3>$1</h3>")
		.replace(/^## (.+)$/gm, "<h2>$1</h2>")
		.replace(/^# (.+)$/gm, "<h1>$1</h1>")
		.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
		.replace(/\*(.+?)\*/g, "<em>$1</em>")
		.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />')
		.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
		.replace(/^- (.+)$/gm, "<li>$1</li>")
		.replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
		.replace(/^(?!<[hluoi])(.*\S.*)$/gm, "<p>$1</p>")
		.replace(/\n{2,}/g, "");
}

interface Article {
	sf_id: string;
	name: string;
	subtitle: string | null;
	short_description: string | null;
	article_body: string | null;
	html_body: string | null;
	article_category: string | null;
	subcategory: string | null;
	author_first_name: string | null;
	author_last_name: string | null;
	author_title: string | null;
	splash_image_url: string | null;
	splash_image_background: string | null;
	publish_status: string | null;
	article_order: number | null;
	vertical_product: string | null;
	service: string | null;
	industry: string | null;
	result_1_value: string | null;
	result_1_label: string | null;
	result_2_value: string | null;
	result_2_label: string | null;
	result_3_value: string | null;
	result_3_label: string | null;
	body_type: string | null;
	admin_approval: number;
	parent_article_id: string | null;
}

interface TocItem {
	id: string;
	title: string;
	level: number;
}

interface SeriesPart {
	sf_id: string;
	name: string;
	subtitle: string | null;
}


// The article HTML marks each section with an id and a title. The contents list is built from them.
function buildToc(html: string | null): TocItem[] {
	if (!html) return [];
	const items: TocItem[] = [];
	// The title must be the section's own header. A section with no header gives no entry.
	const pattern = /<div class="(sub_section_outer|section_outer)"[^>]*\bid="([^"]+)"[^>]*>\s*<div class="(?:sub_)?section_header">\s*<h[23] class="(?:sub_)?section_title">([\s\S]*?)<\/h[23]>/g;
	let match: RegExpExecArray | null;
	while ((match = pattern.exec(html)) !== null) {
		const title = match[3].replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim();
		if (title) items.push({ id: match[2], title, level: match[1] === "section_outer" ? 1 : 2 });
	}
	// With no top-level section, the sub sections are the top level.
	if (!items.some((item) => item.level === 1)) return items.map((item) => ({ ...item, level: 1 }));
	return items;
}

function readingMinutes(html: string | null): number {
	const words = (html ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}


// Search description: the record's own text when it is long enough to describe the page,
// otherwise the first paragraph of the body, cut at a word near 155 characters.
function metaDescription(article: Article): string {
	const usable = (v: string | null | undefined) => (v && v !== "null" ? v.trim() : "");
	const short = usable(article.short_description);
	const subtitle = usable(article.subtitle);
	if (short.length >= 50) return short;
	if (subtitle.length >= 50) return subtitle;
	const body = usable(article.html_body) || usable(article.article_body);
	const para = body.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? "";
	const text = para
		.replace(/<[^>]+>/g, "")
		.replace(/&nbsp;/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&#39;|&rsquo;/g, "'")
		.replace(/&quot;/g, '"')
		.replace(/\s+/g, " ")
		.trim();
	if (text.length >= 50) {
		if (text.length <= 160) return text;
		const cut = text.slice(0, 156);
		return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "...";
	}
	return short || subtitle || "An article from We Summit Mountains.";
}

export function meta({ data }: Route.MetaArgs) {
	if (!data?.article) {
		return [{ title: "Article Not Found | We Summit Mountains" }];
	}
	const { article } = data;
	const title = `${article.name} | We Summit Mountains`;
	const description = metaDescription(article);
	const tags = buildMeta({
		title,
		description,
		path: `/article/${article.sf_id}`,
		image: article.splash_image_url ?? undefined,
	});
	// A hidden article stays out of search results.
	if (HIDDEN_ARTICLE_IDS.includes(article.sf_id)) {
		return tags.map((tag) => ("name" in tag && tag.name === "robots" ? { name: "robots", content: "noindex, nofollow" } : tag));
	}
	return tags;
}

export async function loader({ context, params, request }: Route.LoaderArgs) {
	const db = context.cloudflare.env.DB;
	const id = params.id;
	const url = new URL(request.url);
	const trailParam = url.searchParams.get("trail") ?? "";

	const article = await db.prepare(
		`SELECT sf_id, name, subtitle, short_description, article_body, html_body,
			article_category, subcategory, author_first_name, author_last_name, author_title,
			splash_image_url, splash_image_background, publish_status, article_order,
			vertical_product, service, industry, body_type, admin_approval, parent_article_id,
			result_1_value, result_1_label, result_2_value, result_2_label, result_3_value, result_3_label
		FROM articles
		WHERE sf_id = ?
			AND admin_approval = 1
			AND publish_status = 'Published'
			AND (${LINKED_ARTICLE} OR ${HIDDEN_ARTICLE})`
	).bind(id).first<Article>();

	if (!article) {
		throw new Response("Not Found", { status: 404 });
	}

	// A link in the body to this site's own domain becomes a site-relative link, so it stays on the host that serves the page.
	const ownLinks = /href=(["'])https?:\/\/(?:www\.)?wesummitmountains\.com(?=[\/"'?#])\/?/gi;
	if (article.html_body) article.html_body = article.html_body.replace(ownLinks, "href=$1/");
	if (article.article_body) article.article_body = article.article_body.replace(ownLinks, "href=$1/");

	// A group with no published articles is left out, so the page shows no empty related section.
	const relatedGroups = (await getRelatedArticles(db, id, article.name, article.article_category))
		.filter((group) => group.articles.length > 0);

	// Resolve breadcrumb trail — fetch article names for sf_ids in the trail
	const trailParts = trailParam ? trailParam.split(",").slice(-MAX_TRAIL_DEPTH) : [];
	const breadcrumbs: { label: string; path: string }[] = [];

	// Always start with Home
	breadcrumbs.push({ label: "Home", path: "/" });

	// Separate page slugs from article sf_ids
	const articleIds = trailParts.filter((p) => !PAGE_CRUMBS[p]);
	const pageSlugs = trailParts.filter((p) => PAGE_CRUMBS[p] && p !== "home");

	// Add the page crumb (first non-home one found)
	if (pageSlugs.length > 0) {
		const page = PAGE_CRUMBS[pageSlugs[0]];
		breadcrumbs.push({ label: page.label, path: page.path });
	}

	// Fetch names for article sf_ids in one query
	if (articleIds.length > 0) {
		const placeholders = articleIds.map(() => "?").join(",");
		const { results: crumbArticles } = await db.prepare(
			`SELECT sf_id, name FROM articles WHERE sf_id IN (${placeholders})`
		).bind(...articleIds).all<{ sf_id: string; name: string }>();

		// Maintain trail order
		const nameMap = new Map((crumbArticles ?? []).map((a) => [a.sf_id, a.name]));
		for (const aid of articleIds) {
			const name = nameMap.get(aid);
			if (name) {
				// Build the trail up to this article for its link
				const idx = trailParts.indexOf(aid);
				const subTrail = trailParts.slice(0, idx + 1).join(",");
				breadcrumbs.push({ label: name, path: `/article/${aid}?trail=${encodeURIComponent(subTrail)}` });
			}
		}
	}

	// The trail to pass to related article links (current trail + this article)
	const nextTrail = buildTrailParam(trailParam, id);

	// Series: an article with a parent is one part of the parent's series. An article with parts is the series page.
	const partsOf = async (parentId: string) => (await db.prepare(
		`SELECT sf_id, name, subtitle FROM articles WHERE parent_article_id = ? AND ${PUBLISHED} ORDER BY article_order ASC, name ASC`
	).bind(parentId).all<SeriesPart>()).results ?? [];

	let series: { hub: { sf_id: string; name: string }; parts: SeriesPart[]; index: number } | null = null;
	if (article.parent_article_id) {
		const hub = await db.prepare(
			`SELECT sf_id, name FROM articles WHERE sf_id = ? AND ${PUBLISHED}`
		).bind(article.parent_article_id).first<{ sf_id: string; name: string }>();
		if (hub) {
			const parts = await partsOf(hub.sf_id);
			series = { hub, parts, index: parts.findIndex((part) => part.sf_id === id) };
		}
	}
	const ownParts = await partsOf(id);

	const bodyHtml = article.html_body?.trim() ? article.html_body : article.article_body;

	return {
		article,
		relatedGroups,
		breadcrumbs,
		trail: trailParam,
		nextTrail,
		toc: buildToc(article.html_body),
		minutes: readingMinutes(bodyHtml),
		series,
		ownParts,
	};
}

export default function ArticlePage() {
	const { article, relatedGroups, breadcrumbs, nextTrail, toc, minutes, series, ownParts } = useLoaderData<typeof loader>();
	const [activeId, setActiveId] = useState<string | null>(null);
	const [zoomed, setZoomed] = useState<{ src: string; alt: string } | null>(null);

	// Mark the section that is in view in the contents list.
	useEffect(() => {
		if (toc.length === 0) return;
		const onScroll = () => {
			let current: string | null = null;
			for (const item of toc) {
				const el = document.getElementById(item.id);
				if (el && el.getBoundingClientRect().top <= 140) current = item.id;
			}
			setActiveId(current);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [toc]);

	// A click on an image in the article opens it larger.
	const onBodyClick = (event: React.MouseEvent<HTMLDivElement>) => {
		const target = event.target as HTMLElement;
		if (target instanceof HTMLImageElement) setZoomed({ src: target.src, alt: target.alt });
	};

	const label = series && series.index >= 0
		? `${series.hub.name} \u00b7 Part ${series.index + 1}${series.parts.length > 1 ? ` of ${series.parts.length}` : ""}`
		: ownParts.length > 0 ? "Series" : article.article_category === "Blog Post" ? "Article" : article.article_category;
	const previous = series && series.index > 0 ? series.parts[series.index - 1] : null;
	const next = series && series.index >= 0 && series.index < series.parts.length - 1 ? series.parts[series.index + 1] : null;

	const bodyType = article.body_type?.trim() ?? "";
	const hasHtml = !!article.html_body?.trim();
	// Result tiles show on case studies only, and only the results that have a value.
	const caseStudyResults = article.article_category !== "Case Study" ? [] : [
		{ value: article.result_1_value, label: article.result_1_label },
		{ value: article.result_2_value, label: article.result_2_label },
		{ value: article.result_3_value, label: article.result_3_label },
	].filter((result) => !!result.value);
	const hasBody = !!article.article_body?.trim();

	// Render Mermaid diagrams after body content is injected
	useEffect(() => {
		const timer = setTimeout(() => {
			const mermaidElements = document.querySelectorAll<HTMLElement>(".mermaid, pre.mermaid, code.language-mermaid");
			console.log("Mermaid: found", mermaidElements.length, "elements");
			if (mermaidElements.length === 0) return;

			// Strip \r from Windows line endings, remove LWC attributes, reset processed state
			mermaidElements.forEach((el) => {
				if (el.getAttribute("data-mermaid-src")) {
					el.textContent = el.getAttribute("data-mermaid-src")!;
					el.removeAttribute("data-processed");
				} else {
					el.textContent = (el.textContent ?? "").replace(/\r/g, "");
					el.setAttribute("data-mermaid-src", el.textContent ?? "");
				}
				Array.from(el.attributes).forEach((attr) => {
					if (attr.name.startsWith("lwc-")) el.removeAttribute(attr.name);
				});
			});

			import("mermaid").then(async (m) => {
				m.default.initialize({
					startOnLoad: false,
					theme: "base",
					securityLevel: "sandbox",
					fontFamily: "Montserrat, sans-serif",
					fontSize: 14,
					htmlLabels: false,
					themeVariables: {
						primaryColor: "#333333",
						primaryTextColor: "#ffffff",
						primaryBorderColor: "#666666",
						secondaryColor: "#555555",
						secondaryTextColor: "#ffffff",
						secondaryBorderColor: "#888888",
						tertiaryColor: "#777777",
						tertiaryTextColor: "#ffffff",
						tertiaryBorderColor: "#999999",
						lineColor: "#444444",
						fontFamily: "Montserrat, sans-serif",
						fontSize: "14px",
						background: "#ffffff",
						mainBkg: "#222222",
						nodeBorder: "#666666",
						noteBkgColor: "#eeeeee",
						noteTextColor: "#000000",
						noteBorderColor: "#aaaaaa",
						edgeLabelBackground: "#ffffff",
						clusterBkg: "#e0e0e0",
						clusterBorder: "#999999",
						titleColor: "#000000",
					},
				});
				await m.default.run({ nodes: mermaidElements });
			}).catch((err) => console.error("Mermaid render error:", err));
		}, 100);

		return () => clearTimeout(timer);
	}, [article.sf_id]);

	// Search engine breadcrumb: where the article sits on the site, not the path the visitor took.
	const articlePath = `/article/${article.sf_id}`;
	const sectionCrumbs = article.article_category === "Case Study"
		? [{ name: "Case Studies", path: "/case-studies" }]
		: series
			? [{ name: "Resources", path: "/resources" }, { name: series.hub.name, path: `/article/${series.hub.sf_id}` }]
			: ownParts.length > 0 ? [{ name: "Resources", path: "/resources" }] : [];

	const bodyClass = "article-body min-h-[300px]";
	const body = bodyType === "HTML" && hasHtml ? (
		<div className={bodyClass} onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: article.html_body! }} />
	) : bodyType === "Rich Text" && hasBody ? (
		<div className={bodyClass} onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: article.article_body! }} />
	) : (bodyType === "MD" || bodyType === "Markdown") && hasHtml ? (
		<div className={bodyClass} onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: markdownToHtml(article.html_body!) }} />
	) : hasHtml ? (
		<div className={bodyClass} onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: article.html_body! }} />
	) : hasBody ? (
		<div className={bodyClass} onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: article.article_body! }} />
	) : (
		<p className="text-gray-500 min-h-[300px]">Full content coming soon.</p>
	);

	const tocLinks = (onSelect?: () => void) => (
		<ul className="flex flex-col gap-1">
			{toc.map((item) => (
				<li key={item.id}>
					<a
						href={`#${item.id}`}
						onClick={onSelect}
						className={`block border-l-2 py-1.5 text-sm leading-snug transition-colors ${item.level === 1 ? "pl-3 font-bold" : "pl-6"} ${activeId === item.id ? "border-brand-sky text-wsm-cliff font-bold" : "border-gray-200 text-gray-600 hover:text-gray-900"}`}
					>
						{item.title}
					</a>
				</li>
			))}
		</ul>
	);

	return (
		<div className="article-v2 bg-white relative">
			<JsonLd data={articleSchema({
				headline: article.name,
				description: metaDescription(article),
				path: articlePath,
				image: article.splash_image_url ?? undefined,
				author: [article.author_first_name, article.author_last_name].filter(Boolean).join(" ") || undefined,
			})} />
			<JsonLd data={breadcrumbSchema([...sectionCrumbs, { name: article.name, path: articlePath }])} />
			{/* Top section */}
			<section id="article-hero" className="bg-gradient-to-br from-black to-wsm-cliff relative overflow-hidden">
				<div className="pt-28 pb-12 lg:pt-36 lg:pb-16 relative z-10">
					<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-row justify-between items-center gap-8">
						<div className="max-w-3xl">
							{/* Breadcrumbs */}
							<nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs sm:text-sm mb-5 text-gray-400">
								{breadcrumbs.map((crumb, i) => (
									<span key={i} className="flex items-center gap-1">
										{i > 0 && <span aria-hidden="true">/</span>}
										<Link to={crumb.path} className="hover:text-white transition-colors">{crumb.label}</Link>
									</span>
								))}
								{series && (
									<span className="flex items-center gap-1">
										<span aria-hidden="true">/</span>
										<Link to={`/article/${series.hub.sf_id}`} className="hover:text-white transition-colors">{series.hub.name}</Link>
									</span>
								)}
							</nav>

							<div className="flex flex-wrap items-center gap-2 mb-4">
								{label && (
									<span className="text-brand-sky font-medium text-sm uppercase tracking-widest">{label}</span>
								)}
								{article.service && (
									<span className="px-3 py-1 rounded-full bg-brand-sky text-summit-dark text-xs font-bold">{article.service}</span>
								)}
								{article.service && article.industry && (
									<span className="px-3 py-1 rounded-full border border-white/30 text-wsm-glacier text-xs font-semibold">{article.industry}</span>
								)}
								{!article.service && article.subcategory && (
									<span className="px-3 py-1 rounded-full border border-white/30 text-wsm-glacier text-xs font-semibold">{article.subcategory}</span>
								)}
								{!article.service && article.vertical_product && (
									<span className="px-3 py-1 rounded-full border border-white/30 text-wsm-glacier text-xs font-semibold">{article.vertical_product}</span>
								)}
							</div>

							<h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
								{article.name}
							</h1>

							{article.subtitle && (
								<p className="text-xl text-wsm-glacier font-semibold mb-4">{article.subtitle}</p>
							)}

							{article.short_description && (
								<p className="text-lg text-gray-300 leading-relaxed mb-6">{article.short_description}</p>
							)}

							<p className="text-sm text-gray-300">
								{article.author_first_name && (
									<>
										By <span className="font-bold text-white">{article.author_first_name} {article.author_last_name}</span>
										{article.author_title && `, ${article.author_title}`}
										<span aria-hidden="true"> &middot; </span>
									</>
								)}
								{minutes} min read
							</p>

							{/* Case study result tiles: the same Result fields and text styles as the cards on the Case Studies page. */}
							{caseStudyResults.length > 0 && (
								<div id="article-results" className="mt-8 pt-6 border-t border-[#ffffff22] flex flex-col sm:flex-row gap-5 sm:gap-8">
									{caseStudyResults.map((result) => (
										<div key={result.value + result.label} className="sm:flex-1">
											<p className="text-2xl sm:text-3xl font-bold text-brand-sky">{result.value}</p>
											<p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mt-1">{result.label}</p>
										</div>
									))}
								</div>
							)}
						</div>

						{article.splash_image_url && (
							<div className="hidden md:flex items-center justify-center rounded-lg px-6 py-4 shrink-0" style={{ backgroundColor: isLightBackground(article.splash_image_background) ? "#ffffff" : "#111111" }}>
								<img
									src={article.splash_image_url}
									alt={article.name}
									className="object-contain w-[20vw] max-w-[300px] max-h-[120px]"
								/>
							</div>
						)}
					</div>
				</div>
			</section>

			{/* Body */}
			{(hasHtml || hasBody) && (
				<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 lg:flex lg:gap-16">
					<div className="min-w-0 max-w-[46rem] lg:flex-1">
						{/* Contents list on small screens */}
						{toc.length > 2 && (
							<details className="lg:hidden mb-8 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
								<summary className="font-bold text-summit-dark cursor-pointer">Contents</summary>
								<div className="mt-3">{tocLinks()}</div>
							</details>
						)}

						{body}

						{/* The parts of a series page */}
						{ownParts.length > 0 && (
							<div className="mt-12">
								<h2 className="text-sm font-bold uppercase tracking-widest text-wsm-cliff mb-4">In this series</h2>
								<ol className="flex flex-col gap-3">
									{ownParts.map((part, i) => (
										<li key={part.sf_id}>
											<Link to={`/article/${part.sf_id}`} className="group flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:border-brand-sky transition-colors">
												<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-wsm-cliff text-white font-bold">{i + 1}</span>
												<span className="min-w-0">
													<span className="block font-bold text-summit-dark group-hover:text-wsm-cliff">{part.name}</span>
													{part.subtitle && <span className="block text-sm text-gray-600">{part.subtitle}</span>}
												</span>
												<span className="ml-auto text-wsm-cliff font-bold" aria-hidden="true">&rarr;</span>
											</Link>
										</li>
									))}
								</ol>
							</div>
						)}

						{/* Previous and next part */}
						{series && (previous || next) && (
							<nav aria-label="Series" className="mt-12 flex flex-col sm:flex-row gap-4">
								{previous ? (
									<Link to={`/article/${previous.sf_id}`} className="sm:flex-1 rounded-lg border border-gray-200 p-5 hover:border-brand-sky transition-colors">
										<span className="block text-xs font-bold uppercase tracking-widest text-gray-500">&larr; Previous</span>
										<span className="block mt-1 font-bold text-summit-dark">{previous.name}</span>
									</Link>
								) : <span className="sm:flex-1" />}
								{next && (
									<Link to={`/article/${next.sf_id}`} className="sm:flex-1 rounded-lg bg-wsm-cliff p-5 text-right hover:bg-summit-dark transition-colors">
										<span className="block text-xs font-bold uppercase tracking-widest text-wsm-glacier">Next &rarr;</span>
										<span className="block mt-1 font-bold text-white">{next.name}</span>
									</Link>
								)}
							</nav>
						)}
						{series && (
							<p className="mt-6 text-sm">
								<Link to={`/article/${series.hub.sf_id}`} className="font-bold text-wsm-cliff hover:underline">&larr; All parts of {series.hub.name}</Link>
							</p>
						)}
					</div>

					{/* Contents list on wide screens */}
					<aside className="hidden lg:block lg:w-64 lg:shrink-0">
						{toc.length > 2 && (
							<div className="sticky top-28">
								<p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">On this page</p>
								{tocLinks()}
							</div>
						)}
					</aside>
				</div>
			)}

			{/* Large image view */}
			{zoomed && (
				<button
					type="button"
					aria-label="Close image"
					onClick={() => setZoomed(null)}
					className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 cursor-zoom-out"
				>
					<img src={zoomed.src} alt={zoomed.alt} className="max-h-full max-w-full rounded-lg shadow-2xl" />
				</button>
			)}

			{/* Transition */}
			{relatedGroups.length > 0 && (
				<Transition
					type="mountains"
					bgtop="transparent"
					mountaincolor="#6c707a"
					mountaincolor2="#383b44"
					mountaincolor3="#000000"
				/>
			)}
			{/* Transition */}
			{relatedGroups.length === 0 && (
				<div className="h-20">
				</div>
			)}

			{/* Related Articles — grouped by relationship type */}
			{relatedGroups.map((group, i) => (
				<ArticleCardSection
					key={i}
					id={`related-${i}`}
					title1={group.title.toUpperCase()}
					subtitle={group.subtitle}
					articles={group.articles}
					theme="dark"
					dots
					trail={nextTrail}
					cardType="regular_no_img"
				/>
			))}
		</div>
	);
}
