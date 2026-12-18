import Hero from "@/components/Hero";
import { Projects } from "@/components/Projects";
import Contact from "@/components/Contact";
import About from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import Navbar from "@/components/Navbar";
// import { SearchFilter } from "@/components/SearchFilter";
// import SkillsCircle from "@/components/skills/SkillsCircle";

export const metadata = {
  title: "Suyog Surpan | Frontend Engineer",
  description: "Frontend Engineer portfolio built with React and Next.js",
  openGraph: {
    title: "Suyog Surpan | Frontend Engineer",
    description:
      "Frontend Engineer specializing in React and Next.js.",
    url: "https://your-domain.vercel.app",
    siteName: "Suyog Portfolio",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Suyog Surpan Portfolio",
      },
    ],
    type: "website",
  }
};

export default function Page() {
  return (
    <>
      <Navbar />

      <main className="pt-15 space-y-32">
        {/* <section id="search-filter">
          <SearchFilter />
        </section> */}

        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="skills">
          <Skills />
          {/* <SkillsCircle /> */}
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>
    </>
  );
}

