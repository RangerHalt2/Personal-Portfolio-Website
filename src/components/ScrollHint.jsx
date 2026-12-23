import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Bouncing "Scroll" arrow pinned to the bottom of the window. Fades out once
// the visitor starts scrolling. Clicking it jumps to the given section. Use
// side="right" on pages where the center would cover content.
export const ScrollHint = ({ href, side = "center" }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY < 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-6 inset-x-0 z-30 hidden md:flex pointer-events-none transition-opacity duration-300",
        side === "right" ? "justify-end pr-8" : "justify-center pr-24",
        isVisible ? "opacity-100" : "opacity-0 invisible"
      )}
    >
      <a
        href={href}
        className="pointer-events-auto flex flex-col items-center px-2 py-2 rounded-2xl bg-background/80 animate-bounce"
      >
        <span className="text-sm text-muted-foreground mb-1">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </a>
    </div>
  );
};
