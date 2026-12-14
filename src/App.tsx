import React, { useEffect } from "react";
import Layout from "./components/Layout";
import Hero from "./sections/Hero";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import { initSmoothScrolling } from "./utils/smoothScroll";
import "./styles/theme.css";

function App() {
  useEffect(() => {
    // Initialize smooth scrolling after component mounts
    initSmoothScrolling();
  }, []);

  return (
    <Layout>
      <Hero />
      <Certifications />
      <Contact />
    </Layout>
  );
}

export default App;
