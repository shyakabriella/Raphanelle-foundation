import type { Metadata } from "next";
import { NewsPageHero, NewsEmptyState } from "@/components/news/NewsComponents";
import { getArticlesByCategory } from "@/constants/news";
import { ArticleCard } from "@/components/news/NewsComponents";
export const metadata: Metadata = { title: "Announcements", description: "Official updates from Raphanelle Foundation." };
export default function Page() { const items = getArticlesByCategory("Announcements"); return <><NewsPageHero eyebrow="Newsroom" title="Official Updates From Raphanelle Foundation." intro="Announcements and public notices approved for release by the foundation."/><main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">{items.length ? <div className="grid gap-8 md:grid-cols-3">{items.map((item) => <ArticleCard key={item.id} article={item}/>)}</div> : <NewsEmptyState>Official announcements will be published here when available.</NewsEmptyState>}</main></>; }
