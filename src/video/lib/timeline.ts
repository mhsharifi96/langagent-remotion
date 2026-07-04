import type { ProjectVideo } from "../types";
import { generatedAudioDurations } from "../data/generatedAudioDurations";

export type TimelineScene = ProjectVideo["scenes"][number] & {
  readonly from: number;
};

export const getSceneDuration = (
  scene: ProjectVideo["scenes"][number],
  fps: number,
): number => {
  const audioDurationInSeconds = scene.audioSrc
    ? generatedAudioDurations[scene.audioSrc]
    : undefined;

  if (!audioDurationInSeconds) {
    return scene.durationInFrames;
  }

  const audioDurationInFrames =
    (scene.audioOffsetInFrames ?? 0) + Math.ceil(audioDurationInSeconds * fps);

  return Math.max(scene.durationInFrames, audioDurationInFrames);
};

export const getVideoDuration = (video: ProjectVideo): number => {
  return video.scenes.reduce(
    (duration, scene) =>
      duration + getSceneDuration(scene, video.format.fps),
    0,
  );
};

export const getTimeline = (video: ProjectVideo): readonly TimelineScene[] => {
  let cursor = 0;

  return video.scenes.map((scene) => {
    const durationInFrames = getSceneDuration(scene, video.format.fps);
    const timelineScene = {
      ...scene,
      from: cursor,
      durationInFrames,
    };

    cursor += durationInFrames;
    return timelineScene;
  });
};

export const findVideo = (
  videos: readonly ProjectVideo[],
  videoId: string,
): ProjectVideo => {
  const video = videos.find((candidate) => candidate.id === videoId);

  if (!video) {
    throw new Error(`Unknown video id: ${videoId}`);
  }

  return video;
};
