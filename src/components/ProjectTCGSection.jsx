import { Github, X } from "lucide-react";
import { useState } from "react";
import { ScrollHint } from "./ScrollHint";

const architecture = [
  {
    name: "React",
    label: "Frontend",
    detail: "The dashboard staff use to manage inventory and orders.",
  },
  {
    name: "Node.js",
    label: "Backend",
    detail: "Handles the sync logic and talks to each marketplace.",
  },
  {
    name: "NeonDB (PostgreSQL)",
    label: "Database",
    detail: "Stores the store's product and inventory data.",
  },
  {
    name: "Amazon, eBay & Shopify",
    label: "Marketplace APIs",
    detail: "The sales channels the platform keeps in step.",
  },
];

export const ProjectTCGSection = () => {
  const [showPopup, setShowPopup] = useState(false);

  const handleGithubClick = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  return (
    <section id="hero">
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-primary/50 z-50">
          <div className="bg-card p-6 rounded-lg shadow-lg max-w-sm w-full relative">
            <button
              className="absolute top-2 right-2"
              onClick={() => setShowPopup(false)}
              aria-label="Close"
            >
              <X className="text-primary" />
            </button>
            <p>
              This repository is private because it runs a live business. I'm
              happy to walk through the architecture and my work on it.
            </p>
          </div>
        </div>
      )}
      <ScrollHint href="#details" side="right" />
      <div className="relative min-h-screen flex flex-col items-center h-full">
        {/* Title, Image and Role */}
        <h1 className="text-primary mt-25 text-4xl md:text-5xl font-bold">
          Project TCG
        </h1>
        <div className="grid grid-cols-1 items-center w-full px-6 mt-10 md:grid-cols-2 md:gap-10">
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center w-full border-primary border-1 p-6">
              <img
                src="/projects/project5-1.png"
                alt="The Project TCG dashboard, listing unfulfilled orders from Amazon and Shopify"
                className="w-full h-auto object-contain"
              />
              <p className="text-muted-foreground text-sm mt-4">
                Dashboard shown with test data.
              </p>
            </div>
            <a
              href="#"
              onClick={handleGithubClick}
              className="mt-6"
              aria-label="GitHub (private repository)"
            >
              <Github size={50} className="text-primary" />
            </a>
          </div>
          <div className="mt-6 md:mt-0">
            <h2 className="font-semibold text-3xl">
              Role:{" "}
              <span className="text-primary">
                Project Manager & Lead Software Engineer
              </span>
            </h2>
            <div className="text-left">
              <p className="text-muted-foreground p-6">
                Project TCG is a full-stack web platform for Devil's Respite
                Games, a small trading card game and merchandise retailer. It
                keeps product inventory in sync across Amazon, eBay and Shopify,
                so the store doesn't sell the same item twice.
              </p>
              <p className="text-muted-foreground px-6 pb-6">
                It began as my senior capstone at the University of Central
                Florida. I stayed on after the capstone ended, and I now lead
                the project as a volunteer, as one of three engineers.
              </p>
            </div>
          </div>
        </div>

        {/* Problem, Architecture and My Work */}
        <div
          id="details"
          className="w-full max-w-5xl px-6 mt-16 space-y-16 scroll-mt-20"
        >
          <div>
            <h3 className="font-semibold text-3xl">
              The <span className="text-primary">Problem</span>
            </h3>
            <p className="text-muted-foreground text-left mt-6">
              A small store often has only one or two copies of a card, listed
              on several marketplaces at once. When it sells on one, the other
              listings are wrong until someone updates them. If someone else
              buys it before then, the store has to cancel an order it can't
              fill.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-3xl">
              How It's <span className="text-primary">Built</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {architecture.map((part) => (
                <div
                  key={part.name}
                  className="bg-card rounded-lg p-6 shadow-xs text-left"
                >
                  <p className="text-sm text-primary font-medium">
                    {part.label}
                  </p>
                  <h4 className="font-semibold text-lg mt-1">{part.name}</h4>
                  <p className="text-muted-foreground text-sm mt-2">
                    {part.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-3xl">
              My <span className="text-primary">Work</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left">
              <div className="bg-card rounded-lg p-6 shadow-xs">
                <h4 className="font-semibold text-lg">During the capstone</h4>
                <p className="text-muted-foreground mt-2">
                  I was project manager and a developer on a 4-person team, and
                  the main contact with our sponsor. I wrote frontend, backend
                  and marketplace integration code.
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 shadow-xs">
                <h4 className="font-semibold text-lg">Now</h4>
                <p className="text-muted-foreground mt-2">
                  I decide what changes on the platform and lead the engineering
                  work to get it done. The project is still in active
                  development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
