import { ExternalLinkIcon, Github, X } from "lucide-react";
import { useState } from "react";
import { FaSteam } from "react-icons/fa";
import { FaItchIo } from "react-icons/fa";
import { ScrollHint } from "./ScrollHint";

const weapons = [
  {
    name: "Divorce Papers",
    detail:
      "Fires papers that drift like real ones caught in the wind. They do very little damage, but instantly finish any enemy at half health or below. It takes half of everything.",
    featured: true,
    video: "/projects/project0-1-D.mp4",
    videoLabel: "Papers drifting down a hallway as the Divorce Papers weapon is fired",
  },
  {
    name: "Unicorn Hobby Horse",
    detail:
      "Charges you horn-first through enemies instead of shooting them. It's also a movement tool, letting players leap to heights they couldn't otherwise reach.",
    featured: true,
    video: "/projects/project0-1-H.mp4",
    videoLabel: "A player using the Unicorn Hobby Horse to leap across a room to a higher floor",
  },
  {
    name: "Volleyball",
    detail:
      "Bounces off enemies and walls, so a well-placed shot does more damage or reaches around a corner.",
  },
  {
    name: "Duck Duck Goose",
    detail:
      "Chains between enemies, hitting each one once per shot. At random it calls \"GOOSE!\", which lands a critical hit and ends the chain.",
  },
  {
    name: "Paper Airplane",
    detail:
      "Dives down onto enemies, which lets players make more use of the environment.",
  },
  {
    name: "Breadcrumbs",
    detail:
      "Summons pigeons that home in on an enemy, then all attack at once for delayed area damage.",
  },
  {
    name: "Brush",
    detail: "Fires a spread of projectiles, like a shotgun.",
  },
  {
    name: "Fart Gun",
    detail:
      "Leaves a cloud on the ground that damages enemies over time.",
  },
];

