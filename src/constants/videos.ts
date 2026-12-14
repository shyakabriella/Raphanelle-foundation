import type { FoundationVideo } from "@/types/news";
export const videos: FoundationVideo[] = [];
export const getApprovedVideos = () => videos.filter((video) => video.status === "published" && video.approvedForPublicDisplay);
