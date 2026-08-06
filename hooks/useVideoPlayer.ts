"use client";
import { useCallback, useRef, useState } from "react";

export function useVideoPlayer() {
  const videoRefs = useRef<Map<number, HTMLVideoElement>>(new Map());
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  const setVideoRef = useCallback(
    (index: number) => (el: HTMLVideoElement | null) => {
      if (el) videoRefs.current.set(index, el);
      else videoRefs.current.delete(index);
    },
    []
  );

  const play = useCallback((index: number) => {
    setPlayingIndex(index);
    videoRefs.current.get(index)?.play();
  }, []);

  const pauseAll = useCallback(() => {
    videoRefs.current.forEach((video) => video.pause());
    setPlayingIndex(null);
  }, []);

  const isPlaying = useCallback(
    (index: number) => playingIndex === index,
    [playingIndex]
  );

  const pause = useCallback((index: number) => {
    setPlayingIndex((current) => (current === index ? null : current));
    videoRefs.current.get(index)?.pause();
  }, []);

  return { setVideoRef, play, pause, pauseAll, isPlaying };
}