export const AnythingButAGunSection = () => {
  // Visitors who turn off animations get a paused clip with controls instead
  const [reducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [showPopup, setShowPopup] = useState(false);
  const [popUpMessage, setPopupMessage] = useState(
    "This Organization's Repositories are private, but I can share my code on request"
  );
  const handleClick = (e) => {
    const target = e.target.closest("a");
    if (!target) return;

    if (target.getAttribute("href") === "#") {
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
    <section id="hero">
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
      <ScrollHint href="#details" />
      <div className="relative min-h-screen flex flex-col items-center h-full">
        <h1 className="text-primary mt-25 text-4xl md:text-5xl font-bold">
          Anything but a Gun
        </h1>
        <div className="grid grid-cols-1 items-start mt-10 md:grid-cols-[auto_1fr] md:gap-10">
          <div className="flex">
            <img
              src="/projects/project0-1.png"
              alt="Anything but a Gun Banner and Logo"
              className="w-auto h-auto md:w-135 md:ml-15 md:h-175 md:mt-6"
            />
          </div>
          <div className="mt-6 md:mt-0">
            <h2 className="font-semibold text-3xl">
              Role: <span className="text-primary">Lead Software Engineer & Co-Project Manager</span>
            </h2>
            <p className="text-muted-foreground text-left mt-3 p-6">
              Anything but a Gun is a fast-paced roguelite first-person shooter, released on Steam with 2,000+ players. Our team won Best Visual Design at UCF's Digital Media End-of-Year Showcase. You fight back against an AI takeover of your office building using whatever is lying around, from volleyballs to rubber ducks, and pick up strange upgrades along the way. There's only one rule: you can use anything but a gun.
            </p>
            <p className="text-muted-foreground text-left mt-3 p-6">
              I built the core movement and weapon systems in Unity and C#, along with weapon upgrades, player leveling and about half of the game's weapons. I also drove key design decisions. I led the four-person engineering team and co-managed the full team of 14.
            </p>
            <h3 className="font-semibold text-3xl mt-6">
              View My <span className="text-primary">Work</span>
            </h3>
            <div className="mt-6">
              <div className="inline-block relative">
                <iframe className="relative flex w-90 h-120 md:w-150 md:h-85" src="https://www.youtube.com/embed/0PVmMslREDc?si=2CAWFmj5yDVMpTDr" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                <div className="justify-center flex gap-4 p-2">
                  <a href="https://github.com/RangerHalt2/Anything-But-A-Gun" target="_blank">
                    <Github size={50} className="text-primary" />
                  </a>
                  <div onClick={handleClick}>
                    <a href="https://store.steampowered.com/app/4413900/Anything_But_A_Gun/" target="_blank">
                      <FaSteam size={50} className="text-primary" />
                    </a>
                  </div>
                  <a href="https://himey.itch.io/anything-but-a-gun" target="_blank">
                    <FaItchIo size={50} className="text-primary" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          id="details"
          className="w-full max-w-5xl px-6 mt-16 space-y-16 scroll-mt-20"
        >
          {/* Upgrade System */}
          <div>
            <h3 className="font-semibold text-3xl">
              Adding Upgrades to{" "}
              <span className="text-primary">Finished Weapons</span>
            </h3>
            <div className="flex flex-col items-center w-full max-w-3xl mx-auto border-primary border-1 p-6 mt-6">
              <img
                src="/projects/project0-2.png"
                alt="In-game view of the Divorce Papers weapon at level 1, with a panel describing its Friday Funday upgrade, which doubles the projectiles shot for one use of ammo"
                className="w-full h-auto object-contain"
              />
              <p className="text-muted-foreground text-sm mt-4">
                Divorce Papers with the "Friday Funday" upgrade. The game calls
                upgrades promotions.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 text-left">
              <div className="bg-card rounded-lg p-6 shadow-xs">
                <h4 className="font-semibold text-lg">The feature</h4>
                <p className="text-muted-foreground mt-2">
                  Upgrades change how a weapon works. One removes the need to
                  reload. Another makes the volleyball heavier, so it hits
                  harder but flies in a different arc. An upgrade lasts for the
                  rest of the run, but only on that copy of the weapon.
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 shadow-xs">
                <h4 className="font-semibold text-lg">The challenge</h4>
                <p className="text-muted-foreground mt-2">
                  Upgrades came late in development, and the weapons hadn't been
                  built with them in mind. I also wanted each weapon to have its
                  own pool of possible upgrades, with no fixed number.
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 shadow-xs">
                <h4 className="font-semibold text-lg">What I built</h4>
                <p className="text-muted-foreground mt-2">
                  I developed a system that adds upgrades to weapons
                  dynamically, so any weapon's pool can be as large or small as
                  it needs to be.
                </p>
              </div>
            </div>
          </div>

          {/* Weapons */}
          <div>
            <h3 className="font-semibold text-3xl">
              Weapons <span className="text-primary">I Built</span>
            </h3>
            <p className="text-muted-foreground mt-3">
              Another engineer and I split the game's weapons roughly in half.
              These are mine, starting with my two favorites.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 mt-6 text-left">
              {weapons.map((weapon) => (
                <div
                  key={weapon.name}
                  className={`bg-card rounded-lg p-6 shadow-xs ${
                    weapon.featured ? "lg:col-span-3" : "lg:col-span-2"
                  }`}
                >
                  {weapon.video && (
                    <video
                      src={weapon.video}
                      aria-label={weapon.videoLabel}
                      className="w-full aspect-video rounded-md mb-4"
                      autoPlay={!reducedMotion}
                      controls={reducedMotion}
                      loop
                      muted
                      playsInline
                      preload="metadata"
                    />
                  )}
                  <h4 className="font-semibold text-lg">{weapon.name}</h4>
                  <p className="text-muted-foreground mt-2">{weapon.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Progression and Teamwork */}
          <div>
            <h3 className="font-semibold text-3xl">
              Progression & <span className="text-primary">Teamwork</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left">
              <div className="bg-card rounded-lg p-6 shadow-xs">
                <h4 className="font-semibold text-lg">Leveling & Progression</h4>
                <p className="text-muted-foreground mt-2">
                  I built the player leveling system. Defeating enemies earns
                  XP, and the player's level sets how powerful the weapons they
                  find can be. Each run starts fresh with a choice of three
                  weapons: one the player has used before and two that are new to
                  them.
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 shadow-xs">
                <h4 className="font-semibold text-lg">
                  Connecting Engineering, Art & Design
                </h4>
                <p className="text-muted-foreground mt-2">
                  I was the link between the engineers and the art and design
                  teams. I built tools designers could tune themselves, turned
                  design ideas into engineering tasks in ClickUp and set
                  standards for assets and naming. I also led the technical
                  design document.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
