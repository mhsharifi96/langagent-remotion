import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import type { HeroScene as HeroSceneData, ProjectVideo, Theme } from "../types";
import { SceneFrame } from "./SceneFrame";

type HeroSceneProps = {
  readonly scene: HeroSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const HeroScene: React.FC<HeroSceneProps> = ({ scene, theme, brand }) => {
  const frame = useCurrentFrame();

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          display: "flex",
          height: "100%",
          flexDirection: "column",
          alignItems: scene.logoSrc ? "center" : "flex-start",
          justifyContent: "center",
          gap: scene.logoSrc ? 20 : 30,
          maxWidth: 980,
          margin: scene.logoSrc ? "0 auto" : 0,
          textAlign: scene.logoSrc ? "center" : "left",
          opacity: interpolate(frame, [0, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 36], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {scene.logoSrc ? (
          <Img
            src={staticFile(scene.logoSrc)}
            style={{
              width: 190,
              height: 190,
              borderRadius: 24,
              objectFit: "cover",
              boxShadow: "0 22px 46px rgba(37, 99, 235, 0.22)",
              scale: interpolate(frame, [0, 34], [0.9, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          />
        ) : null}
        {scene.logoLabel ? (
          <div
            style={{
              color: theme.primary,
              fontSize: 42,
              fontWeight: 950,
              letterSpacing: 0,
              lineHeight: 1,
            }}
          >
            {scene.logoLabel}
          </div>
        ) : null}
        {scene.eyebrow ? (
          <div
            style={{
              color: theme.primary,
              fontSize: scene.logoSrc ? 28 : 34,
              fontWeight: 800,
              letterSpacing: 0,
            }}
          >
            {scene.eyebrow}
          </div>
        ) : null}
        <div
          style={{
            fontSize: scene.logoSrc ? 66 : 76,
            lineHeight: 0.98,
            fontWeight: 900,
            letterSpacing: 0,
            textWrap: "balance",
          }}
        >
          {scene.title}
        </div>
        {scene.subtitle ? (
          <div
            style={{
              color: theme.mutedText,
              fontSize: scene.logoSrc ? 30 : 34,
              lineHeight: 1.24,
              maxWidth: 820,
              textWrap: "balance",
            }}
          >
            {scene.subtitle}
          </div>
        ) : null}
      </div>
    </SceneFrame>
  );
};
