import { Routes, Route } from "react-router-dom";
import Home from "./home";
import Service from "./services";
import Pricing from "./pricing";
import About from "./about";
import Contact from "./contact";
import Nav from "./components/nav";
import Footer from "./components/footer";
import Book from "./book";
function LandingPage() {
  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Service />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-consultation" element={<Book />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default LandingPage;
