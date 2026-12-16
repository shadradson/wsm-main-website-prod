import type { Route } from "./+types/our-team";
import { Fragment } from "react";
import { Link, useLoaderData } from "react-router";
import { buildMeta, SITE_URL } from "~/lib/seo";
import { PUBLISHED, LINKED_ARTICLE, HIDDEN_ARTICLE } from "~/lib/linkedArticles";
import Transition from "~/components/Transition";
import SectionHeaderText from "~/components/SectionHeaderText";
import SimplePillSection from "~/components/SimplePillSection";
import TeamCampfire from "~/components/TeamCampfire";
import { CERTIFICATIONS } from "~/lib/certifications";

interface TeamMember {
	sf_id: string;
	first_name: string;
	last_name: string;
	title: string | null;
	certifications: string | null;
	about_us_sort_order: number;
	trailblazer_url: string | null;
	linkedin_url: string | null;
	date_started_in_industry: string | null;
	time_in_industry: number | null;
	date_started_at_wsm: string | null;
	years_at_wsm: number | null;
	photo_r2_key: string | null;
	bio_article_id: string | null;
}

const TITLE = "About Us | We Summit Mountains | Dallas Salesforce & AI Consultants";
const DESCRIPTION =
	"Meet the We Summit Mountains team — certified Salesforce professionals with 25+ years of combined experience. A Dallas-based consulting firm specializing in Salesforce, AI, and custom software.";

const aboutPageSchema = {
	"@context": "https://schema.org",
	"@type": "AboutPage",
	"@id": `${SITE_URL}/about-us`,
	name: TITLE,
	description: DESCRIPTION,
	url: `${SITE_URL}/about-us`,
	publisher: { "@id": `${SITE_URL}/#organization` },
	breadcrumb: {
		"@type": "BreadcrumbList",
		itemListElement: [
			{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
			{ "@type": "ListItem", position: 2, name: "About Us", item: `${SITE_URL}/about-us` },
		],
	},
};

export function meta({ }: Route.MetaArgs) {
	return buildMeta({ title: TITLE, description: DESCRIPTION, path: "/about-us" });
}

export async function loader({ context }: Route.LoaderArgs) {
	const db = context.cloudflare.env.DB;
	const { results } = await db.prepare(
		"SELECT sf_id, first_name, last_name, title, certifications, about_us_sort_order, trailblazer_url, linkedin_url, date_started_in_industry, time_in_industry, date_started_at_wsm, years_at_wsm, photo_r2_key, bio_article_id FROM contacts WHERE contact_status = 'WSM - Actively Employed' ORDER BY about_us_sort_order ASC",
	).all<TeamMember>();

	// A team card links to its bio only when that article has a page on the site.
	const { results: pages } = await db.prepare(
		`SELECT sf_id FROM articles WHERE ${PUBLISHED} AND (${LINKED_ARTICLE} OR ${HIDDEN_ARTICLE})`
	).all<{ sf_id: string }>();
	const withPage = new Set(pages.map((page) => page.sf_id));
	const team = (results ?? []).map((member) => ({ ...member, bio_article_id: member.bio_article_id && withPage.has(member.bio_article_id) ? member.bio_article_id : null }));
	const totalYearsExperience = team.reduce((sum, m) => sum + (m.time_in_industry ?? 0), 0).toFixed(2);

	return { team, totalYearsExperience };
}

export default function OurTeam() {
	const { totalYearsExperience } = useLoaderData<typeof loader>();

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
			<OurTeamHero />
			{/* Mission first, then the team. Each band's text color is the background of the section below it. */}
			<Transition
				type="text"
				text="OUR"
				textpos="bot"
				textcolor="#036588"
				bgtop="#111412"
			/>
			<Transition
				type="text"
				text="MISSION"
				textpos="bot"
				textcolor="#F3F4F6"
				bgtop="#036588"
			/>
			<MissionValues />
			<Transition
				type="text"
				text="OUR"
				textpos="bot"
				textcolor="#036588"
				bgtop="#F3F4F6"
			/>
			<Transition
				type="text"
				text="TEAM"
				textpos="bot"
				textcolor="#111412"
				bgtop="#036588"
			/>
			<TeamGrid />

			<Transition
				type="text"
				text="WE ARE"
				textpos="bot"
				textcolor="#000000"
				bgtop="#036588"
				dots="true"
			/>
			<Transition
				type="text"
				text="CERTIFIED"
				textpos="bot"
				textcolor="#F3F4F7"
				bgtop="#000000"
				dots="true"
			/>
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
				imageAlt="Salesforce Partner"
				imageCaption="A Salesforce partner since 2023"
			/>
		</>
	);
}

const CORE_VALUES = [
	{
		tag: "IMPROVEMENT",
		title: "We Climb to Grow",
		text: "There is no final destination. Growth is the Goal. Behind mountains are more mountains.",
	},
	{
		tag: "TENACITY",
		title: "We Keep Climbing",
		text: "We know this is an infinite game where the only way we lose is if we quit.",
	},
	{
		tag: "TEAMWORK",
		title: "We All Climb Together",
		text: "We are a team all moving towards the same goal. We all do our best to carry our own weight and to support each other.",
	},
];

