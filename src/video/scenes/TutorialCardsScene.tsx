import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  ProjectVideo,
  Theme,
  TutorialCardsScene as TutorialCardsSceneData,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type TutorialCardsSceneProps = {
  readonly scene: TutorialCardsSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const TutorialCardsScene: React.FC<TutorialCardsSceneProps> = ({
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
          gap: 34,
        }}
      >
        <h1
          style={{
            margin: 0,
            color: theme.text,
            fontSize: 60,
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
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
          }}
        >
          {scene.cards.map((card, index) => {
            const start = index * 18;
            const color = [theme.primary, theme.secondary, theme.accent, "#ef4444"][
              index % 4
            ];

            return (
              <div
                key={card.label}
                style={{
                  minHeight: 168,
                  borderRadius: 8,
                  backgroundColor: theme.surface,
                  borderLeft: `12px solid ${color}`,
                  padding: "26px 28px",
                  boxShadow: "0 18px 36px rgba(15, 23, 42, 0.12)",
                  opacity: interpolate(frame, [start, start + 18], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [start, start + 28],
                    ["0px 28px", "0px 0px"],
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
                    color,
                    fontSize: 36,
                    fontWeight: 900,
                    lineHeight: 1,
                    marginBottom: 16,
                    letterSpacing: 0,
                  }}
                >
                  {card.label}
                </div>
                <div
                  style={{
                    color: theme.text,
                    fontSize: 33,
                    lineHeight: 1.18,
                    fontWeight: 700,
                  }}
                >
                  {card.example}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};
