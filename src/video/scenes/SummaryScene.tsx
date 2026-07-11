import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { ProjectVideo, SummaryScene as SummarySceneData, Theme } from "../types";
import { SceneFrame } from "./SceneFrame";

type SummarySceneProps = {
  readonly scene: SummarySceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const SummaryScene: React.FC<SummarySceneProps> = ({
  scene,
  theme,
  brand,
}) => {
  const frame = useCurrentFrame();
  const isDense = scene.points.length > 5;

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          display: "grid",
          height: "100%",
          gridTemplateColumns: "0.78fr 1.22fr",
          alignItems: "center",
          gap: 42,
        }}
      >
        <h1
          style={{
            margin: 0,
            color: theme.text,
            fontSize: isDense ? 58 : 64,
            fontWeight: 900,
            letterSpacing: 0,
            lineHeight: 1,
            textWrap: "balance",
          }}
        >
          {scene.title}
        </h1>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isDense ? 10 : 16,
          }}
        >
          {scene.points.map((point, index) => {
            const start = index * 14;
            return (
              <div
                key={point}
                style={{
                  display: "grid",
                  gridTemplateColumns: isDense ? "46px 1fr" : "52px 1fr",
                  gap: isDense ? 14 : 18,
                  alignItems: "center",
                  borderRadius: 8,
                  backgroundColor: theme.surface,
                  padding: isDense ? "12px 18px" : "17px 22px",
                  boxShadow: "0 12px 26px rgba(15, 23, 42, 0.1)",
                  opacity: interpolate(frame, [start, start + 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 26],
                    ["24px 0px", "0px 0px"],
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
                    width: isDense ? 38 : 44,
                    height: isDense ? 38 : 44,
                    borderRadius: isDense ? 38 : 44,
                    backgroundColor:
                      index % 2 === 0 ? theme.primary : theme.accent,
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: isDense ? 23 : 26,
                    fontWeight: 900,
                  }}
                >
                  {index + 1}
                </div>
                <div
                  style={{
                    color: theme.text,
                    fontSize: isDense ? 24 : 28,
                    lineHeight: isDense ? 1.06 : 1.12,
                    fontWeight: 850,
                    letterSpacing: 0,
                  }}
                >
                  {point}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};
