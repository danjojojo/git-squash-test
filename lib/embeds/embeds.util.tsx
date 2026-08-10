import { InstagramEmbed } from "@/components/client/embeds/InstagramEmbed";
import { TikTokEmbed } from "@/components/client/embeds/TikTokEmbed";
import { FacebookEmbed } from "@/components/client/embeds/FacebookEmbed";
import { YouTubeEmbed } from "@/components/client/embeds/YouTubeEmbed";

type EmbedPlatform = "instagram" | "tiktok" | "facebook" | "youtube" | "tiktok-fallback";

function detectEmbedPlatform(
  url: string,
  hasOEmbedHtml: boolean
): EmbedPlatform | null {
  // TikTok oEmbed HTML takes priority
  if (hasOEmbedHtml) {
    return "tiktok";
  }

  try {
    const parsed = new URL(url);
    const host = parsed.hostname?.replace("www.", "") || "";

    if (host === "instagram.com") {
      return "instagram";
    }

    if (host === "facebook.com" || host === "fb.watch") {
      return "facebook";
    }

    if (host === "youtube.com" || host === "youtu.be") {
      return "youtube";
    }

    if (host === "tiktok.com" || host === "vt.tiktok.com") {
      // Check if URL contains video ID for fallback
      const match = parsed.pathname.match(/\/video\/(\d+)/);
      return match ? "tiktok-fallback" : null;
    }
  } catch {
    return null;
  }

  return null;
}

export function getEmbedContent(
  url: string,
  html: string | undefined,
  title: string,
  onLoadEnd: () => void
): React.ReactNode {
  const platform = detectEmbedPlatform(url, !!html);

  switch (platform) {
    case "tiktok":
      return <TikTokEmbed html={html!} title={title} onLoadEnd={onLoadEnd} />;

    case "instagram":
      return <InstagramEmbed url={url} title={title} onLoadEnd={onLoadEnd} />;

    case "facebook":
      return <FacebookEmbed url={url} onLoadEnd={onLoadEnd} />;

    case "youtube":
      return <YouTubeEmbed url={url} title={title} onLoadEnd={onLoadEnd} />;

    case "tiktok-fallback": {
      const parsed = new URL(url);
      const match = parsed.pathname.match(/\/video\/(\d+)/);
      const videoId = match?.[1];

      return (
        <iframe
          src={`https://www.tiktok.com/embed/v2/${videoId}`}
          title={title}
          className="w-full rounded-lg"
          style={{ maxHeight: "85dvh", aspectRatio: "9/16" }}
          allow="autoplay; encrypted-media; picture-in-picture; accelerometer; gyroscope; magnetometer"
          allowFullScreen
          loading="lazy"
          onLoad={onLoadEnd}
        />
      );
    }

    default:
      return null;
  }
}

export function toEmbedUrl(
  url: string
): { type: "iframe"; src: string } | { type: "video"; src: string } {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace("www.", "");

    if (host === "instagram.com") {
      const embedSrc = url.replace(/\/?(\?.*)?$/, "/embed/");
      return { type: "iframe", src: embedSrc };
    }

    if (host === "facebook.com" || host === "fb.watch") {
      const embedSrc = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=1`;
      return { type: "iframe", src: embedSrc };
    }

    if (host === "tiktok.com" || host === "vt.tiktok.com") {
      const match = parsed.pathname.match(/\/video\/(\d+)/);
      if (match) {
        return {
          type: "iframe",
          src: `https://www.tiktok.com/embed/v2/${match[1]}`,
        };
      }
      if (host === "vt.tiktok.com") {
        return {
          type: "iframe",
          src: `https://www.tiktok.com/embed/v2?url=${encodeURIComponent(url)}`,
        };
      }
    }
  } catch {
    // fall through to video
  }

  return { type: "video", src: url };
}
