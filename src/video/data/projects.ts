import type { Project, ProjectVideo } from "../types";
import { allTensesFastReviewLesson } from "./videos/all-tenses-fast-review";
import { conditionalsGrammarLesson } from "./videos/conditionals-grammar";
import { englishPassageDemoLesson } from "./videos/english-passage-demo";
import { langAgentOverview } from "./videos/langagent-overview";
import { modalVerbsGoingToUsedToLesson } from "./videos/modal-verbs-going-to-used-to";
import { passiveVoiceAllTensesLesson } from "./videos/passive-voice-all-tenses";
import { pastContinuousLesson } from "./videos/past-continuous-tense";
import { pastPerfectComparisonLesson } from "./videos/past-perfect-vs-past-perfect-continuous-vs-past-simple";
import { pastSimpleLesson } from "./videos/past-simple-tense";
import { presentContinuousLesson } from "./videos/present-continuous-tense";
import { presentPerfectContinuousLesson } from "./videos/present-perfect-continuous-tense";
import { presentPerfectLesson } from "./videos/present-perfect-tense";
import { simplePresentTenseLesson } from "./videos/simple-present-tense";
import { simplePresentVsContinuousLesson } from "./videos/simple-present-vs-present-continuous";

export const projects: readonly Project[] = [
  {
    id: "langagent",
    name: "LangAgent",
    videos: [langAgentOverview],
  },
  {
    id: "english-lessons",
    name: "English Lessons",
    videos: [
      simplePresentTenseLesson,
      presentContinuousLesson,
      simplePresentVsContinuousLesson,
      pastSimpleLesson,
      pastContinuousLesson,
      pastPerfectComparisonLesson,
      presentPerfectLesson,
      presentPerfectContinuousLesson,
      modalVerbsGoingToUsedToLesson,
      allTensesFastReviewLesson,
      conditionalsGrammarLesson,
      passiveVoiceAllTensesLesson,
    ],
  },
  {
    id: "english-passage-lessons",
    name: "English Passage Lessons",
    videos: [englishPassageDemoLesson],
  },
];

export const videos: readonly ProjectVideo[] = projects.flatMap(
  (project) => project.videos,
);
