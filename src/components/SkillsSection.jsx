import { useState } from "react";
import { cn } from "@/lib/utils";

const categories = ["all", "languages", "frontend", "backend", "game development", "design", "tools"];

const skills = [
  // Languages
  { name: "JavaScript/TypeScript", level: 90, category: "languages" },
  { name: "C#", level: 90, category: "languages" },
  { name: "Java", level: 85, category: "languages" },
  { name: "Python", level: 75, category: "languages" },
  { name: "SQL", level: 70, category: "languages" },
  { name: "C++", level: 65, category: "languages" },
  { name: "C", level: 60, category: "languages" },

  // Frontend
  { name: "React", level: 90, category: "frontend" },
  { name: "HTML/CSS", level: 70, category: "frontend" },
  { name: "Tailwind CSS", level: 60, category: "frontend" },
  { name: "Vite", level: 65, category: "frontend" },

  // Backend
  { name: "REST API Integration", level: 75, category: "backend" },
  { name: "Systems Integration", level: 70, category: "backend" },
  { name: "Node.js", level: 75, category: "backend" },
  { name: "PostgreSQL (NeonDB)", level: 65, category: "backend" },
  { name: "MongoDB", level: 50, category: "backend" },

  // Game Development
  { name: "Gameplay Programming", level: 90, category: "game development" },
  { name: "Unity", level: 90, category: "game development" },
  { name: "Unreal Engine", level: 65, category: "game development" },
  { name: "VR Development", level: 70, category: "game development" },

  // Design
  { name: "Game Design", level: 80, category: "design" },
  { name: "Adobe Premiere Pro", level: 70, category: "design" },
  { name: "Adobe Photoshop", level: 65, category: "design" },
  { name: "UI/UX Design", level: 55, category: "design" },
  { name: "Level Design", level: 50, category: "design" },

  // Tools
  { name: "Visual Studio Code", level: 85, category: "tools" },
  { name: "Git/GitHub", level: 85, category: "tools" },
  { name: "AI-Assisted Development (Claude)", level: 80, category: "tools" },
  { name: "Machine Learning Basics (Python)", level: 30, category: "tools" },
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skills, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skills.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skills.level + "%" }}
                />
              </div>
              <div className="grid grid-cols2">
                <div className="text-right mt-1">
                  <span className="text-sm text-muted-foreground">
                    {skills.level}%
                  </span>
                </div>
                <div className="absolute text-left">
                  <span className="text-sm text-muted-foreground">
                    {skills.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
