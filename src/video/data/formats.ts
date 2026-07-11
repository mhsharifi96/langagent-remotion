import type { VideoFormat } from "../types";

export const landscapeFormat: VideoFormat = {
  width: 1280,
  height: 720,
  fps: 30,
};

export const portraitFormat: VideoFormat = {
  width: 1080,
  height: 1920,
  fps: 30,
};

export const squareFormat: VideoFormat = {
  width: 1080,
  height: 1080,
  fps: 30,
};

export type AspectRatio = "16:9" | "9:16" | "1:1";

export const getFormatForAspectRatio = (
  aspectRatio: AspectRatio,
): VideoFormat => {
  if (aspectRatio === "9:16") {
    return portraitFormat;
  }

  if (aspectRatio === "1:1") {
    return squareFormat;
  }

  return landscapeFormat;
};
