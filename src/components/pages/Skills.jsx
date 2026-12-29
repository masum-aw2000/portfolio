// src/components/pages/Skills.jsx
/**
 * Skills component
 * Displays the skills and capabilities of the developer in categorized sections.
 * Each category contains a list of relevant skills.
 * The component is designed to be responsive and visually consistent with the rest of the portfolio.
 * It uses a grid layout to display skill categories and their respective items.
 */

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
      "SEO & Search Visibility",
      "Ongoing Support",
      "Domain & Hosting",
      "Analytics & Performance",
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
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-widest text-primary">
              {group.label}
            </h3>

            <ul className="space-y-3">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-3 text-sm font-medium text-ink"
                >
                  <i
                    className="fa-solid fa-check shrink-0 text-xs text-primary"
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;