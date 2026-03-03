import { useEffect, useState, useCallback } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";

import Loader from "./components/Loader/Loader";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import RobotTrail from "./components/RobotTrail/RobotTrail";
import BackToTop from "./components/BackToTop/BackToTop";
import DataRain from "./components/DataRain/DataRain";
import EasterEgg from "./components/EasterEgg/EasterEgg";

function App() {
  const [loaded, setLoaded] = useState(false);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        offset: 100,
      });
    }
  }, [loaded]);

  if (!loaded) {
    return <Loader onComplete={handleLoaded} />;
  }

  return (
    <>
      <DataRain />
      <ScrollProgress />
      <RobotTrail />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <EasterEgg />
    </>
  );
}

export default App;
