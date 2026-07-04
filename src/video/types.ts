export type VideoFormat = {
  readonly width: number;
  readonly height: number;
  readonly fps: number;
};

export type Theme = {
  readonly background: string;
  readonly surface: string;
  readonly primary: string;
  readonly secondary: string;
  readonly accent: string;
  readonly text: string;
  readonly mutedText: string;
};

export type BaseScene = {
  readonly id: string;
  readonly durationInFrames: number;
  readonly voiceover?: string;
  readonly audioSrc?: string;
  readonly audioOffsetInFrames?: number;
};

export type HeroScene = BaseScene & {
  readonly type: "hero";
  readonly eyebrow?: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly logoSrc?: string;
  readonly logoLabel?: string;
};

export type FeatureListScene = BaseScene & {
  readonly type: "feature-list";
  readonly title: string;
  readonly features: readonly {
    readonly label: string;
    readonly description: string;
  }[];
};

export type SplitMessageScene = BaseScene & {
  readonly type: "split-message";
  readonly title: string;
  readonly leftTitle: string;
  readonly leftBody: string;
  readonly rightTitle: string;
  readonly rightBody: string;
};

export type OutroScene = BaseScene & {
  readonly type: "outro";
  readonly title: string;
  readonly cta?: string;
};

export type TutorialCardsScene = BaseScene & {
  readonly type: "tutorial-cards";
  readonly title: string;
  readonly cards: readonly {
    readonly label: string;
    readonly example: string;
  }[];
};

export type FormulaExamplesScene = BaseScene & {
  readonly type: "formula-examples";
  readonly title: string;
  readonly formula: string;
  readonly note?: string;
  readonly examples: readonly string[];
};

export type NegativeFormulaScene = BaseScene & {
  readonly type: "negative-formulas";
  readonly title: string;
  readonly formulas: readonly string[];
  readonly examples: readonly string[];
};

export type QuestionFormulaScene = BaseScene & {
  readonly type: "question-formulas";
  readonly title: string;
  readonly formulas: readonly string[];
  readonly examples: readonly string[];
};

export type PracticeScene = BaseScene & {
  readonly type: "practice";
  readonly title: string;
  readonly question: string;
  readonly choices: readonly {
    readonly label: string;
    readonly text: string;
    readonly correct?: boolean;
  }[];
  readonly revealAtFrame: number;
};

export type SummaryScene = BaseScene & {
  readonly type: "summary";
  readonly title: string;
  readonly points: readonly string[];
};

export type VideoScene =
  | HeroScene
  | FeatureListScene
  | SplitMessageScene
  | OutroScene
  | TutorialCardsScene
  | FormulaExamplesScene
  | NegativeFormulaScene
  | QuestionFormulaScene
  | PracticeScene
  | SummaryScene;

export type ProjectVideo = {
  readonly id: string;
  readonly projectId: string;
  readonly title: string;
  readonly description?: string;
  readonly format: VideoFormat;
  readonly theme: Theme;
  readonly brand?: {
    readonly logoSrc: string;
    readonly label: string;
  };
  readonly scenes: readonly VideoScene[];
};

export type Project = {
  readonly id: string;
  readonly name: string;
  readonly videos: readonly ProjectVideo[];
};

export type VideoCompositionProps = {
  readonly videoId: string;
};
