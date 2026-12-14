/**
 * The two diagrams on the Fractional CTO Services page, drawn as SVG in the site colors
 * (the client side is the warm peach, We Summit Mountains is the brand blue).
 * They replace the two exported diagram SVGs that were inline in the page.
 */

// Diagram colors: the client side is the warm peach, We Summit Mountains is the brand blue.
const DIAGRAM = {
	peach: "#fcdebe",
	sky: "#53c4ee",
	glacier: "#b1e2f5",
	cliff: "#036588",
	row: "#1b2738",
	ink: "#0d1a29",
};

function DiagramPanel({ x, color, rows }: { x: number; color: string; rows: string[] }) {
	return (
		<g>
			<rect x={x} y={232} width={330} height={300} rx={10} fill={color} />
			<text x={x + 165} y={270} textAnchor="middle" fontSize={26} fontWeight={800} fill={DIAGRAM.ink}>Responsibilities</text>
			{rows.map((row, i) => (
				<g key={row}>
					<rect x={x + 6} y={290 + i * 78} width={318} height={70} rx={4} fill={DIAGRAM.row} />
					<text x={x + 165} y={334 + i * 78} textAnchor="middle" fontSize={25} fontWeight={600} fill="#ffffff">{row}</text>
				</g>
			))}
		</g>
	);
}

// The executive team and the We Summit Mountains CTO, their responsibilities, and the communication between them.
export function CollaborateDiagram() {
	return (
		<svg className="max-w-xl" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 560" width="100%" role="img" aria-label="The executive team owns operations, business strategy and goals. The We Summit Mountains CTO owns technology, tech planning and KPI reporting. The two sides communicate at every level." style={{ fontFamily: "inherit" }}>
			<defs>
				<marker id="fcto-collab-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
					<path d="M0 0L10 5L0 10z" fill={DIAGRAM.glacier} />
				</marker>
			</defs>

			{/* Executive team: three stacked cards */}
			<rect x={25} y={30} width={330} height={110} rx={10} fill={DIAGRAM.peach} opacity={0.45} />
			<rect x={40} y={45} width={330} height={110} rx={10} fill={DIAGRAM.peach} opacity={0.7} />
			<rect x={55} y={60} width={330} height={110} rx={10} fill={DIAGRAM.peach} />
			<text x={220} y={108} textAnchor="middle" fontSize={29} fontWeight={800} fill={DIAGRAM.ink}>EXECUTIVE</text>
			<text x={220} y={144} textAnchor="middle" fontSize={29} fontWeight={800} fill={DIAGRAM.ink}>TEAM</text>

			{/* We Summit Mountains CTO */}
			<rect x={730} y={60} width={330} height={110} rx={10} fill={DIAGRAM.sky} />
			<text x={895} y={108} textAnchor="middle" fontSize={29} fontWeight={800} fill={DIAGRAM.ink}>WE SUMMIT</text>
			<text x={895} y={144} textAnchor="middle" fontSize={29} fontWeight={600} fill={DIAGRAM.ink}>CTO</text>

			{/* Communication between the two */}
			<text x={557} y={98} textAnchor="middle" fontSize={19} fontWeight={700} letterSpacing={2} fill={DIAGRAM.glacier}>COMMUNICATION</text>
			<line x1={400} y1={118} x2={715} y2={118} stroke={DIAGRAM.glacier} strokeWidth={3} markerStart="url(#fcto-collab-arrow)" markerEnd="url(#fcto-collab-arrow)" />

			{/* Each side reports up to its own box */}
			<line x1={220} y1={226} x2={220} y2={186} stroke={DIAGRAM.glacier} strokeWidth={3} markerEnd="url(#fcto-collab-arrow)" />
			<line x1={895} y1={226} x2={895} y2={186} stroke={DIAGRAM.glacier} strokeWidth={3} markerEnd="url(#fcto-collab-arrow)" />

			<DiagramPanel x={55} color={DIAGRAM.peach} rows={["Operations", "Business Strategy", "Defining Goals"]} />
			<DiagramPanel x={730} color={DIAGRAM.sky} rows={["Technology", "Tech Planning", "KPI Reporting"]} />

			{[325, 403, 481].map((y) => (
				<line key={y} x1={400} y1={y} x2={715} y2={y} stroke={DIAGRAM.glacier} strokeWidth={3} markerStart="url(#fcto-collab-arrow)" markerEnd="url(#fcto-collab-arrow)" />
			))}
		</svg>
	);
}

const PROCESS_COLUMNS = [
	{ title: "PLAN", color: "#036588", titleColor: "#ffffff", rows: ["DEFINE SUCCESS", "DEEP DISCOVERY", "PRIORITIZE"] },
	{ title: "IMPLEMENT", color: "#53c4ee", titleColor: "#0d1a29", rows: ["BUILD", "DEPLOY", "ITERATE"] },
	{ title: "MAINTAIN", color: "#b1e2f5", titleColor: "#0d1a29", rows: ["REPORT ON KPIS", "MAINTENANCE", "PRIORITIZE FEEDBACK"] },
];

// Plan, implement, maintain, then move to the next mountain and plan again.
export function ProcessDiagram() {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" width="100%" role="img" aria-label="Our process: plan, implement, maintain, then move to the next mountain and plan again." style={{ fontFamily: "inherit", maxWidth: "1100px" }}>
			<defs>
				<marker id="fcto-process-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto">
					<path d="M0 0L10 5L0 10z" fill={DIAGRAM.peach} />
				</marker>
			</defs>

			{PROCESS_COLUMNS.map((column, c) => {
				const x = 10 + c * 405;
				return (
					<g key={column.title}>
						<rect x={x} y={10} width={370} height={300} rx={10} fill={column.color} />
						<text x={x + 185} y={52} textAnchor="middle" fontSize={29} fontWeight={800} letterSpacing={1} fill={column.titleColor}>{column.title}</text>
						{column.rows.map((row, i) => (
							<g key={row}>
								<rect x={x + 6} y={74 + i * 74} width={358} height={66} rx={4} fill={DIAGRAM.row} />
								<text x={x + 185} y={116 + i * 74} textAnchor="middle" fontSize={24} fontWeight={600} fill="#ffffff">{row}</text>
							</g>
						))}
						{c < 2 && <path d={`M${x + 377} 24L${x + 398} 40L${x + 377} 56z`} fill="#ffffff" />}
					</g>
				);
			})}

			{/* Maintain leads to the next mountain, and the next mountain leads back to Plan */}
			<path d="M1005 322C1005 400 930 425 803 425" fill="none" stroke={DIAGRAM.peach} strokeWidth={8} strokeLinecap="round" markerEnd="url(#fcto-process-arrow)" />
			<path d="M400 425C270 425 195 400 195 334" fill="none" stroke={DIAGRAM.peach} strokeWidth={8} strokeLinecap="round" markerEnd="url(#fcto-process-arrow)" />

			<rect x={415} y={365} width={370} height={120} rx={10} fill={DIAGRAM.peach} />
			<text x={600} y={414} textAnchor="middle" fontSize={26} fontWeight={800} fill={DIAGRAM.ink}>MOVE TO THE NEXT</text>
			<text x={600} y={448} textAnchor="middle" fontSize={26} fontWeight={800} fill={DIAGRAM.ink}>MOUNTAIN</text>
			<path d="M565 512L600 464L635 512z" fill="#ffffff" stroke={DIAGRAM.ink} strokeWidth={3} strokeLinejoin="round" />
		</svg>
	);
}
