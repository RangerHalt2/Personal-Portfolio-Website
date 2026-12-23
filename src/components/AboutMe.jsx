import { Briefcase, Code, Gamepad2, Notebook, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-left">
              Software Engineer & Game Developer
            </h3>
            <p className="text-muted-foreground text-left">
              I recently graduated from UCF with a <span className="font-semibold text-primary in-[.dark]:text-[#a197f0]">B.S. in Computer Science</span> and a <span className="font-semibold text-primary in-[.dark]:text-[#a197f0]">B.A. in Digital Media</span>, and I build at the point where software and games meet.<br></br><br></br>

              I've led teams through real releases: a Unity game on Steam that's reached 2,000+ players, and a full-stack platform that keeps a business's inventory in sync across Amazon, eBay and Shopify. I'm at my best when a project needs someone to take ownership, set direction and keep the team moving while still writing a lot of the code.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-start">
              <a href="#contact" className="cosmic-button">
                <span className="text-white">Get In Touch With Me</span>
              </a>
              <a
                href="/files/Baysinger_Logan_Resume.pdf"
                download={"Baysinger_Logan_Resume.pdf"}
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Software Engineering</h4>
                  <p className="text-muted-foreground">
                    Full-stack web development with React, Node.js and PostgreSQL, including API integrations with Amazon, eBay and Shopify.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Gamepad2 className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Game Development</h4>
                  <p className="text-muted-foreground">
                    Gameplay systems in Unity and C#, shipped on Steam and itch.io, from movement and weapons to puzzle logic.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Notebook className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Education</h4>
                  <p className="text-muted-foreground">
                    UCF graduate, December 2026: <br></br>
                    B.S. Computer Science <br></br>
                    B.A. Digital Media, Game Track
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
