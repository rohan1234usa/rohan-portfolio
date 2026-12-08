// The page's sections in display order, shared by the navbar, the mobile menu, and the section rail.
// Keep it in the order of app/page.tsx; each id is the section's anchor.
export const SECTIONS = [
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "research", label: "Research" },
    { id: "contact", label: "Contact" },
] as const;
