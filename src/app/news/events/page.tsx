import type { Metadata } from "next";
import { getApprovedEvents } from "@/constants/events";
import { EventList, NewsPageHero } from "@/components/news/NewsComponents";
export const metadata: Metadata = { title: "Events", description: "Approved Raphanelle Foundation events and activities." };
export default function Page() { return <><NewsPageHero eyebrow="Newsroom" title="Bringing People Together for Meaningful Change." intro="Foundation events, awareness activities and engagement opportunities will be listed here when confirmed and approved."/><main className="mx-auto max-w-7xl px-5 py-10 sm:px-8"><h2 className="mb-4 text-xl font-semibold text-[#123564]">Upcoming events</h2><EventList events={getApprovedEvents()}/></main></>; }
