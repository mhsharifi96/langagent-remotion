import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  NegativeFormulaScene,
  ProjectVideo,
  QuestionFormulaScene,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type FormulaListSceneProps = {
  readonly scene: NegativeFormulaScene | QuestionFormulaScene;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const FormulaListScene: React.FC<FormulaListSceneProps> = ({
  scene,
  theme,
  brand,
}) => {
  const frame = useCurrentFrame();
  const isQuestion = scene.type === "question-formulas";

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          display: "flex",
          height: "100%",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
        }}
      >
        <h1
          style={{
            margin: 0,
            color: theme.text,
            fontSize: 58,
            fontWeight: 900,
            letterSpacing: 0,
            lineHeight: 1,
          }}
        >
          {scene.title}
        </h1>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.15fr",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            {scene.formulas.map((formula, index) => {
              const start = index * 18;
              return (
                <div
                  key={formula}
                  style={{
                    borderRadius: 8,
                    backgroundColor: isQuestion ? theme.secondary : theme.primary,
                    color: isQuestion ? "#132033" : "#ffffff",
                    padding: "26px 28px",
                    minHeight: 118,
                    display: "flex",
                    alignItems: "center",
                    fontSize: 31,
                    lineHeight: 1.15,
                    fontWeight: 900,
                    letterSpacing: 0,
                    opacity: interpolate(frame, [start, start + 20], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    scale: interpolate(frame, [start, start + 28], [0.96, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.bezier(0.16, 1, 0.3, 1),
                    }),
                  }}
                >
                  {formula}
                </div>
              );
            })}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
            }}
          >
            {scene.examples.map((example, index) => {
              const start = 32 + index * 12;
              return (
                <div
                  key={example}
                  style={{
                    borderRadius: 8,
                    backgroundColor: theme.surface,
                    color: theme.text,
                    padding: "22px 24px",
                    minHeight: 108,
                    display: "flex",
                    alignItems: "center",
                    fontSize: 29,
                    lineHeight: 1.15,
                    fontWeight: 800,
                    boxShadow: "0 14px 30px rgba(15, 23, 42, 0.1)",
                    opacity: interpolate(frame, [start, start + 18], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    translate: interpolate(
                      frame,
                      [start, start + 26],
                      ["0px 22px", "0px 0px"],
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
      </div>
    </SceneFrame>
  );
};
