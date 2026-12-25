"use client";

import { ReactNode, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, BookOpen, BadgeCheck, ChevronDown, FileText, GraduationCap } from "lucide-react";
import { LINKS } from "@/lib/links";
import { Reveal } from "./motion/Reveal";
import { StaggerGroup, StaggerItem } from "./motion/StaggerGroup";
import { DURATION, EASE_OUT_QUAD, VIEWPORT } from "./motion/tokens";
import { useReducedMotionSafe } from "./motion/useReducedMotionSafe";
import { PingDot } from "./PingDot";

interface CourseGroup {
    area: string;
    courses: { code: string; name: string }[];
}

// Grouped by area, as AP_GROUPS is by subject, so the depth in AI shows before any course is read.
const COURSE_GROUPS: CourseGroup[] = [
    {
        area: "AI & Machine Learning",
        courses: [
            { code: "CS 171", name: "Artificial Intelligence" },
            { code: "CS 178", name: "Machine Learning & Data Mining" },
            { code: "CS 175", name: "Project in AI" },
            { code: "CS 177", name: "Probability in CS" },
            { code: "CS 121", name: "Information Retrieval" },
        ],
    },
    {
        area: "Algorithms & Systems",
        courses: [
            { code: "CS 161", name: "Algorithm Design & Analysis" },
            { code: "CS 165", name: "Project in Algorithms & Data Structures" },
            { code: "CS 122A", name: "Data Management" },
            { code: "CS 143A", name: "Operating Systems" },
            { code: "ICS 46", name: "Data Structures & Analysis" },
        ],
    },
    {
        area: "Software & Design",
        courses: [
            { code: "INF 131", name: "Human-Computer Interaction" },
            { code: "INF 43", name: "Software Engineering" },
            { code: "ICS 45C", name: "Programming in C/C++" },
        ],
    },
    {
        area: "Math",
        courses: [
            { code: "STATS 67", name: "Probability & Statistics" },
            { code: "MATH 3A", name: "Linear Algebra" },
        ],
    },
];

// The header's pills. Outlined: a plain fact or document, such as the GPA, the transcript or the "Up next"
// status. Filled: an honor or a certification, led by its icon.
const PILL = "inline-flex items-center gap-2 px-4 py-2 border border-line text-sm font-medium";
const OUTLINE_PILL = `${PILL} text-fg-soft`;
const FILLED_PILL = `${PILL} bg-bg-subtle text-fg`;

// The public record of the Google Cloud certification. It expires on Dec 27, 2028.
const GENAI_LEADER_BADGE = "https://www.credly.com/badges/86429631-20b2-48ee-80ac-36a469302923";

interface PlannedStudy {
    /** Sits where a school's name goes. */
    eyebrow: string;
    degree: string;
    meta: string;
    /** The pill beside the live dot. */
    status: string;
}

// Applications only so far, so the card names the field and says "applying", never a school or "incoming".
// Once an offer is accepted, put the school in the eyebrow, keep the degree, and swap this dashed card for
// a solid SchoolCard. The status badge's MS_PLAN (components/Availability.tsx) says the same in brief.
// The \u00a0 (no-break space) keeps "Computer Science" together: phones wrap the title, and without it
// "Science" sits alone on the second line.
const NEXT_STUDY: PlannedStudy = {
    eyebrow: "Up next · Graduate school",
    degree: "M.S. in AI & Computer\u00a0Science",
    meta: "Applying now · Fall 2027 start",
    status: "Applications in progress",
};

interface ApCourse {
    name: string;
    score: 1 | 2 | 3 | 4 | 5;
}

interface ApGroup {
    subject: string;
    courses: ApCourse[];
}

