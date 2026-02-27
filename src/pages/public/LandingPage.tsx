import {
  ApostleStephen,
  FindParish,
  Hero,
  LiveAndEvents,
  MainLibrary,
  PICP,
  Supports,
  Surrender,
  WeeklyServices,
  Testimonies,
  LocationMap,
} from "../../components/layout/pages/landing";
import { usePageTitle } from "../../hooks";

const LandingPage = () => {
  // Page Title
  usePageTitle("Welcome To Breakthrough Cathedral");

  return (
    <>
      <Hero />
      <ApostleStephen />
      <LiveAndEvents />
      <Supports />
      <MainLibrary />
      <PICP />
      <Surrender />
      <FindParish />
      <WeeklyServices />
      <Testimonies />
      <LocationMap />
    </>
  );
};

export default LandingPage;
