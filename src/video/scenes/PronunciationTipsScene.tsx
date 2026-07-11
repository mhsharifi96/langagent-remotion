import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type {
  ProjectVideo,
  PronunciationTipsScene as PronunciationTipsSceneData,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type PronunciationTipsSceneProps = {
  readonly scene: PronunciationTipsSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const PronunciationTipsScene: React.FC<PronunciationTipsSceneProps> = ({
  scene,
  theme,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cardBorder = "1px solid rgba(148, 163, 184, 0.18)";

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: isPortrait ? 34 : 28,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <h1
            style={{
              margin: 0,
              color: theme.text,
              fontSize: isPortrait ? 64 : 58,
              lineHeight: 1,
              fontWeight: 950,
              letterSpacing: 0,
            }}
          >
            {scene.title}
          </h1>
          <div
            style={{
              color: theme.primary,
              fontSize: isPortrait ? 28 : 22,
              lineHeight: 1,
              fontWeight: 900,
            }}
          >
            IPA · Stress · Mouth
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr",
            gap: isPortrait ? 16 : 18,
          }}
        >
          {scene.tips.slice(0, isPortrait ? 5 : 6).map((tip, index) => {
            const start = index * 14;

            return (
              <div
                key={tip.word}
                style={{
                  borderRadius: 8,
                  backgroundColor: theme.surface,
                  border: cardBorder,
                  borderTop: `9px solid ${
                    index % 2 === 0 ? theme.primary : theme.accent
                  }`,
                  padding: isPortrait ? "24px 26px" : "20px 22px",
                  boxShadow: "0 18px 42px rgba(0, 0, 0, 0.28)",
                  opacity: interpolate(frame, [start, start + 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 28],
                    ["0px 26px", "0px 0px"],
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
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: 18,
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      color: theme.primary,
                      fontSize: isPortrait ? 36 : 32,
                      lineHeight: 1,
                      fontWeight: 950,
                    }}
                  >
                    {tip.word}
                  </div>
                  <div
                    style={{
                      color: theme.text,
                      fontSize: isPortrait ? 25 : 22,
                      lineHeight: 1,
                      fontWeight: 850,
                    }}
                  >
                    {tip.ipa}
                  </div>
                </div>
                <div
                  style={{
                    color: theme.text,
                    fontSize: isPortrait ? 24 : 20,
                    lineHeight: 1.25,
                    fontWeight: 700,
                  }}
                >
                  Stress: {tip.stress}
                </div>
                <div
                  style={{
                    color: theme.mutedText,
                    fontSize: isPortrait ? 23 : 19,
                    lineHeight: 1.25,
                    marginTop: 8,
                  }}
                >
                  Mouth: {tip.mouth}
                </div>
                <div
                  style={{
                    color: theme.mutedText,
                    fontSize: isPortrait ? 22 : 18,
                    lineHeight: 1.25,
                    marginTop: 8,
                    fontWeight: 700,
                  }}
                >
                  Common mistake: {tip.commonMistake}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};
