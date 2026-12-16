import { useEffect, useState } from "react";

// The campfire picture in the team grid on Who We Are.
// It takes the space of two team cards: the middle and the right card of the second row.
// The picture has no frame. Its edges fade out, so the background of the section shows around it.

// Where each person's head is in the picture, in percent from the left and from the top.
const HEADS = [
	{ x: 22.7, y: 32.4 },
	{ x: 27.3, y: 35 },
	{ x: 35.3, y: 48 },
	{ x: 43.3, y: 37.1 },
	{ x: 57, y: 46.9 },
	{ x: 67.7, y: 48.6 },
	{ x: 78, y: 44.1 },
];

// The talk around the fire. Each list is one conversation: two people take turns, line by line.
// A line written as { third: "..." } is said by a third person.
// To change what they say, edit this list. Keep each line short so it fits on a phone.
type Line = string | { third: string };
const TALK: Line[][] = [
	["It worked in the sandbox.", "It always works in the sandbox.", "Fair."],
	["Is there an API for that?", "If there is, we can connect it."],
	["Flow or Apex?", "Flow.", "Good answer."],
	["I think my build is done.", "Did you make sure to test it as a user?", "Twice!"],
	["Which summit tomorrow?", "See that big one over there?", "I'll bring the coffee."],
	["Who's carrying the pack tomorrow?", "We'll take turns.", "That's how we get there."],
	["The view was worth it.", "Yeah, that was great.", "I can't wait for the next one."],
	["What do they actually need?", "Let's just call them.", "Now?", "Now!"],
	["Build the simple version first.", "Then make it better.", "That's it!"],
	["Who's got this one?", "I'll take it.", "Thanks."],
	["Who brought the marshmallows?", "I thought you did.", { third: "I did." }],
	["One more story.", "You said that an hour ago.", "But it's a good one!"],
	["Is this seat taken?", "We saved it for you.", "Thanks."],
];

const SHOW_MS = 3200; // how long one line stays
const FADE_MS = 500; // the fade in and the fade out
const REST_MS = 2600; // the quiet time between two conversations

type Bubble = { text: string; head: number };

// show "phone": only below 768 px, full width. show "wide": only from 768 px, two thirds of the row.
export default function TeamCampfire({ show }: { show: "phone" | "wide" }) {
	const [bubble, setBubble] = useState<Bubble | null>(null);
	const [visible, setVisible] = useState(false);

	// The conversations are picked at random in the browser, so the server render has no bubble.
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let timer: ReturnType<typeof setTimeout>;
		let last = -1;

		// The conversations play in a shuffled order. None repeats until all of them have played.
		let order: number[] = [];
		const nextTalk = () => {
			if (order.length === 0) {
				order = TALK.map((_, n) => n);
				for (let n = order.length - 1; n > 0; n--) {
					const m = Math.floor(Math.random() * (n + 1));
					[order[n], order[m]] = [order[m], order[n]];
				}
				// A new round does not start with the conversation that ended the last round.
				if (order[order.length - 1] === last) order.reverse();
			}
			last = order.pop() as number;
			return last;
		};

		const startTalk = () => {
			const talk = nextTalk();
			// Three different people, in a random order. The third one talks only in a line marked "third".
			const people = HEADS.map((_, n) => n);
			for (let n = people.length - 1; n > 0; n--) {
				const m = Math.floor(Math.random() * (n + 1));
				[people[n], people[m]] = [people[m], people[n]];
			}
			sayLine(TALK[talk], 0, people.slice(0, 3));
		};

		const sayLine = (lines: Line[], index: number, speakers: number[]) => {
			const line = lines[index];
			setBubble(typeof line === "string" ? { text: line, head: speakers[index % 2] } : { text: line.third, head: speakers[2] });
			setVisible(true);
			timer = setTimeout(() => {
				setVisible(false);
				const more = index + 1 < lines.length;
				timer = setTimeout(() => (more ? sayLine(lines, index + 1, speakers) : startTalk()), more ? FADE_MS : REST_MS);
			}, SHOW_MS);
		};

		timer = setTimeout(startTalk, 1500);
		return () => clearTimeout(timer);
	}, []);

	const head = bubble ? HEADS[bubble.head] : null;

	return (
		<div className={`${show === "phone" ? "flex md:hidden w-full" : "hidden md:flex md:w-[calc(66%-1rem)]"} min-w-[340px] items-center justify-center`}>
			<div className="relative w-full">
				<img src="/images/team_campfire.svg" alt="The team around a campfire" className="w-full" />
				{bubble && head && (
					<div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity ease-in-out" style={{ opacity: visible ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}>
						{/* The bubble is centered above the person who talks. The small tail is always in the middle of its bottom edge. */}
						<div className="absolute -translate-x-1/2 flex flex-col items-center" style={{ left: `${head.x}%`, bottom: `${100 - head.y + 3}%` }}>
							<p className="w-max max-w-[9.5rem] sm:max-w-[11rem] rounded-xl bg-[#fff4e2] px-3 py-1.5 text-center text-xs sm:text-sm font-semibold leading-snug text-gray-900">{bubble.text}</p>
							<span className="-mt-1.5 h-3 w-3 rotate-45 bg-[#fff4e2]" />
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
