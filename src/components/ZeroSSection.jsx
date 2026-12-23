import { ExternalLinkIcon, Github, X } from "lucide-react";
import { useState } from "react";
import { ScrollHint } from "./ScrollHint";

const work = [
  {
    title: "UI & Visual Feedback",
    detail:
      "Quests used to finish silently or with a line in chat. I built UIs that show an on-screen confirmation when a player completes a quest, along with screens that let them confirm before taking one on. I also built UIs that give players more detailed information than they had before.",
    featured: true,
  },
  {
    title: "Gameplay Systems",
    detail:
      "I built backend systems, mostly in JavaScript, with Java where it was needed. One example is mastery, which lets players improve a transformation they've unlocked. It used to build up just from spending time transformed, which players exploited by idling. I wrote a custom script that gave a chance to earn it from defeating NPCs instead. Other developers later expanded on that system.",
  },
  {
    title: "Story, Content & Fights",
    detail:
      "I wrote multiple storylines for the server, where players read the characters' story and then go into the fights. One takes them through a classic experience on the server and rewards them with a new upgrade at the end. I gave each fight its own mechanic, such as protecting another NPC, that players wouldn't find in the server's standard fights.",
  },
  {
    title: "Anti-Cheat & Exploit Prevention",
    detail:
      "Some players found ways to combine buffs and transformations that were meant to be one or the other, which made them far too strong. For buffs, I wrote code that removes one when the other is applied. For transformations, I wrote a script that detects the combination, drops the player to a set form and flags their account for admin review.",
  },
  {
    title: "Administration & Project Management",
    detail:
      "I led the teams behind my storylines and fights, assigning skins, level design and some of the coded elements to other volunteers. Many of the developers who joined after me learned from my code and used it as a starting point for their own. I also handled system administration and helped manage the moderators and other junior staff.",
  },
];

const skinStory = [
  {
    title: "The problem",
    text: "Every character on the server that isn't a player (an NPC) loads its appearance, or skin, from an image link. When a link dies, the character turns into a scrambled mess. We hosted the images on Imgur, but Imgur is an image-sharing site, not a content distribution network (CDN), and we were using it like one. When it noticed the unusual traffic, it killed the links. At first that was one or two every few months, and we'd reupload them. Then Imgur changed how it worked, and every skin on the server broke at once.",
  },
  {
    title: "What didn't last",
    text: "I wrote scripts that let admins quickly find and reach the broken NPCs, which Minecraft makes difficult. Other admins found new places to host the images, but over about two months each of those cut off access too. Some links lasted only a week, and several admins had stopped looking for a fix.",
  },
  {
    title: "What I did",
    text: "I kept researching on my own. We needed a real CDN, but Google Cloud was too expensive for a server that only earned enough to keep running. Then I found Cloudflare R2, which could serve the images from any domain we owned, and a domain costs about $10 a year. I set it up on a domain I already had and tested it with one NPC in the busiest spot on the server to measure the traffic. The usage cost was close to nothing.",
  },
  {
    title: "The result",
    text: "I brought the test results and detailed setup instructions to the server's owner, who approved the move. Three years later, the server still uses it.",
  },
];

