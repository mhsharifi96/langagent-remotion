import type { Project, ProjectVideo } from "../types";
import { langAgentOverview } from "./videos/langagent-overview";
import { pastContinuousLesson } from "./videos/past-continuous-tense";
import { pastSimpleLesson } from "./videos/past-simple-tense";
import { presentContinuousLesson } from "./videos/present-continuous-tense";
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
      presentPerfectLesson,
    ],
  },
];

export const videos: readonly ProjectVideo[] = projects.flatMap(
  (project) => project.videos,
);