// Grouped the way the LinkedIn profile groups them, so the two stay in step. Names drop
// the "AP " prefix: the bar label already says it.
const AP_GROUPS: ApGroup[] = [
    {
        subject: "Computer Science & Math",
        courses: [
            { name: "Computer Science A", score: 5 },
            { name: "Calculus BC", score: 5 },
            { name: "Calculus AB", score: 5 },
            { name: "Statistics", score: 4 },
        ],
    },
    {
        subject: "Science",
        courses: [
            { name: "Physics 1", score: 5 },
            { name: "Environmental Science", score: 5 },
            { name: "Physics C: Mechanics", score: 4 },
            { name: "Chemistry", score: 4 },
            { name: "Psychology", score: 4 },
        ],
    },
    {
        subject: "Humanities & Language",
        courses: [
            { name: "English Language", score: 4 },
            { name: "French Language", score: 4 },
            { name: "U.S. Government & Politics", score: 4 },
            { name: "Macroeconomics", score: 3 },
        ],
    },
];

// The bars derive their count and teaser from the arrays above, so neither can drift from its panel.
const COURSES = COURSE_GROUPS.flatMap((group) => group.courses);
const COURSE_TEASER = COURSES.map((course) => course.name).join(" · ");
const AP_COUNT = AP_GROUPS.reduce((n, group) => n + group.courses.length, 0);
const AP_TEASER = AP_GROUPS.map((group) => group.subject).join(" · ");

/** Badge tint by score. The digit stays on fg / fg-soft: accent-warm text is ~2:1 on white. */
const scoreBadge = (score: ApCourse["score"]) =>
    score === 5
        ? "bg-accent-warm/15 border-accent-warm/40 text-fg"
        : score === 4
            ? "bg-bg-subtle border-line text-fg"
            : "border-line text-fg-soft";

interface SchoolCardProps {
    school: string;
    degree: string;
    /** A line between the degree and the dates, such as a specialization. */
    specialization?: string;
    meta: string;
    /** Right-hand column of the header. Omit when a school has nothing to summarise there. */
    pills?: ReactNode;
    /** Bar label, rendered as "LABEL · count". Never changes, so nothing shifts on toggle. */
    label: string;
    count: number;
    /** One-line preview beside the label while collapsed. Decorative: hidden from AT and on phones. */
    teaser: string;
    children: ReactNode;
}

type SchoolHeaderProps = Pick<SchoolCardProps, "school" | "degree" | "specialization" | "meta" | "pills">;

/** A pill that opens its proof in a new tab, with the Research cards' arrow and hover. `hint` tells screen
 *  readers where it goes, since the label names the achievement or document and not the destination. */
