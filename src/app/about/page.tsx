import Page from "@/component/Page";
import React from "react";
import AboutHero from "./AboutHero";
import Whoweare from "./Whoweare";
import LabDifference from "./LabDifference";
import OurMission from "./OurMission";
import Footer from "@/component/Footer";
import MeetTheTeam from "./MeetTheTeam";
import OurWorkFlow from "./OurWorkFlow";

const page = () => {
  return (
    <Page className="overflow-hidden" >
      {" "}
      <div className="bg-tint" />
      <AboutHero />
      <Whoweare />
      <LabDifference />
      <OurMission />
      <MeetTheTeam />
      <OurWorkFlow/>
      <Footer/>
    </Page>
  );
};

export default page;
