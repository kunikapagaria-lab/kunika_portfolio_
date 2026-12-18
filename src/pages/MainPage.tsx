import Nav from "../components/Nav";
import BackToTop from "../components/BackToTop";
import SceneSlate from "../components/SceneSlate";
import Reveal from "../components/Reveal";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import LoadingScreen from "../components/LoadingScreen";
import { usePortfolioData } from "../context/PortfolioDataContext";
import Home from "./Home";
import About from "./About";
import Work from "./Work";
import Skills from "./Skills";
import Bonus from "./Bonus";

export default function MainPage() {
  const { loading } = usePortfolioData();
  if (loading) return <LoadingScreen />;

  return (
    <>
      <Nav />
      <BackToTop />
      <SceneSlate />
      <section id="home" className="min-h-screen flex flex-col justify-center pt-20">
        <Home />
      </section>
      <section id="work" className="min-h-screen flex flex-col justify-center">
        <Reveal>
          <Work />
        </Reveal>
      </section>
      <Reveal>
        <Testimonials />
      </Reveal>
      <section id="about">
        <Reveal>
          <About />
        </Reveal>
      </section>
      <section id="skills">
        <Reveal>
          <Skills />
        </Reveal>
      </section>
      <section id="bonus">
        <Reveal>
          <Bonus />
        </Reveal>
      </section>
      <Footer />
    </>
  );
}
