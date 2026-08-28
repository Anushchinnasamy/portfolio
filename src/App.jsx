import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import SystemLog from "./components/SystemLog";
import CaseStudies from "./components/CaseStudies";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Tools from "./components/Tools";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="mx-auto max-w-[1200px] px-4 py-4">
        <Nav />

        <main className="mt-8 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-5">
          <div className="flex min-w-0 flex-col gap-10">
            <Hero />
            <Projects />
            <SystemLog />
          </div>

          <div className="flex min-w-0 flex-col gap-10">
            <CaseStudies />
            <Skills />
            <Services />
            <Tools />
            <Contact />
          </div>
        </main>

        <div className="mt-10">
          <Footer />
        </div>
      </div>
    </div>
  );
}
