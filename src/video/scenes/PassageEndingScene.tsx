import {
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {
  PassageEndingScene as PassageEndingSceneData,
  ProjectVideo,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type PassageEndingSceneProps = {
  readonly scene: PassageEndingSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const PassageEndingScene: React.FC<PassageEndingSceneProps> = ({
  scene,
  theme,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: isPortrait ? 34 : 24,
          textAlign: "center",
          opacity: interpolate(frame, [0, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 36], [0.96, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {brand ? (
          <Img
            src={staticFile(brand.logoSrc)}
            style={{
              width: isPortrait ? 156 : 118,
              height: isPortrait ? 156 : 118,
              borderRadius: 24,
              objectFit: "cover",
              boxShadow: "0 24px 54px rgba(37, 99, 235, 0.22)",
            }}
          />
        ) : null}
        <div
          style={{
            color: theme.text,
            fontSize: isPortrait ? 94 : 78,
            lineHeight: 0.98,
            fontWeight: 950,
            letterSpacing: 0,
          }}
        >
          {scene.title}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: isPortrait ? 18 : 14,
          }}
        >
          {scene.lines.map((line, index) => (
            <div
              key={line}
              style={{
                color: index === scene.lines.length - 1 ? theme.primary : theme.mutedText,
                fontSize: isPortrait ? 34 : 28,
                lineHeight: 1.18,
                fontWeight: index === scene.lines.length - 1 ? 950 : 750,
                opacity: interpolate(
                  frame,
                  [24 + index * 14, 44 + index * 14],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  },
                ),
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
};
