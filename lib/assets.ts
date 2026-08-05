import manifest from "@/content/asset-manifest.json";
import { resolveImage } from "@/lib/image-fallback";

const images = (manifest.images ?? {}) as Record<string, string>;
const videos = (manifest.videos ?? {}) as Record<string, string>;

export function img(slot: string, keyword?: string): string {
  return resolveImage({
    src: images[slot],
    industry: "wedding",
    keyword: keyword ?? slot.replace(/-/g, " "),
    brandColor: "#B3542D",
  });
}

export function video(slot: string): string | undefined {
  return videos[slot];
}

export const heroPoster = images["scene-1-start"] ?? images["section-services-hero"];
export const heroVideo = videos["scene-1"];
