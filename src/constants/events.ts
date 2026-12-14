import type { PublicEvent } from "@/types/news";
export const events: PublicEvent[] = [];
export const getApprovedEvents = () => events.filter((event) => event.status === "published" && event.approvedForPublicDisplay);
export const findApprovedEvent = (slug: string) => getApprovedEvents().find((event) => event.slug === slug) ?? null;
