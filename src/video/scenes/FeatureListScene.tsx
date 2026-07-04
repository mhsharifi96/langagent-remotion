import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  FeatureListScene as FeatureListSceneData,
  ProjectVideo,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type FeatureListSceneProps = {
  readonly scene: FeatureListSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const FeatureListScene: React.FC<FeatureListSceneProps> = ({
  scene,
  theme,
  brand,
}) => {
  const frame = useCurrentFrame();

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          display: "grid",
          height: "100%",
          gridTemplateColumns: "0.9fr 1.1fr",
          alignItems: "center",
          gap: 56,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 62,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: 0,
            textWrap: "balance",
          }}
        >
          {scene.title}
        </h1>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {scene.features.map((feature, index) => {
            const start = index * 18;

            return (
              <div
                key={feature.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "72px 1fr",
                  gap: 22,
                  alignItems: "center",
                  minHeight: 116,
                  padding: "24px 28px",
                  borderRadius: 8,
                  backgroundColor: theme.surface,
                  color: "#10131a",
                  opacity: interpolate(frame, [start, start + 20], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 28],
                    ["34px 0px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.bezier(0.16, 1, 0.3, 1),
                    },
                  ),
                }}
              >
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 58,
                    backgroundColor:
                      index % 2 === 0 ? theme.primary : theme.secondary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    fontWeight: 900,
                  }}
                >
                  {index + 1}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div
                    style={{
                      fontSize: 34,
                      lineHeight: 1,
                      fontWeight: 900,
                      letterSpacing: 0,
                    }}
                  >
                    {feature.label}
                  </div>
                  <div style={{ fontSize: 24, lineHeight: 1.24 }}>
                    {feature.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};
