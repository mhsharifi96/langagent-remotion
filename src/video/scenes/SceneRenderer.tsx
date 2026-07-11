import type { ProjectVideo, Theme, VideoScene } from "../types";
import { FeatureListScene } from "./FeatureListScene";
import { FormulaExamplesScene } from "./FormulaExamplesScene";
import { FormulaListScene } from "./FormulaListScene";
import { HeroScene } from "./HeroScene";
import { OutroScene } from "./OutroScene";
import { PassageEndingScene } from "./PassageEndingScene";
import { PassageReadingScene } from "./PassageReadingScene";
import { PassageTitleScene } from "./PassageTitleScene";
import { PracticeScene } from "./PracticeScene";
import { PronunciationTipsScene } from "./PronunciationTipsScene";
import { QuickReviewScene } from "./QuickReviewScene";
import { SentenceExplanationScene } from "./SentenceExplanationScene";
import { SplitMessageScene } from "./SplitMessageScene";
import { SummaryScene } from "./SummaryScene";
import { TutorialCardsScene } from "./TutorialCardsScene";

type SceneRendererProps = {
  readonly scene: VideoScene;
  readonly theme: Theme;
  readonly brand?: ProjectVideo["brand"];
};

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  scene,
  theme,
  brand,
}) => {
  switch (scene.type) {
    case "hero":
      return <HeroScene scene={scene} theme={theme} brand={brand} />;
    case "feature-list":
      return <FeatureListScene scene={scene} theme={theme} brand={brand} />;
    case "split-message":
      return <SplitMessageScene scene={scene} theme={theme} brand={brand} />;
    case "outro":
      return <OutroScene scene={scene} theme={theme} brand={brand} />;
    case "tutorial-cards":
      return <TutorialCardsScene scene={scene} theme={theme} brand={brand} />;
    case "formula-examples":
      return <FormulaExamplesScene scene={scene} theme={theme} brand={brand} />;
    case "negative-formulas":
    case "question-formulas":
      return <FormulaListScene scene={scene} theme={theme} brand={brand} />;
    case "practice":
      return <PracticeScene scene={scene} theme={theme} brand={brand} />;
    case "summary":
      return <SummaryScene scene={scene} theme={theme} brand={brand} />;
    case "passage-title":
      return <PassageTitleScene scene={scene} theme={theme} brand={brand} />;
    case "passage-reading":
      return <PassageReadingScene scene={scene} theme={theme} brand={brand} />;
    case "sentence-explanation":
      return (
        <SentenceExplanationScene scene={scene} theme={theme} brand={brand} />
      );
    case "pronunciation-tips":
      return (
        <PronunciationTipsScene scene={scene} theme={theme} brand={brand} />
      );
    case "quick-review":
      return <QuickReviewScene scene={scene} theme={theme} brand={brand} />;
    case "passage-ending":
      return <PassageEndingScene scene={scene} theme={theme} brand={brand} />;
  }
};
