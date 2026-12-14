import type { Route } from "./+types/our-clients";
import { useLoaderData } from "react-router";
import ParticleDots from "~/components/ParticleDots";
import { WSM_LOGO_PATH } from "~/lib/svgPaths";
import ArticleCardSection from "~/components/ArticleCardSection";
import { buildMeta } from "~/lib/seo";
import CsatCardSection from "~/components/CsatCardSection";
import { WEBSITE_CSAT_SURVEYS_SQL } from "~/lib/csatSurveys.server";
import type { Article, CsatSurvey } from "~/lib/types";

const TITLE = "Our Clients | We Summit Mountains";
const DESCRIPTION =
	"70+ companies have trusted We Summit Mountains with their software processes since 2023. See the insurance, finance, healthcare and legal companies we build for.";

export function meta({}: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/our-clients" });
}

// Card order: current customers first (a project still in progress leads), then the newest project end date.
export async function loader({ context }: Route.LoaderArgs) {
	const db = context.cloudflare.env.DB;

	// One grid. No card on this page has a link (no_detail = 1).
	const { results: implResults } = await db.prepare(
		`SELECT sf_id, name, subtitle, short_description, article_body, html_body,
			article_category, subcategory, author_first_name, author_last_name, author_title,
			splash_image_url, splash_image_background, publish_status, article_order,
			vertical_product, admin_approval,
			1 AS no_detail
		FROM articles
		WHERE admin_approval = 1
			AND publish_status = 'Published'
			AND (article_category = 'Successful Implementation'
				OR (article_category = 'Customer Success Story'
					AND length(trim(COALESCE(article_body, '') || COALESCE(html_body, ''))) > 0))
		ORDER BY client_is_current DESC,
			CASE WHEN project_end_date IS NULL THEN client_is_current ELSE 0 END DESC,
			project_end_date DESC, article_order ASC`
	).all<Article>();

	const { results: csatResults } = await db.prepare(WEBSITE_CSAT_SURVEYS_SQL).all<CsatSurvey>();

	return { implArticles: implResults ?? [], csatSurveys: csatResults ?? [] };
}

export default function OurClients() {
	const { implArticles, csatSurveys } = useLoaderData<typeof loader>();
	return (
		<>
			<PageHero />
			<CsatCardSection
				surveys={csatSurveys}
				title1="WHAT OUR"
				title2="CLIENTS SAY"
				subtitle="Real feedback from the people at the tops of their mountains."
				id="our-clients-csat"
				dots={true}
				theme="dark"
				headerAlign="left"
			/>
			<ArticleCardSection
				id="implementations-grid"
				title1="THE COMPANIES"
				title2="WE BUILD FOR"
				subtitle="Insurance, finance, healthcare, legal and more."
				articles={implArticles}
				emptyText="No implementation stories yet."
				theme="dark"
				dots
				trail="our-clients"
				cardType="client"
			/>
		</>
	);
}

function PageHero() {
	return (
		<section id="stories-hero" className="bg-gradient-to-br from-black to-wsm-mountain relative overflow-hidden">
			<div className="hidden md:block">
				<ParticleDots
					particleCount={330}
					color="#ffffff22"
					lineColor="#ffffff"
					repelRadius={180}
					repelStrength={0.08}
					linkDistance={90}
					svgLinkDistance={30}
					svgPath={WSM_LOGO_PATH}
					svgScale={3.2}
					svgOffsetX={-200}
					svgOffsetY={45}
					svgPoints={220}
					attractStrength={0.0005}
					svgFit="none"
					svgAlign="right"
				/>
			</div>
			<div className="pt-28 pb-12 lg:pt-36 lg:pb-16 relative z-10">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="max-w-3xl">
						<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">
							Our Clients
						</p>
						<h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
							Our Clients,{" "}
							<span className="text-brand-sky">Their Wins</span>
						</h1>
						<p className="text-lg text-gray-300 leading-relaxed">
							70+ companies have trusted us with their software processes since 2023.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

