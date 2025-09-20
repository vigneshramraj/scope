import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AppsGrid from "@/components/AppsGrid";
import ContactForm from "@/components/ContactForm";

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main>
                <Hero />
                <AppsGrid />
                <ContactForm />
            </main>
        </div>
    );
};

export default LandingPage;