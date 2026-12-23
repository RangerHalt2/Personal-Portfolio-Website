import { Github } from "lucide-react";
import { FaItchIo } from "react-icons/fa";


export const OutOfOfficeSection = () => {
    return (
        <section id="hero">
            <div className="relative min-h-screen flex flex-col items-center h-full">
                <h1 className="text-primary mt-25 text-4xl md:text-5xl font-bold">
                    Out Of Office
                </h1>
                <div className="grid grid-cols-1 items-center w-full px-6 mt-10 md:grid-cols-2 md:gap-10">
                    <div className="flex flex-col items-center mt-6">
                        <div className="flex justify-center w-full border-primary border-1 p-6">
                            <img
                                src="/projects/project4.png"
                                alt="A screenshot from Out of Office, a VR puzzle game"
                                className="w-full h-auto object-contain"
                            />
                        </div>
                        <div className="flex justify-center gap-10 mt-6">
                            <a
                                href="https://github.com/RangerHalt2/OutOfOffice/"
                                target="_blank"
                            >
                                <Github size={50} className="text-primary" />
                            </a>
                            <a href="https://rangerhalt.itch.io/out-of-office" target="_blank">
                                <FaItchIo size={50} className="text-primary" />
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
                    <iframe width="560" height="315" src="https://www.youtube.com/embed/Q5XIx5znU8U?si=SF-cQnDbMicJtqoe" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                </div>
            </div>
        </section>
    );
}