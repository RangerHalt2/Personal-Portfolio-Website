import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-6xl mx-auto text-center z-10 py-24 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
        <div className="space-y-6 lg:text-left">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hi, I'm </span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              Logan
            </span>
            <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
              Baysinger
            </span>
          </h1>

          {/* General Description Paragraph Here */}
          <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            I'm a <span className="font-semibold text-primary in-[.dark]:text-[#a197f0]">software engineer</span> and <span className="font-semibold text-primary in-[.dark]:text-[#a197f0]">game developer</span> who builds and ships real products, from a Unity game on Steam with 2,000+ players to a full-stack platform syncing inventory across Amazon, eBay and Shopify.
          </p>

          <div className="pt-4 text-center opacity-0 animate-fade-in-delay-4">
            <a href="#projects" className="cosmic-button text-white">
              View My Works
            </a>
          </div>
        </div>

        <img
          src="/assets/hero-photo.webp"
          alt="Headshot of Logan Baysinger"
          className="w-full max-w-60 lg:max-w-md mx-auto [clip-path:circle(49.2%)] opacity-0 animate-fade-in-delay-4"
        />
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2"> Scroll </span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};
