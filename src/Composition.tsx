import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { videos } from "./video/data/projects";
import { getTimeline, findVideo } from "./video/lib/timeline";
import { SceneRenderer } from "./video/scenes/SceneRenderer";
import type { VideoCompositionProps } from "./video/types";

export const VideoComposition: React.FC<VideoCompositionProps> = ({
  videoId,
}) => {
  const video = findVideo(videos, videoId);
  const timeline = getTimeline(video);

  return (
    <AbsoluteFill>
      {timeline.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.from}
          durationInFrames={scene.durationInFrames}
        >
          <SceneRenderer scene={scene} theme={video.theme} brand={video.brand} />
        </Sequence>
      ))}
      {timeline.map((scene) =>
        scene.audioSrc ? (
          <Sequence
            key={`${scene.id}-audio`}
            from={scene.from + (scene.audioOffsetInFrames ?? 0)}
            durationInFrames={
              scene.durationInFrames - (scene.audioOffsetInFrames ?? 0)
            }
            layout="none"
          >
            <Audio src={staticFile(scene.audioSrc)} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
