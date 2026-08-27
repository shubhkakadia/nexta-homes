"use client";

import { About } from "./components/About";
import { BuildForm } from "./components/BuildForm";
import { Featured } from "./components/Featured";
import { Hero } from "./components/Hero";
import { Homes } from "./components/Homes";
import { Process } from "./components/Process";
import { Splash } from "./components/Splash";
import { Testimonials } from "./components/Testimonials";
import { Why } from "./components/Why";
import { useHeroScrub } from "./hooks/useHeroScrub";

export default function Home() {
  // Defaults match the design canvas's own prop values.
  const refs = useHeroScrub({
    heroScrollVh: 420,
    scrubSmoothing: 0.12,
    stageCaptions: true,
    showProgressRail: true,
  });

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Canvas defaults: enabled, speed 1. */}
      <Splash />
      <Hero
        heroRef={refs.heroRef}
        videoRef={refs.videoRef}
        stagesRef={refs.stagesRef}
        railRef={refs.railRef}
        railFillRef={refs.railFillRef}
        railLabelRef={refs.railLabelRef}
        hintRef={refs.hintRef}
      />
      <About />
      <Homes />
      <Process />
      <Why />
      <Featured parallaxRef={refs.parallaxRef} />
      <Testimonials />
      <BuildForm />
    </div>
  );
}
