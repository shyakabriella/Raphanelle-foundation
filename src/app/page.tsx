import Hero from "@/components/home/Hero";
import WhoWeAre from "@/components/home/WhoWeAre";
import OurAreasOfFocus from "@/components/home/OurAreasOfFocus";
import { CallToAction, FlagshipProject, FounderStory, GetInvolved, ImpactProgress, LeadershipTeam, MissionVision, NewsUpdates, OurPartners } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <OurAreasOfFocus />
      <FlagshipProject />
      <FounderStory />
      <MissionVision />
      <ImpactProgress />
      <GetInvolved />
      <LeadershipTeam />
      <NewsUpdates />
      <OurPartners />
      <CallToAction />
    </>
  );
}