const ABOUT_STATS = [
	{ value: "2023", label: "Founded" },
	{ value: "500+", label: "Solutions Delivered" },
	{ value: "30+", label: "Certifications" },
];

// Mission, core values and three stats in one section.
// Desktop: mission panel (two thirds) beside the stacked values, stats row below.
// Mobile: everything stacks in one column.
function MissionValues() {
	return (
		<section id="mission-values" className="bg-gray-100">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 flex flex-col gap-6">
				<div className="flex flex-col lg:flex-row gap-6">
					<div className="lg:w-[calc(66.667%-0.5rem)] bg-wsm-cliff text-white p-6 sm:p-10 lg:p-12 flex flex-col md:flex-row items-center gap-8">
						<div className="flex-1 flex flex-col gap-4">
							<p className="text-sm font-bold tracking-[0.2em] text-brand-sky">TRUE NORTH</p>
							<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
								THE WSM <span className="text-brand-peach">MISSION:</span>
							</h2>
							<p className="text-xl sm:text-2xl font-bold leading-snug text-white">
								Unlock the growth potential of the people and businesses we work with.
							</p>
							<p className="text-base leading-relaxed text-gray-200">
								We do this by growing the technical expertise, industry knowledge, and professional excellence of our team members in order to provide customers with real business value through the completion of software projects that make their business better.
							</p>
						</div>
						<img src="/images/MountainCompass.svg" alt="" className="w-40 sm:w-48 md:w-56 lg:w-64 shrink-0" />
					</div>
					<div className="lg:w-[calc(33.333%-1rem)] flex flex-col gap-6">
						{CORE_VALUES.map((value) => (
							<div key={value.title} className="flex-1 bg-white border-3 border-solid border-gray-200 p-6">
								<p className="text-xs font-bold tracking-[0.2em] text-wsm-cliff">{value.tag}</p>
								<h3 className="text-2xl font-bold text-gray-900 mt-1">{value.title}</h3>
								<p className="text-base leading-relaxed text-gray-600 mt-2">{value.text}</p>
							</div>
						))}
					</div>
				</div>
				<div className="flex flex-row gap-2 sm:gap-6">
					{ABOUT_STATS.map((stat) => (
						<div key={stat.label} className="flex-1 min-w-0 bg-white border-3 border-solid border-gray-200 px-1 py-5 sm:px-4 sm:py-8 text-center">
							<p className="text-3xl sm:text-5xl lg:text-6xl font-bold text-gray-900">{stat.value}</p>
							<p className="text-xs sm:text-base font-bold text-gray-700 mt-2">{stat.label}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

function OurTeamHero() {
	return (
		<div className="parallax_container ">
			<div className="para_layers_all bg-[#111412]" id="parallax">
				<div className="our_team_para_layer layer1" data-speed="-1" data-blur="0" data-baseblur="0">
					<div className="clouds slide">
						<img src="/images/clouds.svg" className="clouds_img" />
					</div>
				</div>

				<div className="our_team_para_layer layer2" data-speed="-1" data-blur="4" data-baseblur="0">
					<div className="mountains_mid slide">
						<img src="/images/MountaisMid.svg" className="mountains_mid_img" />
					</div>
				</div>

				<div className="our_team_para_layer layer3" data-speed="-0.9" data-blur="3" data-baseblur="1">
					<div className="mountains_botleft slide">
						<img src="/images/mountains_botleft.svg" className="mountains_botleft_img" />
					</div>
				</div>

				<div className="our_team_para_layer layer4" data-speed="-0.6" data-blur="2" data-baseblur="2">
					<div className="mountains_botright slide">
						<img src="/images/mountains_botright.svg" className="mountains_botright_img" />
					</div>
				</div>

				<div className="our_team_para_layer layer5 mix_blend_ex" id="keyart-0" data-speed="-0.8" data-blur="0" data-baseblur="0">
					<div className="wsm slide">
						<div className="wsm_img">
							<img src="/images/WSM_LOGO_V2_Norm_Wht.svg" className="" />
							{/* The logo is as wide as this title. The hidden words keep the title, and so the logo, at the size they had with "OUR TEAM". */}
							<h1 className="text-5xl font-bold text-white relative">
								<span className="invisible" aria-hidden="true">OUR TEAM</span>
								<span className="absolute inset-0 flex justify-center whitespace-nowrap">WHO WE ARE</span>
							</h1>
						</div>
					</div>
				</div>

				<div className="our_team_para_layer layer6" id="keyart-0" data-speed="-0.5" data-blur="1" data-baseblur="3">
					<div className="hillside slide">
						<img src="/images/hillside.svg" className="hillside_img" />
					</div>
				</div>

				<div className="birds birds1-anim">
					<div className="birds1 slide">
						<img src="/images/Flying Birds0.svg" className="birds1_img" />
					</div>
				</div>
				<div className="birds birds2-anim">
					<div className="birds2 slide">
						<img src="/images/Flying Birds1.svg" className="birds2_img" />
					</div>
				</div>
				<div className="birds birds3-anim">
					<div className="birds3 slide">
						<img src="/images/Flying Birds2.svg" className="birds3_img" />
					</div>
				</div>

				<div className="our_team_para_layer layer7" id="keyart-0" data-speed="-0.4" data-blur="-5" data-baseblur="5">
					<div className="extra_trees slide">
						<img src="/images/extra_trees.svg" className="extra_trees_img" />
					</div>
				</div>

				<div className="our_team_para_layer layer8" data-speed="0" data-blur="-6" data-baseblur="6">
					<div className="close_trees slide">
						<img src="/images/trees_close.svg" className="close_trees_img" />
					</div>
				</div>

				<div className="our_team_para_layer layer9" data-speed="0" data-blur="-7" data-baseblur="7">
					<div className="close_rocks slide">
						<img src="/images/CloseRocksSVG.svg" className="close_rocks_img" />
					</div>
				</div>

				<div className="our_team_para_layer layer10" id="keyart-8" data-speed="100">

				</div>

			</div>
			<div className="para_layer_overlay" data-speed="100"></div>
		</div>
	);
}




function TeamGrid() {
	const { team } = useLoaderData<typeof loader>();


	return (
		<section id="team-grid">
			<div className="bg-gradient-to-b from-[#111412] to-wsm-cliff">
				<div className="h-20 ">

				</div>
				<div className="flex flex-row">
					<div className="flex-1 ">

					</div>
					<div className="">
						<div className="relative max-w-7xl mx-auto flex flex-col gap-10">
							{/*<div className="absolute top-0 -left-10 w-10 h-[100%] border-2 border-2 border-solid border-[#ffffff22] bg-[image:repeating-linear-gradient(315deg,_#ffffff44,_#ffffff44_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/15"></div>*/}
							<SectionHeaderText title1="THE HUMANS WHO" title2="SUMMIT MOUNTAINS" theme="dark" titlemultiline="true" />
							<div className="flex flex-wrap justify-center gap-8">
								{team.map((member: TeamMember, index: number) => {
									const initials = `${(member.first_name?.[0] ?? "")}${(member.last_name?.[0] ?? "")}`;
									const Wrapper = member.bio_article_id
										? ({ children }: { children: React.ReactNode }) => (
											<Link to={`/article/${member.bio_article_id}?trail=our-team`} aria-label={`View bio of ${member.first_name} ${member.last_name}`} className="w-full sm:w-[calc(50%-1.5rem)] md:w-[calc(33%-1.5rem)] min-w-[340px] group">
												{children}
											</Link>
										)
										: ({ children }: { children: React.ReactNode }) => (
											<div className="w-full sm:w-[calc(50%-1.5rem)] md:w-[calc(33%-1.5rem)] min-w-[340px] group">
												{children}
											</div>
										);
									return (
										<Fragment key={member.sf_id}>
										<Wrapper>
											<div className={`h-full rounded-[2rem] border-x-0 sm:border-x-4 border-y-4 border-solid border-[#6DE4F600] ${member.bio_article_id ? "hover:border-[#6DE4F6ff] transition-all cursor-pointer" : ""} no-underline text-inherit p-4`}>
												<div className="flex flex-col h-full relative z-10">
													{/* Top row: photo left, name/title right */}
													<div className="flex items-center flex-col">
														{member.photo_r2_key ? (
															<img
																src={`/api/assets/${member.photo_r2_key}`}
																alt={`${member.first_name} ${member.last_name}`}
																className="aspect-square w-1/1 rounded-[1rem] object-cover flex-shrink-0 bg-black"
															/>
														) : (
															<div className="w-1/1 aspect-square rounded-full bg-gradient-to-br from-brand-sky to-brand-teal text-white flex items-center justify-center text-xl font-bold flex-shrink-0">
																{initials}
															</div>
														)}
														<div className="text-center sm:text-left p-2 w-1/1">
															<h3 className="text-lg font-bold text-white">
																{member.first_name} {member.last_name}
															</h3>
															{member.title && (
																<p className="text-center sm:text-left text-wsm-glacier text-sm font-medium mt-1">
																	{member.title}
																</p>
															)}
															{/* Certifications */}
															{member.certifications && (
																<div
																	className="text-center sm:text-left text-gray-200 text-sm leading-relaxed flex-grow p-2"
																	dangerouslySetInnerHTML={{ __html: member.certifications }}
																/>
															)}
														</div>
													</div>
												</div>
											</div>
										</Wrapper>
										{/* On a phone the campfire comes after the second person. */}
										{index === 1 && <TeamCampfire show="phone" />}
										{/* The campfire comes after the fourth person: on a wide screen it fills the middle and the right of the second row. */}
										{index === 3 && <TeamCampfire show="wide" />}
										</Fragment>
									);
								})}
							</div>
							{/*<div className="absolute top-0 -right-10 w-10 h-[100%] border-2 border-2 border-solid border-[#ffffff22] bg-[image:repeating-linear-gradient(315deg,_#ffffff44,_#ffffff44_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/15"></div>*/}
						</div>
					</div>
					<div className="flex-1 ">

					</div>
				</div>
				<div className="h-20 ">

				</div>
			</div>
		</section>

	);
}


