import type { Route } from "./+types/fractional-cto-services";
import { Link } from "react-router";
import ParticleDots from "~/components/ParticleDots";
import ProcessSection from "~/components/ProcessSection"
import { MOUNTAIN_POINTS_PATH } from "~/lib/svgPaths";
import { buildMeta, SITE_URL } from "~/lib/seo";
import { breadcrumbSchema, serviceSchema } from "~/lib/structuredData";
import JsonLd from "~/components/JsonLd";
import SectionHeaderText from "~/components/SectionHeaderText";
import ArticleCardSection from "~/components/ArticleCardSection";
import type { ArticleRef } from "~/lib/types";
import { articleRefToCardData } from "~/lib/types";
import SimpleTextSection from "~/components/SimpleTextSection";
import SimpleHero from "~/components/SimpleHero";
import { CollaborateDiagram, ProcessDiagram } from "~/components/CtoDiagrams";
import Tag from "~/components/Tag";

const TITLE = "Fractional CTO Services in Dallas, TX | We Summit Mountains";
const DESCRIPTION =
	"Technology leadership without the full-time hire. We audit your systems, set the roadmap, manage vendors, run the work and report on results.";

export function meta({ }: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/fractional-cto-services" });
}

export default function FractionalCtoServices() {
	return (
		<>
			<JsonLd data={serviceSchema({ name: "Fractional CTO Services", description: DESCRIPTION, path: "/fractional-cto-services" })} />
			<JsonLd data={breadcrumbSchema([{ name: "What We Do", path: "/expertise" }, { name: "Fractional CTO Services", path: "/fractional-cto-services" }])} />
			<SimpleHero
				title1="Fractional CTO"
				title2="Services"
				subtitle="Long-term strategic technology partnership: We discover your opportunities for growth, plan the path forward, execute the plan, and report on results across your business."
				tag="GROW"
				label="Service"
				compact
			/>
			<WhatWeDoSection />
			<Responsiblilities />
			<CTOProcessOverview />
		</>
	);
}

