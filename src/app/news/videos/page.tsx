import type { Metadata } from "next";
import { getApprovedVideos } from "@/constants/videos";
import { NewsPageHero, VideoList } from "@/components/news/NewsComponents";
export const metadata: Metadata = { title: "Video Gallery", description: "Approved videos from Raphanelle Foundation." };
export default function Page() { return <><NewsPageHero eyebrow="Media Centre" title="Discover Our Mission Through Video." intro="Foundation videos will be added when approved, with captions or transcripts where available."/><main className="mx-auto max-w-7xl px-5 py-10 sm:px-8"><VideoList videos={getApprovedVideos()}/></main></>; }
