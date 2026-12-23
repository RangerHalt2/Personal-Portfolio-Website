import { ArrowRight, ExternalLinkIcon, Github, X } from "lucide-react";
import { useState } from "react";
import { FaSteam, FaItchIo } from "react-icons/fa";

const projects = [
  {
    id: 0,
    title: "Anything but a Gun",
    description: "A roguelite first-person shooter on Steam with 2,000+ players, where you fight with everyday objects. Winner of Best Visual Design at UCF's Digital Media showcase. I co-managed the 14-person team, led its engineers and built the movement, weapon and upgrade systems.",
    image: "/projects/project0.png",
    tags: ["Unity", "C#", "Game Development"],
    projectPage: "/ABAG",
    demoUrl: "##",
    githubUrl: "https://github.com/RangerHalt2/Anything-But-A-Gun",
    externals: ["Steam", "Itch.io"],
    externalUrls: ["https://store.steampowered.com/app/4413900/Anything_But_A_Gun/", "https://himey.itch.io/anything-but-a-gun"],
  },
  {
    id: 5,
    title: "Project TCG",
    description:
      "A full-stack web platform for a trading card retailer that syncs inventory across Amazon, eBay and Shopify to prevent overselling. I managed the 4-person capstone team that built it, and I now lead its engineering as a volunteer.",
    image: "/projects/project5.png",
    tags: ["Web Development", "React", "Node.js", "PostgreSQL"],
    projectPage: "/ProjectTCG",
    demoUrl: "#",
    githubUrl: "#",
    githubMessage:
      "This repository is private because it runs a live business. I'm happy to walk through the architecture and my work on it.",
    externals: [],
    externalUrls: [],
  },
  {
    id: 2,
    title: "Dragon Block C - Zero S",
    description:
      "A live Minecraft server with 62K modpack installs on Technic and a peak of 2,000 unique players a month. I was a volunteer administrator and developer, building gameplay systems, UI, anti-cheat and story content.",
    image: "/projects/project2.png",
    tags: ["JavaScript", "Game Development"],
    projectPage: "/ZeroS",
    demoUrl: "https://www.technicpack.net/modpack/dragon-block-zero-s",
    githubUrl: "#",
    externals: ["Other"],
    externalUrls: ["https://www.technicpack.net/modpack/dragon-block-zero-s"],
  },
  {
    id: 1,
    title: "ThermoFlux",
    description:
      "A short puzzle game built around fire and ice abilities. I was lead engineer on a 5-person team, where I built the core gameplay systems and puzzle logic and designed several of the puzzles.",
    image: "/projects/project1.jpg",
    tags: ["Unity", "C#", "Game Development"],
    projectPage: "/ThermoFlux",
    demoUrl: "https://rangerhalt.itch.io/thermoflux",
    githubUrl: "https://github.com/RangerHalt2/ThermoFlux",
    externals: ["Itch.io"],
    externalUrls: ["https://rangerhalt.itch.io/thermoflux"],
  },
  {
    id: 4,
    title: "Out of Office",
    description:
      "A VR game developed in Unity where you're a scientist that accidentally shrinks themselves and must solve 4 puzzles to return to normal.",
    image: "/projects/project4.png",
    tags: ["Unity", "C#", "Game Development", "VR", "XR"],
    projectPage: "/OutOfOffice",
    demoUrl: "https://rangerhalt.itch.io/out-of-office",
    githubUrl: "https://github.com/RangerHalt2/OutOfOffice",
    externals: ["Itch.io"],
    externalUrls: ["https://rangerhalt.itch.io/out-of-office"],
  },
];

export const ProjectsSection = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [popUpMessage, setPopupMessage] = useState(
    "This Organization's Repositories are private, but I can share my code on request"
  );

  const handleClick = (e, project) => {
    const target = e.target.closest("a");
    if (!target) return;

    if (target.getAttribute("href") === "#") {
      e.preventDefault();
      setPopupMessage(
        project.githubMessage ??
        "The Organization Repository is Private, However I am at Liberty to Share My Work on a Request"
      );
      setShowPopup(true);
    } else if (target.getAttribute("href") === "##") {
      e.preventDefault();
      setPopupMessage(
        "The Demo for this project is currently unavailable, a steam page is coming soon. I can share a demo build on request, just reach out to me on LinkedIn or Discord or Email."
      );
      setShowPopup(true);
    } else {
      setShowPopup(false);
    }
  };

  return (
    <section id="projects" className="py-24 px-4 relative">
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-primary/50 z-50">
          <div className="bg-card p-6 rounded-lg shadow-lg max-w-sm w-full relative">
            <button
              className="absolute top-2 right-2 hover:"
              onClick={() => setShowPopup(false)}
            >
              <X className="text-primary" />
            </button>
            <p className="">{popUpMessage}</p>
          </div>
        </div>
      )}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Games and software I've built with teams and on my own, from a
          roguelite on Steam to an inventory platform for a trading card store.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group flex flex-col bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <a
                  href={project.projectPage}
                  alt="Redirects to the Project Page for this Project"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </a>
              </div>
              <div className="flex flex-col flex-1 p-6">
                <div>
                  <a
                    href={project.projectPage}
                    className="text-primary card-hover hover:text-primary-foreground underline"
                  >
                    <h3 className="text-xl font-semibold mb-1">
                      {project.title}
                    </h3>
                  </a>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 mt-auto mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium rounded-full bg-primary/20 text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col justify-between items-center">
                  <div
                    onClick={(e) => handleClick(e, project)}
                    className="flex space-x-3"
                  >
                    {project.externals?.map((platform, index) => {
                      const url = project.externalUrls?.[index];
                      if (!url) return null;

                      const icon = {
                        Steam: <FaSteam size={20} />,
                        "Itch.io": <FaItchIo size={20} />,
                        Other: <ExternalLinkIcon size={20} />,
                      }[platform];

                      return (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          className="text-foreground/80 hover:text-primary transition-colors duration-300 mt-auto"
                        >
                          {icon}
                        </a>
                      );
                    })}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300 mt-auto"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center gap-2 mt-12">
          <a
            className="cosmic-button text-white w-fit flex items-center mx-auto"
            href="https://github.com/RangerHalt2"
            target="_blank"
          >
            Check My GitHub{" "}
            <ArrowRight size={20} className="w-5 h-5 md:w-5 md:h-5" />
          </a>
          <a
            className="inline-block mt-4 text-sm text-foreground/80 hover:text-primary underline transition-colors duration-300"
            href="https://github.com/RangerHalt2/Personal-Portfolio-Website"
            target="_blank"
          >
            View this site's source code
          </a>
        </div>
      </div>
    </section>
  );
};
