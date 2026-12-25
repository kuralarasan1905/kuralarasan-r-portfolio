import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WorkSection from "@/components/WorkSection";
import ProcessSection from "@/components/ProcessSection";
import BackgroundSection from "@/components/BackgroundSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="overflow-x-clip">
        <Hero />
        <WorkSection />
        <ProcessSection />
        <BackgroundSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
