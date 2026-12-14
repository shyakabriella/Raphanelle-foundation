import type { GalleryAlbum } from "@/types/news";
export const albums: GalleryAlbum[] = [];
export const getApprovedAlbums = () => albums.filter((album) => album.status === "published" && album.approvedForPublicDisplay);
export const findApprovedAlbum = (slug: string) => getApprovedAlbums().find((album) => album.slug === slug) ?? null;
