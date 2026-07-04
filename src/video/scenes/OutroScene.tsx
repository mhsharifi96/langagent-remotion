import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { OutroScene as OutroSceneData, ProjectVideo, Theme } from "../types";
import { SceneFrame } from "./SceneFrame";

type OutroSceneProps = {
  readonly scene: OutroSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const OutroScene: React.FC<OutroSceneProps> = ({
  scene,
  theme,
  brand,
}) => {
  const frame = useCurrentFrame();

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          display: "flex",
          height: "100%",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
          textAlign: "center",
          opacity: interpolate(frame, [0, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 36], [0.94, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div
          style={{
            width: 118,
            height: 12,
            borderRadius: 12,
            backgroundColor: theme.accent,
          }}
        />
        <div
          style={{
            maxWidth: 920,
            fontSize: 74,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: 0,
            textWrap: "balance",
          }}
        >
          {scene.title}
        </div>
        {scene.cta ? (
          <div
            style={{
              color: theme.mutedText,
              fontSize: 34,
              lineHeight: 1.2,
            }}
          >
            {scene.cta}
          </div>
        ) : null}
      </div>
    </SceneFrame>
  );
};
