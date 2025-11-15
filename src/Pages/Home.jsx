import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Skills from "../components/Specification/Skills";
import TimeLine from "../components/Specification/TimeLine";
import Project from "../components/Projects/Project";
import Contacts from "../components/Contact/Contact";
import SocialMedia from "../components/Hero/SocialMedia";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <SocialMedia />
    </>
  );
};

export default Home;
