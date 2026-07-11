import {
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type {
  PassageTitleScene as PassageTitleSceneData,
  ProjectVideo,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type PassageTitleSceneProps = {
  readonly scene: PassageTitleSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const PassageTitleScene: React.FC<PassageTitleSceneProps> = ({
  scene,
  theme,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const chipBackground = "rgba(15, 23, 42, 0.62)";

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: isPortrait ? 34 : 26,
          textAlign: "center",
          opacity: interpolate(frame, [0, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 36], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <Img
          src={staticFile(scene.logoSrc)}
          style={{
            width: isPortrait ? 220 : 156,
            height: isPortrait ? 220 : 156,
            borderRadius: 28,
            objectFit: "cover",
            boxShadow: "0 24px 54px rgba(37, 99, 235, 0.25)",
          }}
        />
        <div
          style={{
            color: theme.primary,
            fontSize: isPortrait ? 44 : 34,
            lineHeight: 1,
            fontWeight: 950,
            letterSpacing: 0,
          }}
        >
          {scene.logoLabel}
        </div>
        <div
          style={{
            maxWidth: isPortrait ? 900 : 980,
            fontSize: isPortrait ? 82 : 72,
            lineHeight: 0.98,
            fontWeight: 950,
            letterSpacing: 0,
            textWrap: "balance",
          }}
        >
          {scene.title}
        </div>
        <div
          style={{
            color: theme.mutedText,
            maxWidth: isPortrait ? 820 : 760,
            fontSize: isPortrait ? 38 : 30,
            lineHeight: 1.24,
            fontWeight: 650,
            textWrap: "balance",
          }}
        >
          {scene.topic}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 12,
          }}
        >
          {[scene.difficulty, scene.accent, "Listening + Vocabulary"].map(
            (label) => (
              <div
                key={label}
                style={{
                  borderRadius: 8,
                  backgroundColor: chipBackground,
                  color: theme.text,
                  border: `1px solid ${theme.primary}`,
                  padding: isPortrait ? "14px 18px" : "10px 15px",
                  fontSize: isPortrait ? 25 : 20,
                  lineHeight: 1,
                  fontWeight: 850,
                  boxShadow: "0 14px 32px rgba(0, 0, 0, 0.24)",
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>
      </div>
    </SceneFrame>
  );
};
