// The campfire picture in the team grid on Who We Are.
// It takes the space of two team cards: the middle and the right card of the second row.
// The picture has no frame. Its edges fade out, so the background of the section shows around it.
export default function TeamCampfire() {
	return (
		<div className="order-first md:order-none w-full md:w-[calc(66%-1rem)] min-w-[340px] flex items-center justify-center">
			<img src="/images/team_campfire.svg" alt="The team around a campfire" className="w-full" />
		</div>
	);
}
