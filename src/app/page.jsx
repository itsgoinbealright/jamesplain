"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import FeaturedWork from "../components/sections/FeaturedWork";
import Process from "../components/sections/Process";
import Contact from "../components/sections/Contact";
import VisualBreak from "../components/sections/VisualBreak";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <>
      <Hero />
      <VisualBreak />
      <About />
      <FeaturedWork />
      <Process />
      <Contact />
    </>
  );
}
