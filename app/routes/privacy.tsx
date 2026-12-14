import type { Route } from "./+types/privacy";
import { Link } from "react-router";
import { buildMeta } from "~/lib/seo";

const TITLE = "Website Privacy Policy | We Summit Mountains";
const DESCRIPTION =
	"What the We Summit Mountains website collects when you visit, send us a message or book a call, how we use it, and the choices you have.";
const LAST_UPDATED = "December 12, 2026";
const EMAIL = "info@wesummitmountains.com";

export function meta({}: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/privacy" });
}

const link = "text-brand-blue font-semibold hover:underline";

const SECTIONS: { heading: string; body: React.ReactNode }[] = [
	{
		heading: "Information you give us",
		body: (
			<>
				<p>
					When you send us a message through a form on this site, we collect what you type into it: your first
					and last name, your email address, your company name, your phone number if the form asks for one, the
					service you are interested in, and your message.
				</p>
				<p>
					When you book an intro call, the booking page is run by Mountaintop, our scheduling provider. It
					collects the details you enter there, such as your name, your email address and the time you pick.
				</p>
			</>
		),
	},
	{
		heading: "Information collected automatically",
		body: (
			<>
				<p>
					This site does not use advertising trackers or analytics cookies, and we do not build a profile of
					your visits.
				</p>
				<p>
					Like any website, our hosting provider receives your IP address and basic browser details when you
					load a page. The check that confirms a form was sent by a person comes from Cloudflare. Its script
					loads on every page of this site, and Cloudflare receives the same details when it loads. When you
					submit a form, we use your IP address for a short time to limit repeated submissions and to run
					that check.
				</p>
			</>
		),
	},
	{
		heading: "How we use your information",
		body: (
			<>
				<p>We use the information you send us to:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>Reply to your message or request</li>
					<li>Schedule and prepare for a call with you</li>
					<li>Work out whether and how we can help with your project</li>
					<li>Protect the site from spam and abuse</li>
				</ul>
				<p>
					We do not sell your information, and we do not use it for unrelated marketing.
				</p>
			</>
		),
	},
	{
		heading: "Service providers",
		body: (
			<>
				<p>A small number of providers process information for us so this site can work:</p>
				<ul className="list-disc pl-6 space-y-1">
					<li>Salesforce stores the messages and contact details you send us.</li>
					<li>Cloudflare hosts this site and runs the check that confirms a form was sent by a person.</li>
					<li>Mountaintop runs our call booking page.</li>
					<li>Google Fonts delivers the typefaces used on this site.</li>
				</ul>
				<p>
					We share information with these providers only so they can provide their service to us. Each one
					handles information under its own privacy policy.
				</p>
			</>
		),
	},
	{
		heading: "Links to other sites",
		body: (
			<p>
				This site links to other sites, such as LinkedIn and our booking page. We are not responsible for the
				privacy practices of sites we do not run.
			</p>
		),
	},
	{
		heading: "How long we keep information",
		body: (
			<p>
				We keep the information you send us for as long as we need it to respond to you and to work with you, or
				as the law requires.
			</p>
		),
	},
	{
		heading: "Your choices",
		body: (
			<p>
				You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Email{" "}
				<a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a> and we will take care of it.
			</p>
		),
	},
	{
		heading: "Children",
		body: (
			<p>
				This site is for businesses. It is not directed at children, and we do not knowingly collect information
				from children.
			</p>
		),
	},
	{
		heading: "Changes to this policy",
		body: (
			<p>If we change this policy, we will post the new version on this page and update the date at the top.</p>
		),
	},
	{
		heading: "Contact us",
		body: (
			<p>
				Questions about this policy can go to <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a> or through
				our <Link to="/contact" className={link}>contact page</Link>. We Summit Mountains is based in Dallas,
				Texas.
			</p>
		),
	},
];

export default function Privacy() {
	return (
		<>
			<section id="privacy-hero" className="bg-gradient-to-br from-black to-wsm-cliff relative overflow-hidden">
				<div className="pt-28 pb-12 lg:pt-36 lg:pb-16 relative z-10">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="max-w-3xl">
							<p className="text-brand-sky font-medium text-sm uppercase tracking-widest mb-4">
								Privacy
							</p>
							<h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
								Website{" "}
								<span className="text-brand-sky">Privacy Policy</span>
							</h1>
							<p className="text-lg text-gray-300 leading-relaxed">
								Last updated: {LAST_UPDATED}
							</p>
						</div>
					</div>
				</div>
			</section>
			<section id="privacy-content" className="bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-18 text-gray-700 leading-relaxed">
					{/* The text column is narrower than the page so the lines stay readable */}
					<div className="max-w-3xl">
					<p className="mb-10">
						This policy covers this website only. It explains what We Summit Mountains collects through the site,
						how we use it, and the choices you have.
					</p>
					{SECTIONS.map((s) => (
						<div key={s.heading} className="mb-10">
							<h2 className="text-2xl font-bold text-gray-900 mb-3">{s.heading}</h2>
							<div className="space-y-4">{s.body}</div>
						</div>
					))}
					</div>
				</div>
			</section>
		</>
	);
}
