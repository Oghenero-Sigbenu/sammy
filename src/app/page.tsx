import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import CaseStudies from "@/components/CaseStudies";
import Fun from "@/components/Fun";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Experience />
      <CaseStudies />
      <Fun />
      <Contact />
      <Footer />
    </main>
  );
}
