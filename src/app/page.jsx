import NavBar from "@/Components/NavBar";
import Hero from "@/Sections/Hero";
import Petals from "@/Components/Petals";
import About from "@/Sections/About";
import Projects from "@/Sections/Projects";
import Experience from "@/Sections/Experience";
import Skills from "@/Sections/Skills";
import Contacts from "@/Sections/Contacts";

export default function Home() {
  return (
    <main>
      <Hero />
      <Petals />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contacts />
      <NavBar />
    </main>
  );
}
