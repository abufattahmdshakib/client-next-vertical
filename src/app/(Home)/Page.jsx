import React from "react";
import Hero from "./components/Hero/Hero";
import HomeHero from "./components/Hero/HomeHero";
import AboutUs from "./components/AboutUs/AboutUs";
import OurServices from "./components/OurServices/OurServices";
import OurVision from "./components/OurVision/OurVision";
import ReadytoMake from "./components/ReadytoMake/ReadytoMake";
import ArchitectureJournal from "./components/ArchitectureJournal/ArchitectureJournal";
import TheMinds from "./components/TheMinds/TheMinds";
import ClientsSay from "./components/ClientsSay/ClientsSay";
import ArchitecturalProcess from "./components/ArchitecturalProcess/ArchitecturalProcess";
import FeaturedProjects from "./components/FeaturedProjects/FeaturedProjects";
import MobileHero from "./components/Hero/MobileHero";
import Card from "./components/TestCard/Card";

function Home() {
  return (
    <div className="">
      <div className="lg:hidden">
        <MobileHero />
      </div>
      <div className="hidden lg:block">
        <HomeHero />
      </div>
      <AboutUs />
      {/* <Card /> */}
      <OurServices />
      <OurVision />
      <FeaturedProjects />
      <ArchitecturalProcess />
      <ClientsSay />
      <TheMinds />
      <ArchitectureJournal />
      <ReadytoMake />
      {/* <Hero /> */}
    </div>
  );
}

export default Home;
