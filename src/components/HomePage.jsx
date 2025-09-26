import React, { useState, useEffect } from "react";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";
import Testimonials from "./Testimonials";
import Features from "./features";
// import "./App.css";

function HomePage() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <>
  <div className="bg-white text-gray-900 transition-colors duration-500">
    <Header />
    <Hero />
    <Features />
    <Testimonials />
    <Contact />
    <Footer />
  </div>
</>

  );
}

export default HomePage;
