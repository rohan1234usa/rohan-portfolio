"use client";

import { ReactNode } from "react";
import { Code2, BrainCircuit, Database, PenTool, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { TechIcon } from "./TechIcon";
import { Reveal } from "./motion/Reveal";
import { StaggerGroup, StaggerItem } from "./motion/StaggerGroup";
import { EASE_OUT_QUAD, STAGGER, VIEWPORT } from "./motion/tokens";

interface SkillOne {
    title: string;
    icon: ReactNode;
    skills: string[];
}

const SkillColumn = ({ title, icon, skills }: SkillOne) => (
    <StaggerItem className="p-8 bg-surface border border-line rounded-sm hover:border-accent/50 transition-colors">
        <div className="flex items-center gap-3 mb-8">
            <div className="text-accent">
                {icon}
            </div>
            <h3 className="font-semibold text-base text-fg font-display">{title}</h3>
        </div>
        <StaggerGroup className="flex flex-wrap gap-2" stagger={STAGGER.chips}>
            {skills.map((s, i) => (
                <motion.span
                    key={i}
                    variants={{
                        hidden: { opacity: 0, y: 8 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT_QUAD } },
                    }}
                    whileHover={{ scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-bg-subtle text-fg-soft text-xs font-medium rounded-sm border border-transparent hover:border-accent/30 transition-colors cursor-default"
                >
                    <TechIcon name={s} />
                    {s}
                </motion.span>
            ))}
        </StaggerGroup>
    </StaggerItem>
);

export const Skills = () => {
    const SKILLS = {
        languages: ["Python", "Dart", "TypeScript", "C++", "Java", "Kotlin", "SQL", "JavaScript", "C#"],
        ai_cv: [
            "PyTorch",
            "NumPy",
            "YOLOv8",
            "OpenCV",
            "Computational Geometry",
            "RAG",
            "Gemini",
            "Gemma",
            "LangGraph",
            "ElevenLabs",
            "DINOv2",
            "Faiss",
            "ByteTrack",
            "TensorFlow",
        ],
        tools: ["Flutter", "Next.js", "Firebase", "Cloud Functions", "Docker", "AWS", "GCP", "FastAPI", "PostgreSQL", "MongoDB", "Vertex AI", "Unreal Engine"],
        design: ["Human-Computer Interaction", "Figma", "Prototyping", "User Personas", "Usability Testing", "Product Specs"],
    };

    return (
        <section id="skills" className="py-20 bg-bg-subtle">
            <div className="container mx-auto px-6 max-w-5xl">
                {/* Section Header */}
                <Reveal className="mb-12">
                    <h2 className="text-4xl lg:text-5xl font-bold text-fg mb-4 font-display flex items-center gap-3">
                        <Wrench className="text-accent" size={32} />
                        Skills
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
                <StaggerGroup className="grid md:grid-cols-2 gap-8" stagger={0.12}>
                    <SkillColumn
                        title="Languages"
                        icon={<Code2 size={20} />}
                        skills={SKILLS.languages}
                    />
                    <SkillColumn
                        title="AI & Vision"
                        icon={<BrainCircuit size={20} />}
                        skills={SKILLS.ai_cv}
                    />
                    <SkillColumn
                        title="Engineering"
                        icon={<Database size={20} />}
                        skills={SKILLS.tools}
                    />
                    <SkillColumn
                        title="Product & Design"
                        icon={<PenTool size={20} />}
                        skills={SKILLS.design}
                    />
                </StaggerGroup>
            </div>
        </section>
    );
};
