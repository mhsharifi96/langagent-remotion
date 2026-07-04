import "./index.css";
import type { CalculateMetadataFunction } from "remotion";
import { Composition } from "remotion";
import { VideoComposition } from "./Composition";
import { videos } from "./video/data/projects";
import { findVideo, getVideoDuration } from "./video/lib/timeline";
import type { VideoCompositionProps } from "./video/types";

const calculateVideoMetadata: CalculateMetadataFunction<
  VideoCompositionProps
> = ({ props }) => {
  const video = findVideo(videos, props.videoId);

  return {
    durationInFrames: getVideoDuration(video),
    fps: video.format.fps,
    width: video.format.width,
    height: video.format.height,
    props,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {videos.map((video) => (
        <Composition
          key={video.id}
          id={video.id}
          component={VideoComposition}
          defaultProps={{ videoId: video.id }}
          calculateMetadata={calculateVideoMetadata}
        />
      ))}
    </>
  );
};
