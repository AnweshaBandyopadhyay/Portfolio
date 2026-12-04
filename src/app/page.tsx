import { ViewTransition, type ViewTransitionClassPerType } from "react";
import NavBar from "@/Components/NavBar";
import Hero from "@/Sections/Hero";
import Petals from "@/Components/Petals";
import About from "@/Sections/About";
import Projects from "@/Sections/Projects";
import Experience from "@/Sections/Experience";
import Skills from "@/Sections/Skills";
import Contacts from "@/Sections/Contacts";

// Slides out to the left when a project opens, back in from the left on return.
const slide: ViewTransitionClassPerType = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

export default function Home() {
  return (
    <ViewTransition enter={slide} exit={slide} default="none">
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
    </ViewTransition>
  );
}