const PillLink = ({ href, className, hint, children }: { href: string; className: string; hint: string; children: ReactNode }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group ${className} hover:border-accent/50 hover:text-accent outline-hidden focus-visible:ring-2 focus-visible:ring-accent`}
    >
        {children}
        <span className="sr-only">: {hint}, opens in a new tab</span>
        <ArrowUpRight
            size={14}
            className="shrink-0 text-fg-muted group-hover:text-accent transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
    </a>
);

/** The header every Education card shares: school, degree and dates on the left, pills on the right. */
const SchoolHeader = ({ school, degree, specialization, meta, pills }: SchoolHeaderProps) => (
    <div className="p-8 md:p-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        {/* From lg the left column keeps its natural lines and the pills wrap instead, which is
            also what brings the collapsed UCI card level with Monta Vista's. Not from md: at 768px
            with classic scrollbars the pills column would be narrower than the widest pill. */}
        <div className="lg:shrink-0">
            <p className="text-xs font-medium tracking-widest text-accent uppercase mb-2">{school}</p>
            <h3 className="text-2xl font-bold text-fg font-display mb-1">{degree}</h3>
            {/* fg-soft, not the dates' fg-muted: muted is ~3:1 on white, too faint for part of the degree */}
            {specialization && <p className="text-sm text-fg-soft mb-1">{specialization}</p>}
            <p className="text-sm text-fg-muted font-light">{meta}</p>
        </div>
        {pills && <div className="flex flex-wrap gap-3 md:text-right items-start">{pills}</div>}
    </div>
);

/** Study that hasn't started: a school header in a dashed border, with no bar or panel, so it reads as
 *  planned rather than enrolled. The live dot is the one Research uses for its "Current" label. */
const PlannedCard = ({ eyebrow, degree, meta, status }: PlannedStudy) => (
    <StaggerItem className="border border-dashed border-line-strong">
        <SchoolHeader
            school={eyebrow}
            degree={degree}
            meta={meta}
            pills={
                <div className={OUTLINE_PILL}>
                    <PingDot />
                    {status}
                </div>
            }
        />
    </StaggerItem>
);

/** Names a group inside a card's panel. Global h1–h6 rules are unlayered, so the inner span carries the style
 *  rather than the heading. fg-soft, not fg-muted (3.0:1 on white): this is what tells the groups apart. */
const PanelLabel = ({ children }: { children: ReactNode }) => (
    <h4 className="mb-2">
        <span className="text-xs font-medium tracking-widest uppercase text-fg-soft">{children}</span>
    </h4>
);

/** One school: the header every card shares, then a full-width bar that opens a panel beneath it.
 *  Each card owns its `open`, so both can be open at once and neither closes the other. */
const SchoolCard = ({ school, degree, specialization, meta, pills, label, count, teaser, children }: SchoolCardProps) => {
    const [open, setOpen] = useState(false);
    const panelId = useId();
    const reduce = useReducedMotionSafe();

    return (
        <StaggerItem className="border border-line bg-surface">
            <SchoolHeader school={school} degree={degree} specialization={specialization} meta={meta} pills={pills} />

            {/* cursor-pointer: v4 preflight leaves buttons on cursor: default. outline-hidden, not -none:
                it keeps a transparent outline that forced-colors mode renders where the ring can't show.
                The transition classes sit on the icon and teaser, not the button — the unlayered
                `a, button { transition: all }` rule in globals.css wins on the button itself. */}
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls={open ? panelId : undefined}
                className="group w-full flex items-center gap-2 sm:gap-3 px-8 md:px-10 py-4 border-t border-line text-left cursor-pointer hover:bg-accent/5 outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
            >
                <BookOpen aria-hidden size={16} className="text-accent shrink-0" />
                {/* Not shrink-0: up to 360px the label wraps to two lines instead of pushing the chevron out of the
                    card. gap-2 on phones is what keeps "RELEVANT COURSEWORK · 15" on one line at 375. */}
                <span className="text-xs font-medium tracking-widest uppercase text-fg-soft group-hover:text-accent transition-colors">
                    {label} · {count}
                </span>
                {/* invisible as well as opacity-0 while open: find-in-page and select-all skip visibility:hidden,
                    but not transparent text, and the same names are right there in the panel. */}
                <span
                    aria-hidden
                    className={`hidden sm:block min-w-0 flex-1 truncate text-sm text-fg-muted font-light transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${open ? "opacity-0 invisible" : "opacity-100"}`}
                >
                    {teaser}
                </span>
                <ChevronDown
                    aria-hidden
                    size={16}
                    className={`ml-auto shrink-0 text-fg-muted group-hover:text-accent transition-all duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
                />
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    // Bare: padding lives on the inner div, or framer measures the auto height short and it jumps.
                    // No opacity on the way in: the items inside fade themselves, and fading the panel too would
                    // double-attenuate them. Contents are client-only; the teaser is what the server HTML carries.
                    <motion.div
                        id={panelId}
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : DURATION.short, ease: EASE_OUT_QUAD }}
                        className="overflow-hidden"
                    >
                        <div className="px-8 md:px-10 pb-8 md:pb-10 pt-2">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </StaggerItem>
    );
};

