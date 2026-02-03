import Hero from "./components/hero";
import Services from "./components/services";
import Work from "./components/work";
import ChooseUs from "./components/chooseUs";
import Testimonials from "./components/testimonials";
import Projects from "./components/projects";
import Ready from "./components/ready";
import AboutUs from "./components/aboutUs";

function home() {
  return (
    <div>
      <Hero />
      <Services />
      <Work />
      <ChooseUs />
      <Testimonials />
      <Projects />
      <Ready />
      <AboutUs />
    </div>
  );
}

export default home;
