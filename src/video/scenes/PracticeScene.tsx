import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { PracticeScene as PracticeSceneData, ProjectVideo, Theme } from "../types";
import { SceneFrame } from "./SceneFrame";

type PracticeSceneProps = {
  readonly scene: PracticeSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const PracticeScene: React.FC<PracticeSceneProps> = ({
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
          justifyContent: "center",
          gap: 30,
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
            color: theme.mutedText,
            fontSize: 36,
            fontWeight: 800,
            lineHeight: 1.12,
          }}
        >
          {scene.question}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {scene.choices.map((choice, index) => {
            const isRevealed = frame >= scene.revealAtFrame;
            const isCorrect = Boolean(choice.correct);
            const borderColor =
              isRevealed && isCorrect ? theme.accent : "rgba(19, 32, 51, 0.16)";

            return (
              <div
                key={choice.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "74px 1fr",
                  gap: 24,
                  alignItems: "center",
                  borderRadius: 8,
                  backgroundColor: theme.surface,
                  border: `6px solid ${borderColor}`,
                  padding: "24px 30px",
                  boxShadow:
                    isRevealed && isCorrect
                      ? "0 18px 40px rgba(16, 185, 129, 0.28)"
                      : "0 14px 30px rgba(15, 23, 42, 0.1)",
                  opacity: interpolate(frame, [index * 16, index * 16 + 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  scale:
                    isRevealed && isCorrect
                      ? interpolate(
                          frame,
                          [scene.revealAtFrame, scene.revealAtFrame + 18],
                          [1, 1.03],
                          {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                            easing: Easing.bezier(0.16, 1, 0.3, 1),
                          },
                        )
                      : 1,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 60,
                    backgroundColor:
                      isRevealed && isCorrect ? theme.accent : theme.primary,
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    fontWeight: 900,
                  }}
                >
                  {choice.label}
                </div>
                <div
                  style={{
                    color: theme.text,
                    fontSize: 42,
                    lineHeight: 1,
                    fontWeight: 900,
                    letterSpacing: 0,
                  }}
                >
                  {choice.text}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};
