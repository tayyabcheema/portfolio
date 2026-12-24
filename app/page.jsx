// Components
import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Cta from "@/components/Cta";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Work />
      <Certifications />
      <Cta />
    </main>
  );
}
