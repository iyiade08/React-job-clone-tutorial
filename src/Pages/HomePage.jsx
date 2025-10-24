import React from "react";
import HomeCards from "../Component/HomeCards";
import Hero from "../Component/Hero";
import JobListings from "../Component/JobListings";
import ViewAllJobs from "../Component/ViewAllJobs";

const HomePage = () => {
  return (
    <>
      <Hero />
      <HomeCards />
      <JobListings isHome={true} />
      <ViewAllJobs />
    </>
  );
};

export default HomePage;
