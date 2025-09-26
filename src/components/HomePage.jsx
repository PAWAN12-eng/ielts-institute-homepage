import React, { useState, useEffect } from "react";
import Header from "./Header";
import Hero from "./Hero";
import Contact from "./Contact";
import Footer from "./Footer";
import Testimonials from "./Testimonials";
import Features from "./features";
// import "./App.css";

function HomePage() {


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
