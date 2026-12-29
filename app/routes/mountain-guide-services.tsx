import type { Route } from "./+types/mountain-guide-services";
import ParticleDots from "~/components/ParticleDots";
import { MOUNTAIN_POINTS_PATH } from "~/lib/svgPaths";
import { buildMeta, SITE_URL } from "~/lib/seo";
import { breadcrumbSchema, serviceSchema } from "~/lib/structuredData";
import JsonLd from "~/components/JsonLd";
import SimplePillSection from "~/components/SimplePillSection";
import { CERTIFICATIONS } from "~/lib/certifications";

const TITLE = "Salesforce Consulting in Dallas, TX | We Summit Mountains";
const DESCRIPTION =
	"Fractional Salesforce consulting from a certified, US-based team in Dallas. We plan, build and support Sales Cloud, Service Cloud, Agentforce and more.";

export function meta({}: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/salesforce-consulting" });
}

export default function MountainGuideServices() {
	return (
		<>
			<JsonLd data={serviceSchema({ name: "Salesforce Consulting", description: DESCRIPTION, path: "/salesforce-consulting" })} />
			<JsonLd data={breadcrumbSchema([{ name: "What We Do", path: "/expertise" }, { name: "Salesforce Consulting", path: "/salesforce-consulting" }])} />
			<PageHero />
			<WhatWeDoSection />
			<WhatsIncludedSection />
			{/* The same Salesforce Partner and certifications section as on Who We Are. */}
			<SimplePillSection
				pills={CERTIFICATIONS}
				title1="CERTIFIED"
				title2="PROFESSIONALS"
				subtitle="Our team maintains the industry's most respected certifications to deliver the highest quality solutions."
				tag=""
				type="pills"
				theme="light"
				dots="true"
				imageUrl="/images/Salesforce_Partner_cert_shield.svg"
				imageAlt="Salesforce Certified Partner"
			/>
		</>
	);
}

function PageHero() {
	return (
		<section id="mgs-hero" className="bg-gradient-to-tl from-summit-dark to-wsm-mountain lg:min-h-[24rem] relative overflow-hidden">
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
							Salesforce{" "}
							<span className="text-brand-sky">Consulting</span>
						</h1>
						<p className="text-lg text-gray-300 leading-relaxed">
							Fractional Salesforce consulting: an experienced guide in your corner,
							moving your org forward without the cost of a full-time hire.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function WhatWeDoSection() {
	return (
		<section id="mgs-what-we-do" className="bg-white">
			<div className="py-20 lg:py-28 pattern-bg-dots-light">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col lg:flex-row gap-16 items-start">
						<div className="lg:w-1/2">
							<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">What We Do</p>
							<h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
								Expert Salesforce Guidance
							</h2>
							<p className="text-gray-600 leading-relaxed mb-4">
								Not every company needs a full Salesforce implementation team. But every Salesforce org
								needs consistent, expert attention to keep growing and stay healthy. We
								give you a fractional Salesforce consultant who acts as an extension of your team —
								planning, building, and iterating.
							</p>
							<p className="text-gray-600 leading-relaxed mb-8">
								We prioritize based on your roadmap, handle the technical work, and keep you moving
								forward — no project scope games, no long-term lock-in.
							</p>
							<a
								href="https://my.mountaintop.cloud/book/jason-booher/we-summit-mountains-30-minute-intro-call?s=CXN5nD"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Contact us about Salesforce consulting"
								className="inline-flex items-center px-6 py-3 bg-summit-dark text-white font-semibold hover:bg-wsm-mountain transition-colors"
							>
								FIND YOUR GUIDE
							</a>
						</div>
						<div className="lg:w-1/2 flex flex-col gap-6">
							{[
								{
									num: "01",
									title: "Ongoing Engagement",
									desc: "Consistent attention dedicated to your org, not a one-time project that disappears after go-live.",
								},
								{
									num: "02",
									title: "Flexible Scope",
									desc: "Work prioritized by you. Adjust focus as your business needs change.",
								},
								{
									num: "03",
									title: "Certified Execution",
									desc: "All work done by certified Salesforce consultants — no outsourcing, no handoffs.",
								},
								{
									num: "04",
									title: "Continuous Growth",
									desc: "We don't just build and walk away. We iterate, optimize, and evolve your org over time.",
								},
							].map((item) => (
								<div key={item.num} className="flex gap-6 items-start border-l-4 border-brand-sky pl-6">
									<div className="text-brand-sky font-bold text-lg shrink-0">{item.num}</div>
									<div>
										<h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
										<p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

function WhatsIncludedSection() {
	const items = [
		"Sales Cloud",
		"Service Cloud",
		"Experience Cloud",
		"Data Cloud (Data 360)",
		"Marketing Cloud",
		"Flow Automation",
		"Apex Development",
		"Agentforce Integration",
		"Reports & Dashboards",
		"User Training",
		"Data Cleanup",
		"Process Optimization",
		"User Adoption Support",
		"Roadmap Planning",
	];

	return (
		<section id="mgs-included" className="bg-gray-50">
			<div className="py-20 lg:py-28">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What's Included</h2>
					<p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
						Work across the full Salesforce platform — whatever your org needs most.
					</p>
					<div className="flex flex-wrap justify-center gap-4">
						{items.map((item) => (
							<span
								key={item}
								className="px-5 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm"
							>
								{item}
							</span>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

