import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type {
  ProjectVideo,
  QuickReviewScene as QuickReviewSceneData,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type QuickReviewSceneProps = {
  readonly scene: QuickReviewSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

const ReviewColumn: React.FC<{
  readonly title: string;
  readonly items: readonly string[];
  readonly color: string;
  readonly startOffset: number;
  readonly frame: number;
  readonly isPortrait: boolean;
  readonly surface: string;
  readonly textColor: string;
  readonly mutedTextColor: string;
}> = ({
  title,
  items,
  color,
  startOffset,
  frame,
  isPortrait,
  surface,
  textColor,
  mutedTextColor,
}) => (
  <div
    style={{
      borderRadius: 8,
      backgroundColor: surface,
      border: "1px solid rgba(148, 163, 184, 0.18)",
      padding: isPortrait ? "24px 26px" : "22px 24px",
      minHeight: isPortrait ? 0 : 330,
      boxShadow: "0 18px 42px rgba(0, 0, 0, 0.28)",
    }}
  >
    <div
      style={{
        color,
        fontSize: isPortrait ? 30 : 27,
        lineHeight: 1,
        fontWeight: 950,
        marginBottom: isPortrait ? 18 : 20,
      }}
    >
      {title}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {(items.length > 0 ? items : ["Review this section again."]).map(
        (item, index) => {
          const start = startOffset + index * 10;
          const visible = interpolate(frame, [start, start + 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={item}
              style={{
                display: "grid",
                gridTemplateColumns: isPortrait ? "34px 1fr" : "30px 1fr",
                alignItems: "center",
                gap: 12,
                opacity: visible,
                translate: interpolate(
                  frame,
                  [start, start + 22],
                  ["18px 0px", "0px 0px"],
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
                  width: isPortrait ? 30 : 26,
                  height: isPortrait ? 30 : 26,
                  borderRadius: 8,
                  backgroundColor: color,
                  color: "#020617",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: isPortrait ? 18 : 16,
                  fontWeight: 950,
                }}
              >
                {index + 1}
              </div>
              <div
                style={{
                  color: item === "Review this section again." ? mutedTextColor : textColor,
                  fontSize: isPortrait ? 25 : 22,
                  lineHeight: 1.1,
                  fontWeight: 800,
                }}
              >
                {item}
              </div>
            </div>
          );
        },
      )}
    </div>
  </div>
);

export const QuickReviewScene: React.FC<QuickReviewSceneProps> = ({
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
          justifyContent: "center",
          gap: isPortrait ? 36 : 30,
        }}
      >
        <h1
          style={{
            margin: 0,
            color: theme.text,
            fontSize: isPortrait ? 68 : 64,
            lineHeight: 1,
            fontWeight: 950,
            letterSpacing: 0,
          }}
        >
          {scene.title}
        </h1>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isPortrait ? "1fr" : "1fr 1fr 1fr",
            gap: isPortrait ? 18 : 20,
          }}
        >
          <ReviewColumn
            title="New vocabulary"
            items={scene.vocabulary}
            color={theme.primary}
            startOffset={0}
            frame={frame}
            isPortrait={isPortrait}
            surface={theme.surface}
            textColor={theme.text}
            mutedTextColor={theme.mutedText}
          />
          <ReviewColumn
            title="Useful phrases"
            items={scene.phrases}
            color={theme.accent}
            startOffset={22}
            frame={frame}
            isPortrait={isPortrait}
            surface={theme.surface}
            textColor={theme.text}
            mutedTextColor={theme.mutedText}
          />
          <ReviewColumn
            title="Grammar points"
            items={scene.grammarPoints}
            color={theme.secondary}
            startOffset={44}
            frame={frame}
            isPortrait={isPortrait}
            surface={theme.surface}
            textColor={theme.text}
            mutedTextColor={theme.mutedText}
          />
        </div>
      </div>
    </SceneFrame>
  );
};
