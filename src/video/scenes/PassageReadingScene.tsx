import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type {
  PassageReadingScene as PassageReadingSceneData,
  ProjectVideo,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type PassageReadingSceneProps = {
  readonly scene: PassageReadingSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

const getActiveWordKey = (
  scene: PassageReadingSceneData,
  frame: number,
): string | undefined => {
  for (let sentenceIndex = 0; sentenceIndex < scene.sentences.length; sentenceIndex++) {
    const sentence = scene.sentences[sentenceIndex];
    const wordIndex = sentence.words.findIndex(
      (word) => frame >= word.startFrame && frame < word.endFrame,
    );

    if (wordIndex !== -1) {
      return `${sentenceIndex}-${wordIndex}`;
    }
  }

  return undefined;
};

export const PassageReadingScene: React.FC<PassageReadingSceneProps> = ({
  scene,
  theme,
  brand,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const isFinal = scene.mode === "final";
  const activeWordKey = getActiveWordKey(scene, frame);
  const cardBackground = "rgba(15, 23, 42, 0.82)";
  const progress = interpolate(frame, [0, scene.durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scrollY = isFinal
    ? interpolate(
        progress,
        [0, 1],
        [isPortrait ? 180 : 70, isPortrait ? -250 : -130],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        },
      )
    : 0;

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: isPortrait ? 44 : 30,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div
            style={{
              color: theme.primary,
              fontSize: isPortrait ? 34 : 26,
              lineHeight: 1,
              fontWeight: 900,
              letterSpacing: 0,
            }}
          >
            {scene.title}
          </div>
          <div
            style={{
              color: theme.mutedText,
              fontSize: isPortrait ? 24 : 18,
              lineHeight: 1,
              fontWeight: 800,
            }}
          >
            {scene.wpm} WPM
          </div>
        </div>
        <div
          style={{
            borderRadius: 8,
            backgroundColor: cardBackground,
            border: "1px solid rgba(148, 163, 184, 0.18)",
            boxShadow: "0 24px 70px rgba(0, 0, 0, 0.34)",
            padding: isPortrait ? "58px 48px" : "44px 52px",
            minHeight: isPortrait ? 760 : 310,
            overflow: "hidden",
            display: "flex",
            alignItems: isFinal ? "flex-start" : "center",
          }}
        >
          <div
            style={{
              width: "100%",
              translate: `0px ${scrollY}px`,
              display: "flex",
              flexDirection: "column",
              gap: isPortrait ? 36 : 24,
            }}
          >
            {scene.sentences.map((sentence, sentenceIndex) => (
              <div
                key={`${sentence.text}-${sentenceIndex}`}
                style={{
                  color: theme.text,
                  fontSize: isPortrait ? 56 : isFinal ? 38 : 54,
                  lineHeight: 1.26,
                  fontWeight: 850,
                  letterSpacing: 0,
                }}
              >
                {sentence.words.map((word, wordIndex) => {
                  const key = `${sentenceIndex}-${wordIndex}`;
                  const isActive = activeWordKey === key;

                  return (
                    <span
                      key={key}
                      style={{
                        display: "inline-block",
                        marginRight: isPortrait ? 13 : 10,
                        marginBottom: isPortrait ? 16 : 10,
                        borderRadius: 8,
                        backgroundColor: isActive ? theme.primary : "transparent",
                        color: isActive ? "#020617" : theme.text,
                        padding: isActive ? "2px 8px 5px" : "2px 0 5px",
                        scale: isActive ? 1.04 : 1,
                        boxShadow: isActive
                          ? "0 8px 22px rgba(56, 189, 248, 0.25)"
                          : "none",
                      }}
                    >
                      {word.text}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            height: 10,
            borderRadius: 999,
            backgroundColor: "rgba(148, 163, 184, 0.18)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              borderRadius: 999,
              backgroundColor: theme.primary,
            }}
          />
        </div>
        {scene.subtitle ? (
          <div
            style={{
              color: theme.mutedText,
              fontSize: isPortrait ? 28 : 20,
              lineHeight: 1.32,
              fontWeight: 650,
              textAlign: "center",
              maxWidth: isPortrait ? 900 : 980,
              margin: "0 auto",
            }}
          >
            {scene.subtitle}
          </div>
        ) : null}
      </div>
    </SceneFrame>
  );
};
