import SectionHeaderText from "./SectionHeaderText";

// Pills in named groups. The section shell is the same as SimplePillSection type "pills".
// SimplePillSection is not changed: use it for one flat list, and this for a grouped list.

interface Pill {
    buttontext: string;
    // Shows the pill in the light blue button color.
    highlight?: boolean;
}

interface PillGroup {
    title: string;
    pills: Pill[];
}

interface PillGroupSectionProps {
    groups: PillGroup[];
    // Pills in one centered row after the last group.
    lastPills?: Pill[];
    title1: string;
    title2: string;
    subtitle?: string;
    theme?: "light" | "dark" | "blue";
    // One centered line below the pills.
    footnote?: string;
}

// Pills sized to their text, so two or three share a row on a phone.
function GroupPill({ pill }: { pill: Pill }) {
    return (
        <div className={`px-3.5 py-2 sm:px-5 sm:py-2.5 ${pill.highlight ? "bg-brand-sky" : "bg-gray-50"} rounded-full shadow-md flex items-center justify-center`}>
            <span className={`text-[0.8rem] sm:text-sm font-[700] ${pill.highlight ? "text-summit-dark" : "text-gray-700"} whitespace-nowrap`}>
                {pill.buttontext}
            </span>
        </div>
    );
}

export default function PillGroupSection({ groups, lastPills = [], title1, title2, subtitle, theme = "light", footnote }: PillGroupSectionProps) {
    return (
        <section id="tech-groups" className="bg-gradient-to-b from-gray-100 to-gray-300 flex">
            <div className="flex flex-col flex-1">
                <div className="py-20 lg:py-28">
                    <div className="max-w-7xl mx-auto py-8 relative">
                        <div className="flex flex-row flex-wrap">
                            <div className="flex-1 sm:max-w-[70%]">
                                <SectionHeaderText
                                    title1={title1}
                                    title2={title2}
                                    subtitle={subtitle}
                                    theme={theme}
                                    titlemultiline="true"
                                />
                            </div>
                            <div />
                        </div>

                        <div className="flex flex-col gap-8 sm:gap-10 px-3 sm:px-4">
                            {groups.map((group) => (
                                <div key={group.title}>
                                    <h3 className="mb-3 sm:mb-4 text-center text-sm font-bold uppercase tracking-widest text-wsm-cliff">{group.title}</h3>
                                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                                        {group.pills.map((pill) => (
                                            <GroupPill key={pill.buttontext} pill={pill} />
                                        ))}
                                    </div>
                                </div>
                            ))}
                            {lastPills.length > 0 && (
                                <div className="flex justify-center">
                                    {lastPills.map((pill) => (
                                        <GroupPill key={pill.buttontext} pill={pill} />
                                    ))}
                                </div>
                            )}
                        </div>
                        {footnote && (
                            <p className="mt-10 px-4 text-lg text-center text-gray-600">{footnote}</p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
