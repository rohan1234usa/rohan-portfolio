// The page's sections in display order, shared by the navbar, the mobile menu, and the section rail.
// Keep it in the order of app/page.tsx; each id is the section's anchor. With six links the desktop
// navbar has about 16px to spare at 768px (see the gap note in Navbar.tsx), so a seventh needs room there.
export const SECTIONS = [
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "research", label: "Research" },
    { id: "contact", label: "Contact" },
] as const;
