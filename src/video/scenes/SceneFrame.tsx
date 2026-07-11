import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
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
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const isSquare = width === height;
  const isDark = theme.background !== "#f7fbff";
  const padding = isPortrait
    ? "110px 58px"
    : isSquare
      ? "82px 70px"
      : "84px 92px";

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
            inset: 0,
            opacity: isDark ? 0.28 : 0.16,
            backgroundImage:
              "linear-gradient(rgba(148, 163, 184, 0.26) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.26) 1px, transparent 1px)",
            backgroundSize: isPortrait ? "72px 72px" : "56px 56px",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: isPortrait ? 760 : 560,
            height: isPortrait ? 220 : 150,
            borderRadius: 8,
            backgroundColor: theme.primary,
            opacity: isDark ? 0.18 : 0.16,
            top: isPortrait ? 80 : 36,
            right: isPortrait ? -260 : -150,
            rotate: "14deg",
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
            width: isPortrait ? 620 : 500,
            height: isPortrait ? 180 : 130,
            borderRadius: 8,
            backgroundColor: theme.secondary,
            opacity: isDark ? 0.14 : 0.12,
            bottom: isPortrait ? 90 : 42,
            left: isPortrait ? -230 : -160,
            rotate: "-13deg",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.18) 100%)",
            opacity: isDark ? 1 : 0,
          }}
        />
      </AbsoluteFill>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          padding,
          boxSizing: "border-box",
        }}
      >
        {brand ? (
          <div
            style={{
              position: "absolute",
              top: isPortrait ? 30 : 28,
              right: isPortrait ? 32 : 40,
              display: "flex",
              alignItems: "center",
              gap: isPortrait ? 10 : 12,
              borderRadius: 8,
              backgroundColor: isDark
                ? "rgba(15, 23, 42, 0.72)"
                : "rgba(255, 255, 255, 0.78)",
              border: isDark
                ? "1px solid rgba(148, 163, 184, 0.24)"
                : "1px solid rgba(255, 255, 255, 0.55)",
              padding: isPortrait ? "8px 11px" : "10px 14px",
              boxShadow: isDark
                ? "0 18px 42px rgba(0, 0, 0, 0.28)"
                : "0 12px 28px rgba(15, 23, 42, 0.12)",
              zIndex: 4,
            }}
          >
            <Img
              src={staticFile(brand.logoSrc)}
              style={{
                width: isPortrait ? 36 : 42,
                height: isPortrait ? 36 : 42,
                borderRadius: 8,
                objectFit: "cover",
              }}
              from={1}
            />
            <div
              style={{
                color: theme.text,
                fontSize: isPortrait ? 21 : 25,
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
