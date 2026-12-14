import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findApprovedAlbum, getApprovedAlbums } from "@/constants/gallery";
import { NewsEmptyState, NewsPageHero, PhotoGallery } from "@/components/news/NewsComponents";
export function generateStaticParams() { return getApprovedAlbums().map((album) => ({ slug: album.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const album = findApprovedAlbum(slug); return album ? { title: album.title, description: album.description } : { title: "Gallery album not found" }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const album = findApprovedAlbum(slug); if (!album) notFound(); return <><NewsPageHero eyebrow={`Photo Gallery · ${album.category}`} title={album.title} intro={album.description}/><main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">{album.images.length ? <PhotoGallery images={album.images.filter((image) => image.approvedForPublicDisplay)}/> : <NewsEmptyState>This approved album does not currently contain public photographs.</NewsEmptyState>}</main></>; }
