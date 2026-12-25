import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Capabilities from "@/components/sections/Capabilities";
import Background from "@/components/sections/Background";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Capabilities />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}