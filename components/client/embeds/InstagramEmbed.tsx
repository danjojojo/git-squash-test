import type { InstagramEmbedProps } from "@/types/embeds/instagram.types";

export function InstagramEmbed({ url, title, onLoadEnd }: InstagramEmbedProps) {
  const embedSrc = url.replace(/\/?(\?.*)?$/, "/embed/");
  return (
    <iframe
      src={embedSrc}
      title={title}
      className="w-full rounded-lg"
      style={{ maxHeight: "85dvh", minHeight: "85vh", aspectRatio: "9/16" }}
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
      loading="lazy"
      onLoad={onLoadEnd}
    />
  );
}
