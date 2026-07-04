import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  FormulaExamplesScene as FormulaExamplesSceneData,
  ProjectVideo,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type FormulaExamplesSceneProps = {
  readonly scene: FormulaExamplesSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const FormulaExamplesScene: React.FC<FormulaExamplesSceneProps> = ({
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
          gap: 42,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <h1
            style={{
              margin: 0,
              color: theme.text,
              fontSize: 58,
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
              borderRadius: 8,
              backgroundColor: theme.primary,
              color: "#ffffff",
              padding: "28px 30px",
              fontSize: 36,
              lineHeight: 1.12,
              fontWeight: 900,
              letterSpacing: 0,
              opacity: interpolate(frame, [0, 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [0, 28], [0.96, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            {scene.formula}
          </div>
          {scene.note ? (
            <div
              style={{
                color: theme.mutedText,
                fontSize: 28,
                lineHeight: 1.22,
                fontWeight: 700,
              }}
            >
              {scene.note}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {scene.examples.map((example, index) => {
            const start = 32 + index * 14;

            return (
              <div
                key={example}
                style={{
                  borderRadius: 8,
                  backgroundColor: theme.surface,
                  color: theme.text,
                  padding: "20px 26px",
                  fontSize: 34,
                  lineHeight: 1.1,
                  fontWeight: 800,
                  boxShadow: "0 14px 30px rgba(15, 23, 42, 0.1)",
                  opacity: interpolate(frame, [start, start + 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 26],
                    ["26px 0px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.bezier(0.16, 1, 0.3, 1),
                    },
                  ),
                }}
              >
                {example}
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};
