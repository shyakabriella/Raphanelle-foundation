import type { MediaResource } from "@/types/news";
export const mediaResources: MediaResource[] = [];
export const getApprovedMediaResources = () => mediaResources.filter((resource) => resource.approvedForPublicDisplay);
