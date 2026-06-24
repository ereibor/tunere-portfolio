import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
export function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#111111] text-[#111111] dark:text-[#fafafa] transition-colors duration-300">
      <Navbar />
      <main className="max-w-3xl mx-auto px-6">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Footer />
      </main>
    </div>
  );
}
