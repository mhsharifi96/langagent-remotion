import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type {
  ProjectVideo,
  SentenceExplanationScene as SentenceExplanationSceneData,
  Theme,
} from "../types";
import { SceneFrame } from "./SceneFrame";

type SentenceExplanationSceneProps = {
  readonly scene: SentenceExplanationSceneData;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

const sectionTitleStyle = (
  color: string,
  isPortrait: boolean,
): React.CSSProperties => ({
  color,
  fontSize: isPortrait ? 30 : 23,
  lineHeight: 1,
  fontWeight: 950,
  letterSpacing: 0,
  marginBottom: isPortrait ? 18 : 12,
});

export const SentenceExplanationScene: React.FC<
  SentenceExplanationSceneProps
> = ({ scene, theme, brand }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const cardBorder = "1px solid rgba(148, 163, 184, 0.18)";
  const cardShadow = "0 18px 42px rgba(0, 0, 0, 0.26)";
  const allRows = [
    ...scene.vocabulary.map((item) => ({
      key: `v-${item.word}`,
      section: "Vocabulary",
      title: item.word,
      meta: `${item.ipa} - ${item.partOfSpeech}`,
      body: item.meaning,
      example: item.example,
      color: theme.primary,
    })),
    ...scene.phrases.map((item) => ({
      key: `p-${item.phrase}`,
      section: "Phrases",
      title: item.phrase,
      meta: item.usage,
      body: item.meaning,
      example: item.example,
      color: theme.accent,
    })),
    ...scene.grammarNotes.map((item) => ({
      key: `g-${item.rule}`,
      section: "Grammar",
      title: item.rule,
      meta: item.structure,
      body: item.why,
      example: item.example,
      color: theme.secondary,
    })),
  ];

  return (
    <SceneFrame theme={theme} brand={brand}>
      <div
        style={{
          height: "100%",
          display: "grid",
          gridTemplateRows: "auto auto 1fr",
          gap: isPortrait ? 28 : 20,
        }}
      >
        <div
          style={{
            color: theme.primary,
            fontSize: isPortrait ? 32 : 24,
            lineHeight: 1,
            fontWeight: 900,
          }}
        >
          {scene.title} · {scene.sentenceIndex + 1}/{scene.sentenceCount}
        </div>
        <div
          style={{
            borderRadius: 8,
            backgroundColor: theme.primary,
            color: "#020617",
            padding: isPortrait ? "28px 30px" : "20px 28px",
            fontSize: isPortrait ? 36 : 29,
            lineHeight: 1.25,
            fontWeight: 850,
            letterSpacing: 0,
            boxShadow: "0 18px 40px rgba(37, 99, 235, 0.24)",
          }}
        >
          {scene.sentence}
        </div>
        {isPortrait ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              overflow: "hidden",
            }}
          >
            {allRows.slice(0, 7).map((row, index) => {
              const start = index * 14;
              return (
                <div
                  key={row.key}
                  style={{
                    borderRadius: 8,
                    backgroundColor: theme.surface,
                    border: cardBorder,
                    borderLeft: `10px solid ${row.color}`,
                    padding: "18px 22px",
                    boxShadow: cardShadow,
                    opacity: interpolate(frame, [start, start + 18], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                    translate: interpolate(
                      frame,
                      [start, start + 26],
                      ["26px 0px", "0px 0px"],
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
                      color: row.color,
                      fontSize: 28,
                      lineHeight: 1,
                      fontWeight: 950,
                      marginBottom: 8,
                    }}
                  >
                    {row.section}: {row.title}
                  </div>
                  <div
                    style={{
                      color: theme.text,
                      fontSize: 24,
                      lineHeight: 1.2,
                      fontWeight: 700,
                    }}
                  >
                    {row.meta}
                  </div>
                  <div
                    style={{
                      color: theme.mutedText,
                      fontSize: 24,
                      lineHeight: 1.2,
                      marginTop: 7,
                    }}
                  >
                    {row.body} Example: {row.example}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 18,
              minHeight: 0,
            }}
          >
            <div>
              <div style={sectionTitleStyle(theme.primary, isPortrait)}>
                Vocabulary
              </div>
              {scene.vocabulary.slice(0, 4).map((item, index) => {
                const start = index * 12;
                return (
                  <div
                    key={item.word}
                    style={{
                      borderRadius: 8,
                      backgroundColor: theme.surface,
                      padding: "14px 16px",
                      marginBottom: 12,
                      border: cardBorder,
                      borderLeft: `8px solid ${theme.primary}`,
                      boxShadow: cardShadow,
                      opacity: interpolate(frame, [start, start + 16], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <div
                      style={{
                        color: theme.primary,
                        fontSize: 27,
                        lineHeight: 1,
                        fontWeight: 950,
                      }}
                    >
                      {item.word}
                    </div>
                    <div
                      style={{
                        color: theme.text,
                        fontSize: 18,
                        lineHeight: 1.18,
                        fontWeight: 750,
                        marginTop: 6,
                      }}
                    >
                      {item.ipa} · {item.partOfSpeech}
                    </div>
                    <div
                      style={{
                        color: theme.mutedText,
                        fontSize: 18,
                        lineHeight: 1.18,
                        marginTop: 6,
                      }}
                    >
                      {item.meaning}
                    </div>
                  </div>
                );
              })}
            </div>
            <div>
              <div style={sectionTitleStyle(theme.accent, isPortrait)}>
                Phrases
              </div>
              {(scene.phrases.length > 0
                ? scene.phrases
                : [
                    {
                      phrase: "No fixed phrase",
                      meaning: "This sentence mainly uses individual words.",
                      usage: "Focus on vocabulary and grammar here.",
                      example: scene.sentence,
                    },
                  ]
              )
                .slice(0, 3)
                .map((item, index) => {
                  const start = 24 + index * 12;
                  return (
                    <div
                      key={item.phrase}
                      style={{
                        borderRadius: 8,
                        backgroundColor: theme.surface,
                        padding: "16px 16px",
                        marginBottom: 12,
                        border: cardBorder,
                        borderLeft: `8px solid ${theme.accent}`,
                        boxShadow: cardShadow,
                        opacity: interpolate(
                          frame,
                          [start, start + 16],
                          [0, 1],
                          {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                          },
                        ),
                      }}
                    >
                      <div
                        style={{
                          color: theme.accent,
                          fontSize: 25,
                          lineHeight: 1,
                          fontWeight: 950,
                        }}
                      >
                        {item.phrase}
                      </div>
                      <div
                        style={{
                          color: theme.text,
                          fontSize: 18,
                          lineHeight: 1.2,
                          marginTop: 8,
                        }}
                      >
                        {item.meaning}
                      </div>
                      <div
                        style={{
                          color: theme.mutedText,
                          fontSize: 16,
                          lineHeight: 1.2,
                          marginTop: 8,
                          fontWeight: 700,
                        }}
                      >
                        {item.example}
                      </div>
                    </div>
                  );
                })}
            </div>
            <div>
              <div style={sectionTitleStyle(theme.secondary, isPortrait)}>
                Grammar
              </div>
              {scene.grammarNotes.slice(0, 3).map((item, index) => {
                const start = 42 + index * 12;
                return (
                  <div
                    key={item.rule}
                    style={{
                      borderRadius: 8,
                      backgroundColor: theme.surface,
                      padding: "16px 16px",
                      marginBottom: 12,
                      border: cardBorder,
                      borderLeft: `8px solid ${theme.secondary}`,
                      boxShadow: cardShadow,
                      opacity: interpolate(frame, [start, start + 16], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <div
                      style={{
                        color: theme.secondary,
                        fontSize: 25,
                        lineHeight: 1,
                        fontWeight: 950,
                      }}
                    >
                      {item.rule}
                    </div>
                    <div
                      style={{
                        color: theme.text,
                        fontSize: 18,
                        lineHeight: 1.18,
                        fontWeight: 750,
                        marginTop: 8,
                      }}
                    >
                      {item.structure}
                    </div>
                    <div
                      style={{
                        color: theme.mutedText,
                        fontSize: 18,
                        lineHeight: 1.18,
                        marginTop: 8,
                      }}
                    >
                      {item.why}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </SceneFrame>
  );
};
