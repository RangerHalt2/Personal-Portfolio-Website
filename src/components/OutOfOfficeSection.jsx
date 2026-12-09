import { ExternalLinkIcon, Github, X } from "lucide-react";
import { useState } from "react";
import { FaSteam } from "react-icons/fa";
import { FaItchIo } from "react-icons/fa";


export const OutOfOfficeSection = () => {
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
            <div className="relative min-h-screen flex flex-col items-center h-full">
                <h1 className="text-primary mt-25 text-4xl md:text-5xl font-bold">
                    Out Of Office
                </h1>
                <div className="grid grid-cols-1 items-center w-full px-6 mt-10 md:grid-cols-2 md:gap-10">
                    <div className="flex flex-col items-center mt-6">
                        <div className="flex justify-center w-full border-primary border-1 p-6">
                            <img
                                src="/projects/project4.png"
                                alt="An image of this website's landing page"
                                className="w-full h-auto object-contain"
                            />
                        </div>
                        <div className="flex justify-center gap-10 mt-6">
                            <a
                                href="https://github.com/RangerHalt2/ThermoFlux"
                                target="_blank"
                            >
                                <Github size={50} className="text-primary" />
                            </a>
                            <a href="https://rangerhalt.itch.io/thermoflux" target="_blank">
                                <ExternalLinkIcon size={50} className="text-primary" />
                            </a>
                        </div>
                    </div>
                    <div className="mt-6 md:mt-0">
                        <h1 className="font-semibold text-3xl">
                            Role: <span className="text-primary">XR Developer and Game Designer</span>
                        </h1>
                        <div className="text-left">
                            <p className="text-muted-foreground p-6">
                                Out Of Office is a VR game developed in Unity during a class at the University of Central Florida. I took on this project solo despite it typically being a 2-3 team project. So I was responsible for everything in the game. From level design to XR integration to game design decisions and coding everything in the game. I learned a lot about XR development and Unity's XR toolkit during this project. Especially about all the nuances of XR development and the challenges that come with it.
                            </p>
                            <p className="text-muted-foreground p-6">
                                The thing I like the most about this project is the scale and representation. I really wanted to play with scale and make things feel so large to the player. Especially since with VR the idea is to drop the player into a room I didn't want to put the player in a room they can go to already. I wanted the massive walls and huge open space to feel completely insurmountable to the player. I think generally I accomplished most of my goals with the game and creative puzzling. If I could change anything I would add more tutorialization to the game since it's a bit hard to figure out where to go all the time. Overall, this is my first project in VR and what a learning experience it was.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-center w-full px-6 mt-16 mb-16">
                    <h3 className="font-semibold text-3xl">
                        View My <span className="text-primary">Work</span>
                    </h3>
                    <iframe
                        className="w-full max-w-4xl aspect-video mt-6"
                        src="https://www.youtube.com/embed/H1JZkxPpQTI?si=GxgC-diEyMTgoORi"
                        title="Out Of Office - Playtest & Tutorial"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </section>
    );
}