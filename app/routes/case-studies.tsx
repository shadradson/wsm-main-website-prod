import type { Route } from "./+types/case-studies";
import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import FluidParticles from "~/components/FluidParticles";
import SectionHeaderText from "~/components/SectionHeaderText";
import { buildMeta } from "~/lib/seo";

const TITLE = "Case Studies | We Summit Mountains";
const DESCRIPTION =
	"How We Summit Mountains solves real business problems with Salesforce, AI and system integration.";

export function meta({ }: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/case-studies" });
}

// The case studies on this page: Case Study articles that have a service line (Service__c in Salesforce).
const CASE_STUDIES = "article_category = 'Case Study' AND service IS NOT NULL AND admin_approval = 1 AND publish_status = 'Published'";
const RESULT_COLUMNS = "result_1_value, result_1_label, result_2_value, result_2_label, result_3_value, result_3_label";

interface CaseStudyRow {
	sf_id: string;
	name: string;
	short_description: string | null;
	service: string;
	industry: string | null;
	result_1_value: string | null;
	result_1_label: string | null;
	result_2_value: string | null;
	result_2_label: string | null;
	result_3_value: string | null;
	result_3_label: string | null;
}

interface Result {
	value: string;
	label: string | null;
}

interface CaseStudy extends CaseStudyRow {
	results: Result[];
}

function results(row: CaseStudyRow): Result[] {
	return [
		{ value: row.result_1_value, label: row.result_1_label },
		{ value: row.result_2_value, label: row.result_2_label },
		{ value: row.result_3_value, label: row.result_3_label },
	].filter((result): result is Result => !!result.value);
}

export async function loader({ context }: Route.LoaderArgs) {
	const db = context.cloudflare.env.DB;
	const rows = await db.prepare(
		`SELECT sf_id, name, short_description, service, industry, ${RESULT_COLUMNS}
		FROM articles WHERE ${CASE_STUDIES} ORDER BY article_order ASC, name ASC`
	).all<CaseStudyRow>();
	return { studies: rows.results.map((row): CaseStudy => ({ ...row, results: results(row) })) };
}

const href = (study: CaseStudy) => `/article/${study.sf_id}?trail=case-studies`;

export default function CaseStudies() {
	const { studies } = useLoaderData<typeof loader>();
	const featured = studies[0];
	return (
		<>
			<PageHero />
			{!featured && <EmptyState />}
			{featured && <FeaturedCaseStudy study={featured} />}
			{studies.length > 0 && <CaseStudyGrid studies={studies} />}
		</>
	);
}

function PageHero() {
	return (
		<section id="cases-hero" className="bg-gradient-to-br from-black to-wsm-mountain relative overflow-hidden">
			<div className="hidden md:block">
				<FluidParticles />
			</div>
			<div className="pt-28 pb-12 lg:pt-36 lg:pb-16 relative z-10">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="max-w-3xl">
						<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">
							Case Studies
						</p>
						<h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
							Real Problems,{" "}
							<span className="text-brand-sky">Real Results</span>
						</h1>
						<p className="text-lg text-gray-300 leading-relaxed">
							How we helped companies like yours get more from their software.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function EmptyState() {
	return (
		<section id="cases-empty" className="bg-black">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
				<p className="text-lg text-gray-300">New case studies are on the way.</p>
			</div>
		</section>
	);
}

function Chips({ study }: { study: CaseStudy }) {
	return (
		<div className="flex flex-wrap gap-2">
			{study.service && <span className="px-3 py-1 rounded-full bg-brand-sky text-summit-dark text-xs font-bold">{study.service}</span>}
			{study.industry && <span className="px-3 py-1 rounded-full border border-white/30 text-wsm-glacier text-xs font-semibold">{study.industry}</span>}
		</div>
	);
}

function FeaturedCaseStudy({ study }: { study: CaseStudy }) {
	return (
		<section id="cases-featured" className="bg-black">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
				<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">Featured Case Study</p>
				<div className="flex flex-col lg:flex-row rounded-lg overflow-hidden border-2 border-[#ffffff22]">
					<div className="lg:w-3/5 bg-wsm-dark p-6 sm:p-10 flex flex-col gap-5">
						<Chips study={study} />
						<h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">{study.name}</h2>
						{study.short_description && <p className="text-gray-300 leading-relaxed">{study.short_description}</p>}
						<Link to={href(study)} className="inline-flex self-start items-center px-6 py-3 bg-brand-sky text-summit-dark font-semibold hover:bg-brand-sky/80 transition-colors">READ THE CASE STUDY</Link>
					</div>
					{study.results.length > 0 && (
						<div className="lg:w-2/5 bg-wsm-cliff p-6 sm:p-10 flex flex-col sm:flex-row lg:flex-col justify-center gap-4 lg:gap-6">
							{study.results.map((result) => (
								<div key={result.value + result.label} className="sm:flex-1 lg:flex-none">
									<p className="text-3xl sm:text-4xl font-bold text-white">{result.value}</p>
									<p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-wsm-glacier mt-1">{result.label}</p>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</section>
	);
}

function CaseStudyGrid({ studies }: { studies: CaseStudy[] }) {
	const [active, setActive] = useState("All");
	// Only the services that have a case study get a filter.
	const services = [...new Set(studies.map((study) => study.service).filter((value): value is string => !!value))];
	const shown = active === "All" ? studies : studies.filter((study) => study.service === active);
	// Filter pills: the pill shape and the light blue highlight of the pills on About Us and Expertise.
	const chip = (on: boolean) => `px-4 py-2 rounded-full text-sm font-[700] transition-colors ${on ? "bg-brand-sky text-summit-dark" : "border border-white/30 text-gray-200 hover:border-brand-sky"}`;
	return (
		<section id="cases-all" className="bg-gradient-to-b from-black to-wsm-dark">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
				<SectionHeaderText title1="ALL CASE" title2="STUDIES" subtitle="Select a service to see the work we did in it." theme="dark" vertAlign="center" horzAlign="center" noPad="false" />
				{services.length > 1 && (
					<div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
						{["All", ...services].map((service) => (
							<button key={service} type="button" onClick={() => setActive(service)} aria-pressed={active === service} className={chip(active === service)}>{service}</button>
						))}
					</div>
				)}
				<div className="flex flex-wrap gap-4 lg:gap-6">
					{shown.map((study) => (
						<Link key={study.sf_id} to={href(study)} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-1rem)] rounded-lg border-2 border-[#ffffff22] bg-[#111111] p-6 flex flex-col gap-4 hover:border-brand-sky transition-colors">
							<Chips study={study} />
							<h3 className="text-lg font-bold text-white leading-snug">{study.name}</h3>
							{study.short_description && <p className="text-sm text-gray-300 leading-relaxed">{study.short_description}</p>}
							{study.results.length > 0 && (
								<div className="mt-auto pt-4 border-t border-[#ffffff22] flex gap-4">
									{study.results.slice(0, 2).map((result) => (
										<div key={result.value + result.label} className="flex-1">
											<p className="text-2xl font-bold text-brand-sky">{result.value}</p>
											<p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{result.label}</p>
										</div>
									))}
								</div>
							)}
							<span className={`text-sm font-semibold text-brand-sky ${study.results.length > 0 ? "" : "mt-auto"}`}>READ MORE &rarr;</span>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
