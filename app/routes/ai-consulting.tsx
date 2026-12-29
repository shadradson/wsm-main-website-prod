import type { Route } from "./+types/ai-consulting";
import { useLoaderData } from "react-router";
import ParticleDots from "~/components/ParticleDots";
import { MOUNTAIN_POINTS_PATH } from "~/lib/svgPaths";
import { buildMeta } from "~/lib/seo";
import { breadcrumbSchema, serviceSchema } from "~/lib/structuredData";
import JsonLd from "~/components/JsonLd";
import SectionHeaderText from "~/components/SectionHeaderText";
import ArticleCardSection from "~/components/ArticleCardSection";
import type { ArticleRef } from "~/lib/types";
import { articleRefToCardData } from "~/lib/types";

const TITLE = "AI Consulting in Dallas, TX | We Summit Mountains";
const DESCRIPTION =
	"AI consulting from a Dallas team: document intelligence, chatbots, Agentforce, workflow automation and LLM integrations, on-premise or in the cloud.";

const AI_ARTICLE_ID = "a05TP00000APBgsYAH";

export function meta({ }: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/ai-consulting" });
}

export async function loader({ context }: Route.LoaderArgs) {
	const db = context.cloudflare.env.DB;

	const { results } = await db.prepare(`
		SELECT ar.name AS ref_name, ar.ref_order,
			a.sf_id AS child_sf_id, a.name AS child_name,
			a.short_description AS child_short_description,
			a.splash_image_url AS child_splash_image_url
		FROM article_references ar
		JOIN articles a ON a.sf_id = ar.child_article_id
		WHERE ar.parent_or_primary_id = ?
			AND a.admin_approval = 1 AND a.publish_status = 'Published'
		ORDER BY ar.ref_order ASC
	`).bind(AI_ARTICLE_ID).all<ArticleRef>();

	return { articleRefs: results ?? [] };
}

export default function AiConsulting() {
	const { articleRefs } = useLoaderData<typeof loader>();

	return (
		<>
			<JsonLd data={serviceSchema({ name: "AI Consulting", description: DESCRIPTION, path: "/ai-consulting" })} />
			<JsonLd data={breadcrumbSchema([{ name: "What We Do", path: "/expertise" }, { name: "AI Consulting", path: "/ai-consulting" }])} />
			<PageHero />
			<WhatWeDoSection articleRefs={articleRefs.slice(0, 6)} />
			<CapabilitiesSection articleRefs={articleRefs} />
		</>
	);
}

function PageHero() {
	return (
		<section id="ai-hero" className="bg-gradient-to-tl from-summit-dark to-wsm-cliff lg:min-h-[24rem] relative overflow-hidden">
			{/* The same dot mountain as the Salesforce Consulting and System Integration heroes. */}
			<div className="hidden md:block">
				<ParticleDots
					particleCount={380}
					color="#ffffff33"
					lineColor="#ffffff44"
					repelRadius={180}
					repelStrength={0.1}
					linkDistance={100}
					svgLinkDistance={100}
					svgPath={MOUNTAIN_POINTS_PATH}
					svgScale={1}
					svgOffsetX={300}
					svgOffsetY={30}
					svgPoints={500}
					attractStrength={0.015}
					svgFit="height"
					svgAlign="right"
				/>
			</div>
			<div className="pt-20 pb-12 lg:pt-28 lg:pb-16 relative z-10">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="max-w-3xl">
						<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">
							Service
						</p>
						<h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
							AI{" "}
							<span className="text-brand-sky">Consulting</span>
						</h1>
						<p className="text-lg text-gray-300 leading-relaxed">
							On-premise and cloud-based AI that actually works for your business — agentic workflows,
							data analysis, chatbots with tools, document processing, and more.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function WhatWeDoSection({ articleRefs }: { articleRefs: ArticleRef[] }) {
	return (
		<section id="ai-what-we-do" className="bg-white">
			<div className="py-20 lg:py-28 pattern-bg-dots-light">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col lg:flex-row gap-16 items-start">
						<div className="lg:w-1/2">
							{/* Same label, heading and text styles as the Salesforce Consulting and System Integration pages */}
							<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">What We Do</p>
							<h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
								AI That Works in the Real World
							</h2>
							<p className="text-gray-600 leading-relaxed mb-8">
								We build AI solutions tailored to your data, your processes, and your goals — whether that
								means running models on-premise, or deploying cloud-based agents that integrate
								with your existing stack. We make AI work for you.
							</p>
							<a
								href="https://my.mountaintop.cloud/book/jason-booher/we-summit-mountains-30-minute-intro-call?s=CXN5nD"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Contact us about AI consulting"
								className="inline-flex items-center px-6 py-3 bg-summit-dark text-white font-semibold hover:bg-wsm-mountain transition-colors"
							>
								LET'S SUMMIT AI
							</a>
						</div>
						<div className="lg:w-1/2">
							<ArticleCardSection
								// The articles are not complete, so the cards show with no link (no_detail).
								articles={articleRefs.map((ref) => ({ ...articleRefToCardData(ref), no_detail: 1 }))}
								theme="light"
								trail="ai-consulting"
								cardType="compact"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function CapabilitiesSection({ articleRefs }: { articleRefs: ArticleRef[] }) {
	return (
		<section id="ai-capabilities" className="bg-gradient-to-tl from-summit-dark to-wsm-cliff ">
			<div className="h-30 pattern-bg-dots-nofix"></div>
				<div className="">
				<div className="border-y-solid border-y-1 border-[#ccc]">
					<div className="border-x-solid border-x-1 border-[#ccc] max-w-7xl mx-auto text-center outline-1 outline-solid outline-[#ccc] outline-offset-30 relative">
						<SectionHeaderText title1="AI CAPABILITIES" title2="THAT MATTER" subtitle="We work across the full AI stack from model selection to production deployment. Custom tailored to your needs." theme="blue" vertAlign="top" horzAlign="center" noPad="false" titlemultiline="true"/>
						<div className="wsm-tag absolute top-4 -left-19 text-wsm-mountain px-3 py-1" style={{ fontFamily: "Gabato, sans-serif", fontWeight: 900, fontSize: "1rem", writingMode: "vertical-rl", transform: "rotate(180deg)", letterSpacing: "0.2em" }}>
							AI TOOLS
						</div>

						<div className="flex flex-wrap justify-center">
							{articleRefs.map((ref) => (
								<div
									key={ref.child_sf_id}
									className="relative p-1 flex-1 min-w-[200px] min-h-[100px] items-center flex flex-col justify-center"
								>
									{/* Top-left */}
									<svg className="absolute top-0 -left-0.25 w-4 h-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
										<path stroke="#ccc" strokeWidth="2" d="M0 20V0h20" />
									</svg>
									{/* Top-right */}
									<svg className="absolute top-0 right-0 w-4 h-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
										<path stroke="#ccc" strokeWidth="2" d="M20 20V0H0" />
									</svg>
									{/* Bottom-left */}
									<svg className="absolute bottom-0 -left-0.25 w-4 h-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
										<path stroke="#ccc" strokeWidth="2" d="M0 0v20h20" />
									</svg>
									{/* Bottom-right */}
									<svg className="absolute bottom-0 right-0 w-4 h-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
										<path stroke="#ccc" strokeWidth="2" d="M20 0v20H0" />
									</svg>
									<div className="bg-[#00000077] h-[100%] w-[100%] flex items-center justify-center p-4">
										<span className="text-md font-[700] text-gray-200">
											{ref.child_name}
										</span>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
			<div className="h-30 pattern-bg-dots"></div>
		</section>
	);
}


