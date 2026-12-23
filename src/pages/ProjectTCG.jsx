import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { ThemeToggle } from "../components/ThemeToggle";
import { ProjectTCGSection } from "../components/ProjectTCGSection";

export const ProjectTCG = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ThemeToggle />
      <Header page={"ProjectTCG Inventory Platform"} />
      {/*Project TCG Title, Image, Role and Detailed Description*/}
      <ProjectTCGSection />
      <Footer />
    </div>
  );
};