export const Education = () => (
    <section id="education" className="py-16 bg-bg relative">
        <div className="container mx-auto px-6 max-w-5xl">

            {/* Section header */}
            <Reveal className="mb-12">
                <h2 className="text-4xl lg:text-5xl font-bold text-fg mb-4 font-display flex items-center gap-3">
                    <GraduationCap className="text-accent" size={32} />
                    Education
                </h2>
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_QUAD }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="w-full h-px bg-line"
                />
            </Reveal>

            <StaggerGroup stagger={0.15} className="space-y-6">
                <PlannedCard {...NEXT_STUDY} />

                <SchoolCard
                    school="University of California, Irvine"
                    degree="B.S. Computer Science"
                    specialization="Specialization in Intelligent Systems"
                    meta="Sept 2024 – Jun 2027 (expected) · Class of 2027"
                    pills={
                        <>
                            {/* GPA pill */}
                            <div className={OUTLINE_PILL}>
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-warm shrink-0" />
                                GPA 3.93
                            </div>

                            {/* Dean's Honor List pill */}
                            <div className={FILLED_PILL}>
                                <Award size={14} className="text-accent-warm shrink-0" />
                                Dean&apos;s Honor List — All Quarters
                            </div>

                            {/* Transcript pill: backs up the two before it, quarter by quarter */}
                            <PillLink href={LINKS.transcript} className={OUTLINE_PILL} hint="PDF">
                                <FileText size={14} className="text-accent-warm shrink-0" />
                                Unofficial transcript
                            </PillLink>

                            {/* Certification pill */}
                            <PillLink href={GENAI_LEADER_BADGE} className={FILLED_PILL} hint="badge on Credly">
                                <BadgeCheck size={14} className="text-accent-warm shrink-0" />
                                Google Cloud Generative AI Leader
                            </PillLink>
                        </>
                    }
                    label="Relevant Coursework"
                    count={COURSES.length}
                    teaser={COURSE_TEASER}
                >
                    {/* Mounts on click, so it animates on its own rather than waiting for the viewport guard */}
                    <StaggerGroup immediate stagger={0.06} className="space-y-6">
                        {COURSE_GROUPS.map((group) => (
                            <StaggerItem key={group.area} y={8} duration={DURATION.short}>
                                <PanelLabel>{group.area}</PanelLabel>
                                <ul role="list" className="flex flex-wrap gap-3">
                                    {group.courses.map((course) => (
                                        <li
                                            key={course.code}
                                            className="group flex items-center gap-2 px-4 py-2 border border-line bg-surface hover:border-accent/40 hover:bg-accent/5 transition-colors duration-300 cursor-default"
                                        >
                                            {/* nowrap: inside the card the chips are 64px narrower, so only the name may wrap */}
                                            <span className="whitespace-nowrap text-xs font-bold text-accent/80 group-hover:text-accent transition-colors">
                                                {course.code}
                                            </span>
                                            <span className="text-sm text-fg-soft font-light">{course.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </StaggerItem>
                        ))}
                    </StaggerGroup>
                </SchoolCard>

                <SchoolCard
                    school="Monta Vista High School"
                    degree="High School Diploma"
                    meta="2020 – 2024 · Cupertino, CA"
                    pills={
                        // College Board's award for averaging 3.5 or more with at least five scores of 3 or higher
                        <div className={FILLED_PILL}>
                            <Award size={14} className="text-accent-warm shrink-0" />
                            AP Scholar with Distinction
                        </div>
                    }
                    label="AP Coursework"
                    count={AP_COUNT}
                    teaser={AP_TEASER}
                >
                    <StaggerGroup immediate stagger={0.06}>
                        {/* Two columns from sm: three at md leaves ~192px each, which wraps the longest names */}
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {AP_GROUPS.map((group) => (
                                <StaggerItem key={group.subject} y={8} duration={DURATION.short}>
                                    <PanelLabel>{group.subject}</PanelLabel>
                                    {/* role="list": Safari drops the list semantics of a list preflight has unstyled */}
                                    <ul role="list">
                                        {group.courses.map((course) => (
                                            <li
                                                key={course.name}
                                                className="flex items-center justify-between gap-3 py-2 border-b border-line last:border-0"
                                            >
                                                <span className="text-sm text-fg-soft font-light">{course.name}</span>
                                                <span
                                                    className={`inline-flex items-center justify-center w-7 h-7 shrink-0 rounded-sm border font-mono text-xs tabular-nums ${scoreBadge(course.score)}`}
                                                >
                                                    {course.score}
                                                    <span className="sr-only"> of 5</span>
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </StaggerItem>
                            ))}
                        </div>
                        {/* A div, not a p: the global p/li line-height rule is unlayered and would win. */}
                        <StaggerItem y={8} duration={DURATION.short} className="mt-6 text-xs text-fg-soft">
                            AP exam scores; 5 is the highest.
                        </StaggerItem>
                    </StaggerGroup>
                </SchoolCard>
            </StaggerGroup>

        </div>
    </section>
);
