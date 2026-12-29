// src/components/pages/Skills.jsx
const skillCategories = [
  {
    label: "Build & Design",
    items: [
      "React",
      "Tailwind CSS",
      "Figma",
      "Mobile-First Design",
      "UI/UX Wireframing",
    ],
  },
  {
    label: "Systems & Data",
    items: [
      "Supabase",
      "Google Workspace Setup",
      "Event Registration",
      "Form & Email Routing",
      "Self-Managed Content",
    ],
  },
  {
    label: "Strategy & Support",
    items: [
      "Tech Consulting",
      "Site Redesigns",
      "Domain & Hosting",
      "Rapid Prototyping",
    ],
  },
];

const Skills = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="mb-10 text-center">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Tools &amp; Capabilities
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          The mix of design, code, and consulting I bring to every project.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
        {skillCategories.map((group) => (
          <div
            key={group.label}
            className="flex flex-col rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm"
          >
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary">
              {group.label}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-ink/10 bg-bg/70 px-3.5 py-1.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;