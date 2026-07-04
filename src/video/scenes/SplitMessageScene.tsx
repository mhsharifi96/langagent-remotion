import { Easing, interpolate, useCurrentFrame } from "remotion";
import type {
  ProjectVideo,
  SplitMessageScene as SplitMessageSceneData,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type SplitMessageSceneProps = {
  readonly scene: SplitMessageSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const SplitMessageScene: React.FC<SplitMessageSceneProps> = ({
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
          gap: 44,
        }}
      >
        <h1
          style={{
            margin: 0,
            maxWidth: 980,
            fontSize: 62,
            lineHeight: 1,
            fontWeight: 900,
            letterSpacing: 0,
            textWrap: "balance",
          }}
        >
          {scene.title}
        </h1>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 28,
          }}
        >
          {[
            { title: scene.leftTitle, body: scene.leftBody, color: theme.primary },
            {
              title: scene.rightTitle,
              body: scene.rightBody,
              color: theme.secondary,
            },
          ].map((item, index) => (
            <div
              key={item.title}
              style={{
                minHeight: 230,
                borderRadius: 8,
                border: `4px solid ${item.color}`,
                padding: 34,
                opacity: interpolate(frame, [index * 18, index * 18 + 24], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(
                  frame,
                  [index * 18, index * 18 + 32],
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
                  color: item.color,
                  fontSize: 40,
                  lineHeight: 1,
                  fontWeight: 900,
                  letterSpacing: 0,
                  marginBottom: 18,
                }}
              >
                {item.title}
              </div>
              <div
                style={{
                  color: theme.mutedText,
                  fontSize: 30,
                  lineHeight: 1.22,
                }}
              >
                {item.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
};
