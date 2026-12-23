import { Github } from "lucide-react";
import { FaItchIo } from "react-icons/fa";

export const ThermoFluxSection = () => {
  return (
    <section id="hero">
      <div className="relative min-h-screen flex flex-col items-center h-full">
        <h1 className="text-primary mt-35 text-4xl md:text-5xl font-bold">
          ThermoFlux
        </h1>
        <div className="grid grid-cols-1 items-center md:grid-cols-2">
          <div className="flex justify-center">
            <img
              src="/projects/project1.jpg"
              alt="ThermoFlux Banner and Logo"
              className="w-75 h-100 md:w-144.75 md:h-193 mt-6 items-center"
            />
          </div>
          <div className="mt-6 md:mt-0">
            <h2 className="font-semibold text-3xl">
              Role: <span className="text-primary">Lead Software Engineer</span>
            </h2>
            <p className="text-muted-foreground text-left mt-3 p-6">
              ThermoFlux is a short Unity puzzle game built around fire and ice abilities. I was lead engineer on a 5-person team at Forward Slash Studios, the name we made our school games under.
            </p>
            <p className="text-muted-foreground text-left mt-3 p-6">
              I built the core gameplay systems and the puzzle logic behind them in C#, along with physics and UI, and I designed several of the puzzles. I also got the team working in GitHub and helped teammates write their own scripts.
            </p>
            <h3 className="font-semibold text-3xl mt-6">
              View My <span className="text-primary">Work</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-5 md:items-left">
              <div className="grid grid-cols-2 place-items-center w-auto h-auto md:items-left md:w-35 md:h-35 mt-6">
                <a
                  href="https://github.com/RangerHalt2/ThermoFlux"
                  target="_blank"
                >
                  <Github size={50} className="text-primary" />
                </a>
                <a href="https://rangerhalt.itch.io/thermoflux" target="_blank">
                  <FaItchIo size={50} className="text-primary" />
                </a>
              </div>
              <div className="mt-6 items-left col-span-4 p-6 md:p-0">
                <div className="pb-[56.25%] h-120 md:h-0 overflow-hidden ">
                  <iframe
                    className="relative flex w-90 h-120 md:w-150 md:h-110"
                    src="https://www.youtube.com/embed/sFRtVhFXYMQ?si=VJsA8Sk3nJrmIUh0"
                    title="ThermoFlux Gameplay Trailer"
                    allow="accelerometer; autoplay; clipboard-write; encrytped-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
