import type { Metadata } from "next";
import { getApprovedAlbums } from "@/constants/gallery";
import { AlbumCard, NewsEmptyState, NewsPageHero } from "@/components/news/NewsComponents";
export const metadata: Metadata = { title: "Photo Gallery", description: "Approved photographs from Raphanelle Foundation." };
export default function Page() { const albums = getApprovedAlbums(); return <><NewsPageHero eyebrow="Media Centre" title="Our Journey in Pictures." intro="Visual stories will be shared here when photographs have been approved for public use."/><main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">{albums.length ? <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{albums.map((album) => <AlbumCard key={album.id} album={album}/>)}</div> : <NewsEmptyState>There are no approved photo albums to display yet.</NewsEmptyState>}</main></>; }
