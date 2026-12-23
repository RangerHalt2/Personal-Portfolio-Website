import { useState } from "react";
import { cn } from "@/lib/utils";

const categories = ["all", "languages", "frontend", "backend", "game development", "design", "tools"];

const levels = [
  { id: "core", title: "Core", description: "What I build with most" },
  {
    id: "proficient",
    title: "Proficient",
    description: "Used in real projects",
  },
  {
    id: "familiar",
    title: "Familiar",
    description: "Can work with it, still building experience",
  },
];

const skills = [
  // Languages
  { name: "JavaScript/TypeScript", level: "core", category: "languages" },
  { name: "C#", level: "core", category: "languages" },
  { name: "Java", level: "core", category: "languages" },
  { name: "Python", level: "proficient", category: "languages" },
  { name: "SQL", level: "proficient", category: "languages" },
  { name: "C++", level: "proficient", category: "languages" },
  { name: "C", level: "familiar", category: "languages" },

  // Frontend
  { name: "React", level: "core", category: "frontend" },
  { name: "HTML/CSS", level: "proficient", category: "frontend" },
  { name: "Tailwind CSS", level: "proficient", category: "frontend" },
  { name: "Vite", level: "proficient", category: "frontend" },

  // Backend
  { name: "REST API Integration", level: "core", category: "backend" },
  { name: "Systems Integration", level: "core", category: "backend" },
  { name: "Node.js", level: "core", category: "backend" },
  { name: "PostgreSQL (NeonDB)", level: "proficient", category: "backend" },
  { name: "MongoDB", level: "familiar", category: "backend" },

  // Game Development
  { name: "Gameplay Programming", level: "core", category: "game development" },
  { name: "Unity", level: "core", category: "game development" },
  { name: "Unreal Engine", level: "proficient", category: "game development" },
  { name: "VR Development", level: "proficient", category: "game development" },

  // Design
  { name: "Game Design", level: "core", category: "design" },
  { name: "Adobe Premiere Pro", level: "proficient", category: "design" },
  { name: "Adobe Photoshop", level: "proficient", category: "design" },
  { name: "UI/UX Design", level: "familiar", category: "design" },
  { name: "Level Design", level: "familiar", category: "design" },

  // Tools
  { name: "Git/GitHub", level: "core", category: "tools" },
  { name: "AI-Assisted Development (Claude)", level: "proficient", category: "tools" },
  { name: "Machine Learning Basics (Python)", level: "familiar", category: "tools" },
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-white"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {levels.map((level) => {
            const levelSkills = filteredSkills.filter(
              (skill) => skill.level === level.id
            );
            if (levelSkills.length === 0) return null;

            return (
              <div key={level.id} className="bg-card p-6 rounded-lg shadow-xs">
                <h3 className="font-semibold text-xl">{level.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {level.description}
                </p>
                <ul className="flex flex-wrap justify-center gap-3 mt-5">
                  {levelSkills.map((skill) => (
                    <li
                      key={skill.name}
                      className="px-4 py-1.5 text-sm font-medium rounded-full bg-primary/20 text-foreground"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