function PageHero() {
	return (
		<section id="fcto-hero" className="bg-gradient-to-tl from-summit-dark to-wsm-dark min-h-[50vh] relative overflow-hidden">
			<div className="hidden md:block">
				<ParticleDots
					particleCount={600}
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
					svgPoints={300}
					attractStrength={0.015}
					svgFit="height"
					svgAlign="right"
				/>
			</div>
			<div className="py-20 lg:py-28 relative z-10">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="max-w-3xl">
						<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">
							Service
						</p>
						<h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
							Fractional CTO{" "}
							<span className="text-brand-sky">Services</span>
						</h1>
						<p className="text-lg text-gray-300 leading-relaxed">
							A long-term strategic partnership — we discover your technical constraints, identify opportunities
							for growth, plan the path forward, execute the plan, and report on results across your business.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function WhatWeDoSection() {
	return (
		<section id="fcto-what-we-do" className="bg-white">
			<div className="py-20 lg:py-28 pattern-bg-dots-light">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col lg:flex-row gap-16 items-start">
						<div className="lg:w-1/2">
							<Tag theme="light" text="WE POINT THE WAY" />
							<SectionHeaderText title1="TECHNOLOGY LEADERSHIP" title2={"WITHOUT THE FULL\u2011TIME HIRE"} theme="light" vertAlign="top" horzAlign="left" noPad="true" titlemultiline="true" />
							<div className="py-8">
								<p className="text-gray-600 leading-relaxed mb-4">
									You don't have to give up equity to gain access to experience and expertise. We'll work with your leadership team to design the technological roadmap for a system that will scale with your business.
								</p>
								<p className="text-gray-600 leading-relaxed mb-4">
									You need someone who has been there, understands your business context, and can set a direction your team
									can actually execute on.
								</p>
								<p className="text-gray-600 leading-relaxed mb-4">
									We become a long-term partner working alongside you to understand your goals and constraints, while our expertise, experience, and network provide the horsepower to meet those goals.
								</p>
								<p className="text-gray-600 leading-relaxed mb-8">
									From technical audits, roadmap planning, cross-department automation, and vendor
									management, we handle the strategy and execution of your technology.
								</p>
								<a
									href="https://my.mountaintop.cloud/book/jason-booher/we-summit-mountains-30-minute-intro-call?s=CXN5nD"
									target="_blank"
									rel="noopener noreferrer"
									aria-label="Schedule a call about fractional CTO services"
									className="flex w-fit mx-auto sm:mx-0 sm:inline-flex items-center px-6 py-3 bg-summit-dark text-white font-semibold hover:bg-wsm-mountain transition-colors"
								>
									LET US GUIDE THE PATH
								</a></div>
						</div>
						<div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
							{[
								{
									title: "Technical Discovery",
									desc: "We audit your current stack, constraints, and opportunities — giving you an honest picture of where you are.",
								},
								{
									title: "Strategic Roadmap",
									desc: "A phased plan that balances long-term vision with short-term wins your team can ship.",
								},
								{
									title: "KPIs & Reporting",
									desc: "We define what success looks like and report on it consistently so you always know where you stand.",
								},
								{
									title: "Technology Process Optimization",
									desc: "Find the bottlenecks, eliminate the waste, and automate the repetitive work across your organization.",
								},
								{
									title: "Multi-Department Automation",
									desc: "Connect workflows across sales, operations, finance, and support so your teams move as one.",
								},
								{
									title: "Long-Term Partnership",
									desc: "Not a project — an ongoing relationship that evolves as your business grows and your needs change.",
								},
							].map((item) => (
								<div key={item.title} className="border border-gray-200 p-6 bg-white hover:border-brand-sky transition-colors">
									<h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
									<p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function Responsiblilities() {
	return (
		<section className="bg-summit-dark">
			<div className="py-10 lg:py-18 pattern-bg-dots">
				<div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 bg-summit-dark">
					<div className="flex flex-row flex-wrap gap-8 md:gap-16 items-start">
						<div className="lg:w-1/2">
							<Tag theme="dark" text="COMMUNICATION" />
							<SectionHeaderText title1="COLLABORATE" title2="TO SUCCESS" theme="dark" vertAlign="top" horzAlign="left" noPad="true" titlemultiline="false" />
							<div className="py-8">
								<p className="text-gray-200 leading-relaxed mb-4">
									Communication is the foundation of a successful partnership. We align with your priorities, and create technology implementation strategies that fit those goals.
								</p>
								<p className="text-gray-200 leading-relaxed mb-4">
									We will work with your teams to make sure our implementations meet the prioritized needs of everyone in the structure. And we'll report back on the efficacy of those strategies.
								</p>

							</div>
						</div>
						<div className="flex-1 flex justify-center object-contain">
							<CollaborateDiagram />
						</div>
					</div>

				</div>
			</div>
		</section>
	);
}

function CTOProcessOverview() {
	return (
		<section className="bg-black">
			<div className="py-10 lg:py-18 pattern-bg-dots">
				<div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 bg-black">
					<div className="flex flex-col gap-8 md:gap-16 items-stretch">
						<div className="">
							<Tag theme="dark" text="PROCESS" />
							<SectionHeaderText title1="OUR" title2="PROCESS" theme="dark" vertAlign="top" horzAlign="left" noPad="true" titlemultiline="false" />
							<div className="py-8">
								<p className="text-gray-200 leading-relaxed mb-4">
									Our process is a cycle: plan, implement, maintain. We define success with you, run deep discovery, and set priorities before we build.
								</p>
								<p className="text-gray-200 leading-relaxed mb-4">
									We build, deploy, and iterate. Then we report on KPIs, maintain what we built, and use your feedback to plan the next mountain.
								</p>

							</div>
						</div>
						<div className="flex justify-center object-contain">
							<ProcessDiagram />
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}