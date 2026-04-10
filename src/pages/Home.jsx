import Hero from "../components/Hero";
import About from "../components/About";
import CV from "../components/CV";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
function Home() {
  return (
    <div className="container">
      <div className="bento-grid">
        <Hero />
        <About />
        <CV />
        <Skills />
        <Projects />
      </div>
    </div>
  );
}
export default Home;
