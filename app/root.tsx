import {
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { organizationSchema, websiteSchema } from "~/lib/seo";
import gabatoUrl from "~/fonts/Gabato.ttf?url";

export const links: Route.LinksFunction = () => [
	{ rel: "preconnect", href: "https://fonts.googleapis.com" },
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous",
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap",
	},
	{ rel: "icon", href: "/favicon.ico", sizes: "any" },
	{ rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
	{ rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
	{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
	{ rel: "manifest", href: "/manifest.json" },
];

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
				<style>{`@font-face { font-family: 'Gabato'; src: url('${gabatoUrl}') format('truetype'); font-weight: normal; font-style: normal; } html,body{background-color:#000;}`}</style>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
				/>
				<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
			</head>
			<body className="bg-black" style={{ backgroundColor: "#000" }}>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = "Oops!";
	let details = "An unexpected error occurred.";
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Error";
		details =
			error.status === 404
				? "The requested page could not be found."
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	const notFound = isRouteErrorResponse(error) && error.status === 404;
	const links = [
		{ href: "/expertise", label: "What We Do" },
		{ href: "/case-studies", label: "Case Studies" },
		{ href: "/our-clients", label: "Our Clients" },
		{ href: "/resources", label: "Resources" },
	];

	// Plain anchors, not router links: this boundary also shows when the router itself failed.
	return (
		<main
			className="min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center font-[Montserrat]"
			style={{ background: "linear-gradient(160deg, #05070b 0%, #101622 55%, #0a3a4d 100%)" }}
		>
			<title>{notFound ? "Page Not Found | We Summit Mountains" : "Error | We Summit Mountains"}</title>
			<a href="/" aria-label="We Summit Mountains home" className="mb-12">
				<img src="/images/WSM_LOGO_V2_Norm_TXT_Wht.svg" alt="We Summit Mountains" className="h-14 lg:h-16" />
			</a>
			<p className="text-wsm-mountain text-sm font-bold tracking-[0.2em] uppercase mb-4">
				{notFound ? "Error 404" : "Error"}
			</p>
			<h1 className="text-white text-4xl lg:text-5xl font-bold mb-4">
				{notFound ? "This trail ends here." : message}
			</h1>
			<p className="text-gray-300 text-lg max-w-xl mb-10">
				{notFound ? "The page you asked for is not on our site. It may have moved." : details}
			</p>
			<a
				href="/"
				className="inline-block rounded-full bg-wsm-mountain px-8 py-3 text-sm font-bold uppercase tracking-wider text-wsm-dark transition-colors hover:bg-wsm-glacier"
			>
				Back to Home
			</a>
			<nav aria-label="Main pages" className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
				{links.map((link) => (
					<a key={link.href} href={link.href} className="text-gray-300 font-semibold transition-colors hover:text-wsm-mountain">
						{link.label}
					</a>
				))}
			</nav>
			{stack && (
				<pre className="mt-10 w-full max-w-3xl p-4 overflow-x-auto bg-black/40 text-gray-200 text-left text-sm rounded">
					<code>{stack}</code>
				</pre>
			)}
		</main>
	);
}
