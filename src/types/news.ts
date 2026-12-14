export type ContentStatus = "draft" | "published" | "archived";
export type ContentBlock = { type: "paragraph" | "heading" | "list"; text: string; level?: 2 | 3; items?: string[] };
export type Article = {
  id: string; slug: string; title: string; excerpt: string; subtitle: string | null;
  category: string; tags: string[]; author: string | null; featuredImage: string | null;
  imageAlt: string; imageCaption: string | null; contentBlocks: ContentBlock[];
  publicationDate: string | null; updatedDate: string | null; status: ContentStatus;
  featured: boolean; projectSlug: string | null; seoTitle: string | null;
  seoDescription: string | null; approvedForPublicDisplay: boolean;
};
export type PublicEvent = { id: string; slug: string; title: string; description: string; category: string; startDate: string | null; endDate: string | null; timezone: string; location: string; eventFormat: "in-person" | "online" | "hybrid"; registrationStatus: "unavailable" | "open" | "closed"; registrationUrl: string | null; image: string | null; status: ContentStatus; approvedForPublicDisplay: boolean };
export type GalleryImage = { id: string; src: string; alt: string; caption: string | null; attribution: string | null; approvedForPublicDisplay: boolean };
export type GalleryAlbum = { id: string; slug: string; title: string; description: string; category: string; coverImage: string | null; date: string | null; images: GalleryImage[]; status: ContentStatus; approvedForPublicDisplay: boolean };
export type FoundationVideo = { id: string; title: string; description: string; provider: "local" | "youtube" | "vimeo"; videoUrl: string; thumbnail: string | null; duration: string | null; publicationDate: string | null; category: string; captionsUrl: string | null; transcript: string | null; status: ContentStatus; approvedForPublicDisplay: boolean };
export type MediaResource = { id: string; title: string; description: string; fileUrl: string; fileType: string; fileSize: string | null; category: string; publicationDate: string | null; approvedForPublicDisplay: boolean };
