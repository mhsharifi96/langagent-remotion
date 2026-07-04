import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import type { ProjectVideo, Theme } from "../types";

type SceneFrameProps = {
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
  readonly children: ReactNode;
};

export const SceneFrame: React.FC<SceneFrameProps> = ({
  theme,
  brand,
  children,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.background,
        color: theme.text,
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        overflow: "hidden",
      }}
    >
      <AbsoluteFill>
        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: 420,
            backgroundColor: theme.primary,
            opacity: 0.2,
            top: -160,
            right: -80,
            scale: interpolate(frame, [0, 75], [0.9, 1.08], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 560,
            height: 220,
            borderRadius: 999,
            backgroundColor: theme.secondary,
            opacity: 0.14,
            bottom: -80,
            left: -120,
            rotate: "-9deg",
          }}
        />
      </AbsoluteFill>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          padding: "84px 92px",
          boxSizing: "border-box",
        }}
      >
        {brand ? (
          <div
            style={{
              position: "absolute",
              top: 28,
              right: 40,
              display: "flex",
              alignItems: "center",
              gap: 12,
              borderRadius: 8,
              backgroundColor: "rgba(255, 255, 255, 0.78)",
              padding: "10px 14px",
              boxShadow: "0 12px 28px rgba(15, 23, 42, 0.12)",
              zIndex: 4,
            }}
          >
            <Img
              src={staticFile(brand.logoSrc)}
              style={{
                width: 42,
                height: 42,
                borderRadius: 8,
                objectFit: "cover",
              }}
              from={1}
            />
            <div
              style={{
                color: theme.text,
                fontSize: 25,
                lineHeight: 1,
                fontWeight: 900,
                letterSpacing: 0,
              }}
            >
              {brand.label}
            </div>
          </div>
        ) : null}
        {children}
      </div>
    </AbsoluteFill>
  );
};
