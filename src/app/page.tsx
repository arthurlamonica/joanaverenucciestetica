import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Procedures } from "@/components/Procedures";
import { ResultsGallery } from "@/components/ResultsGallery";
import { Benefits } from "@/components/Benefits";
import { PatientJourney } from "@/components/PatientJourney";
import { Reviews } from "@/components/Reviews";
import { Instagram } from "@/components/Instagram";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { MobileCTA } from "@/components/MobileCTA";
import { Marquee } from "@/components/ui/Effects";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Procedures />
        <ResultsGallery />
        <Benefits />
        <PatientJourney />
        <Reviews />
        <Instagram />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
