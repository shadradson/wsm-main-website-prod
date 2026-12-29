import type { Route } from "./+types/system-integration-services";
import ParticleDots from "~/components/ParticleDots";
import { MOUNTAIN_POINTS_PATH } from "~/lib/svgPaths";
import { buildMeta, SITE_URL } from "~/lib/seo";
import { breadcrumbSchema, serviceSchema } from "~/lib/structuredData";
import JsonLd from "~/components/JsonLd";

const TITLE = "System Integration in Dallas, TX | We Summit Mountains";
const DESCRIPTION =
	"We connect Salesforce, ERP, accounting and marketing systems so your data moves without manual work. API development, MuleSoft, Workato, n8n and Zapier.";

export function meta({}: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/system-integration-services" });
}

export default function SystemIntegrationServices() {
	return (
		<>
			<JsonLd data={serviceSchema({ name: "System Integration", description: DESCRIPTION, path: "/system-integration-services" })} />
			<JsonLd data={breadcrumbSchema([{ name: "What We Do", path: "/expertise" }, { name: "System Integration", path: "/system-integration-services" }])} />
			<PageHero />
			<WhatWeDoSection />
			<CapabilitiesSection />
		</>
	);
}

function PageHero() {
	return (
		<section id="sis-hero" className="bg-gradient-to-tl from-summit-dark to-wsm-cliff lg:min-h-[24rem] relative overflow-hidden">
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
					svgPoints={300}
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
							System{" "}
							<span className="text-brand-sky">Integration</span>
						</h1>
						<p className="text-lg text-gray-300 leading-relaxed">
							Planning, implementing, and executing integrated solutions — so your tools talk to each other
							and your data flows where it needs to go.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}

function WhatWeDoSection() {
	return (
		<section id="sis-what-we-do" className="bg-white">
			<div className="py-20 lg:py-28 pattern-bg-dots-light">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex flex-col lg:flex-row gap-16 items-start">
						<div className="lg:w-1/2">
							<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">What We Do</p>
							<h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
								Connected Systems, Zero Silos
							</h2>
							<p className="text-gray-600 leading-relaxed mb-4">
								Disconnected systems cost you time, money, and accuracy. We design and build integrations
								that connect your CRM, ERP, marketing tools, finance platforms, and everything in between —
								so data flows automatically, errors are eliminated, and your team spends time on work that
								matters.
							</p>
							<p className="text-gray-600 leading-relaxed mb-8">
								From initial architecture planning through live deployment and monitoring, we own the full
								integration lifecycle.
							</p>
							<a
								href="https://my.mountaintop.cloud/book/jason-booher/we-summit-mountains-30-minute-intro-call?s=CXN5nD"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Contact us about system integration"
								className="inline-flex items-center px-6 py-3 bg-summit-dark text-white font-semibold hover:bg-wsm-mountain transition-colors"
							>
								OVERCOME INTEGRATIONS
							</a>
						</div>
						<div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
							{[
								{
									title: "Planning & Architecture",
									desc: "We map your systems, identify integration points, and design a scalable solution before writing a line of code.",
								},
								{
									title: "API Development",
									desc: "Custom REST and event-driven APIs built to your spec — documented, versioned, and production-ready.",
								},
								{
									title: "Real-Time Sync",
									desc: "Keep data consistent across systems in real time without manual exports or batch jobs.",
								},
								{
									title: "Legacy Modernization",
									desc: "Bridge old systems into your modern stack without ripping everything out.",
								},
								{
									title: "Third-Party Connections",
									desc: "Pre-built and custom connectors for the apps your team already uses.",
								},
								{
									title: "Testing & Monitoring",
									desc: "Thorough integration testing and ongoing monitoring so you know before your users do when something breaks.",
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

function CapabilitiesSection() {
	const capabilityGroups: { label: string; items: string[] }[] = [
		{
			label: "Integration Platforms & Methods",
			items: ["MuleSoft", "Workato", "n8n", "Zapier", "Make.com", "REST APIs", "SOAP APIs", "GraphQL", "Webhooks & Events", "Middleware / iPaaS", "ERP Connectors", "Data Pipelines", "Legacy System Bridges", "Integration Monitoring"],
		},
		{
			label: "Salesforce Platform",
			items: ["Agentforce", "Data Cloud", "Experience Cloud", "Marketing Cloud", "Account Engagement (Pardot)", "Salesforce CPQ", "Field Service", "Einstein Activity Capture", "OmniStudio", "Salesforce Scheduler", "Financial Services Cloud", "Sales Engagement", "Prompt Builder"],
		},
		{
			label: "Accounting & Payments",
			items: ["QuickBooks", "Sage Intacct", "Stripe", "Plaid", "ACHWorks", "PEX", "Givebutter", "BambooHR", "AgencyBloc"],
		},
		{
			label: "Documents & E-Signature",
			items: ["DocuSign", "Adobe Acrobat Sign", "Conga", "SharePoint", "Dropbox"],
		},
		{
			label: "Phone, Messaging & Meetings",
			items: ["RingCentral", "Dialpad", "8x8", "Lightspeed Voice", "Twilio", "Slack", "Microsoft Teams", "Zoom", "Microsoft 365 / Outlook", "Calendly", "Fathom", "SlickText", "Plaud", "Fyxer"],
		},
		{
			label: "Marketing & Lead Sources",
			items: ["Google Ads", "Facebook", "HubSpot", "GoHighLevel", "Apollo", "SmartAsset", "LeadJig", "WordPress", "Wix", "Jotform"],
		},
		{
			label: "Data, Cloud & AI",
			items: ["Snowflake", "Microsoft Azure", "Microsoft Graph", "AWS", "MySQL", "Jira", "OpenAI", "Claude", "Google Gemini", "OpenRouter", "Microsoft Copilot Studio", "Google Workspace", "Modal"],
		},
		{
			label: "Industry & Operations Systems",
			items: ["RouteOne", "Dealertrack", "MicroBilt", "CLEAR", "Truepic", "QuikTrak", "Heron Data", "Lendflow", "EZLynx", "QQ Catalyst", "Zywave", "Businessolver", "Redtail", "Advent APX", "Zoho", "ActionStep", "Symplast", "Geopointe", "UPS", "FedEx", "MetalTrax", "CMS NPI Registry", "TaskRay"],
		},
	];

	return (
		<section id="sis-capabilities" className="bg-gray-50">
			<div className="py-20 lg:py-28">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Technologies &amp; Platforms</h2>
					<p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
						We work with the tools you already have — and the ones you want to add.
					</p>
					<div className="flex flex-col gap-10">
						{capabilityGroups.map((group) => (
							<div key={group.label}>
								<h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">{group.label}</h3>
								<div className="flex flex-wrap justify-center gap-4">
									{group.items.map((cap) => (
										<span
											key={cap}
											className="px-5 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm"
										>
											{cap}
										</span>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
