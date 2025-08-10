import React from "react";

import Hero from "../components/Hero";
import Event from "./Event";
import Join from "../components/joins";
import StatsSection from "../components/StateSection";


const Home = () => {
  return (
    <div className=" min-h-screen">
      <Hero  />
      {/* <Event /> */}
      <StatsSection/>
      <Join />
    </div>
  );
};

export default Home;
