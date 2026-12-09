import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { ThemeToggle } from "../components/ThemeToggle";
import { OutOfOfficeSection } from "../components/OutOfOfficeSection";

export const OutOfOffice = () => {
    return (
        <div className="min-h-screen bg-background text-foreground overflox-x-hidden">
            <ThemeToggle />
            <Header page={"OutOfOffice VR Project"} />
            {/*OutOfOffice Title and Main Stay Header With Image */}
            <OutOfOfficeSection />
            <Footer />
            {/*Detailed Description of Myself and What I did in OutOfOffice*/}
        </div>
    );
};
