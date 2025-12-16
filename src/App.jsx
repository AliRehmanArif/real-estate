import React from "react";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import { Testimonials } from "./components/Testimonials";
import ContactUs from "./components/Contact";

export default function App() {
  return (
    <div className="w-full overflow-hidden">
      <Header />
      <About />
      <Projects />
      <Testimonials />
      <ContactUs />
      <Footer />
    </div>
  );
}
