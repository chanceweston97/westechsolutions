import Values from "./components/values";
import Journey from "./components/journey";
import ReadySection from "./components/ready-section";
import AboutHero from "./components/aboutHero";

function About() {
  return (
    <div>
      <AboutHero />
      <Values />
      <Journey />
      <ReadySection />
    </div>
  );
}

export default About;
