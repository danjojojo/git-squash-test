"use client";
import { Play } from "lucide-react";
import { useVideoPlayer } from "@/hooks/useVideoPlayer";
import { resolveMediaUrl } from "@/lib/url.util";

export function Video({ url }: { url: string }) {
  const { setVideoRef, play, pause, isPlaying } = useVideoPlayer();
  const videoUrl = resolveMediaUrl(url);
  const playing = isPlaying(0);
  return (
    <div key={0} className="w-full flex-none">
      <div className="flex flex-col items-center justify-center gap-4">
        {/* Thumbnail / Video */}
        <div className="relative aspect-video w-full">
          <video
            ref={setVideoRef(0)}
            src={videoUrl}
            className="size-full object-cover"
            preload="metadata"
            controls={playing}
            onPause={() => pause(0)}
            onEnded={() => pause(0)}
            playsInline
          />
          {/* Overlay + play button — hidden while playing */}
          {!playing && (
            <>
              <div className="bg-deep-blue/20 pointer-events-none absolute inset-0" />
              <button
                type="button"
                onClick={() => play(0)}
                aria-label={`Play video`}
                className="bg-ac-white absolute top-1/2 left-1/2 flex size-[70px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110"
              >
                <Play
                  size={24}
                  className="fill-ayala-blue text-ayala-blue translate-x-0.5"
                  aria-hidden
                />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