export const ZeroSSection = () => {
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
              The Organization Repository is Private, However I am at Liberty to
              Share My Work on a Request
            </p>
          </div>
        </div>
      )}
      <ScrollHint href="#details" side="right" />
      <div className="relative min-h-screen flex flex-col items-center h-full">
        {/* Title, Image and Role */}
        <h1 className="text-primary mt-25 px-6 text-4xl md:text-5xl font-bold">
          Dragon Block C - Zero S
        </h1>
        <div className="grid grid-cols-1 items-center w-full px-6 mt-10 md:grid-cols-2 md:gap-10">
          <div className="flex flex-col items-center">
            <div className="flex flex-col items-center w-full border-primary border-1 p-6">
              <img
                src="/projects/project2-1.png"
                alt="The Zero S spawn city, with a garden plaza surrounded by roads and tall buildings"
                className="w-full h-auto object-contain"
              />
              <p className="text-muted-foreground text-sm mt-4">
                The spawn of the server where players mingle and play
              </p>
            </div>
            <div className="flex justify-center gap-10 mt-6">
              <a
                href="#"
                onClick={handleGithubClick}
                aria-label="GitHub (private repository)"
              >
                <Github size={50} className="text-primary" />
              </a>
              <a
                href="https://www.technicpack.net/modpack/dragon-block-zero-s"
                target="_blank"
                aria-label="Zero S modpack on Technic"
              >
                <ExternalLinkIcon size={50} className="text-primary" />
              </a>
            </div>
          </div>
          <div className="mt-6 md:mt-0">
            <h2 className="font-semibold text-3xl">
              Role:{" "}
              <span className="text-primary">
                Administrator & Developer (Volunteer)
              </span>
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              June 2021 – December 2026
            </p>
            <div className="text-left">
              <p className="text-muted-foreground p-6">
                Zero S is a live Minecraft server built on version 1.7.10 and
                the Dragon Block C mod. Its modpack has 62K installs and
                458K runs on Technic alone. At its peak during my time there, the
                server had 2,000 unique players a month.
              </p>
              <p className="text-muted-foreground px-6 pb-6">
                I first joined the staff as a moderator helping players, then
                became an administrator and developer. Everyone on staff was a
                volunteer, and the server earned only enough to keep running, so
                every fix had to work on almost no budget.
              </p>
            </div>
          </div>
        </div>

        <div
          id="details"
          className="w-full max-w-5xl px-6 mt-16 space-y-16 scroll-mt-20"
        >
          {/* My Work */}
          <div>
            <h3 className="font-semibold text-3xl">
              My <span className="text-primary">Work</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left">
              {work.map((item) => (
                <div
                  key={item.title}
                  className={`bg-card rounded-lg p-6 shadow-xs ${
                    item.featured ? "md:col-span-2" : ""
                  }`}
                >
                  <h4 className="font-semibold text-lg">{item.title}</h4>
                  <p className="text-muted-foreground mt-2">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* NPC Skin Story */}
          <div>
            <h3 className="font-semibold text-3xl">
              How I Fixed a Server-Wide Problem{" "}
              <span className="text-primary">for $10 a Year</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 mt-6 items-center">
              <div className="grid grid-cols-2 md:grid-cols-1 gap-4 border-primary border-1 p-4 w-full md:max-w-xs mx-auto">
                <figure>
                  <img
                    src="/projects/project2-2-0.png"
                    alt="An NPC in green and yellow armor with its skin displaying correctly"
                    className="w-full aspect-3/4 md:aspect-square object-cover object-top"
                  />
                  <figcaption className="text-muted-foreground text-sm mt-2">
                    Working skin
                  </figcaption>
                </figure>
                <figure>
                  <img
                    src="/projects/project2-2-1.png"
                    alt="An NPC with a dead skin link, its textures scrambled across the wrong body parts"
                    className="w-full aspect-3/4 md:aspect-square object-cover object-top"
                  />
                  <figcaption className="text-muted-foreground text-sm mt-2">
                    Dead link
                  </figcaption>
                </figure>
              </div>
              <div className="text-left space-y-6">
                {skinStory.map((part) => (
                  <div key={part.title}>
                    <h4 className="font-semibold text-lg text-primary">
                      {part.title}
                    </h4>
                    <p className="text-muted-foreground mt-1">{part.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Video */}
          <div>
            <h3 className="font-semibold text-3xl">
              See It in <span className="text-primary">Action</span>
            </h3>
            <iframe
              className="w-full max-w-3xl aspect-video mx-auto mt-6"
              src="https://www.youtube.com/embed/dK6dSgAVPnQ?si=m_vtsshfrSm3tti1"
              title="Dragon Block C - Zero S video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};
