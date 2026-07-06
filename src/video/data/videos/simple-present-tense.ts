import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

export const simplePresentTenseLesson: ProjectVideo = {
  id: "simple-present-tense",
  projectId: "english-lessons",
  title: "Simple Present Tense",
  description: "Beginner-friendly English grammar tutorial.",
  format: landscapeFormat,
  theme: englishLessonTheme,
  brand: {
    logoSrc: "512-512.png",
    label: "LangAgent.ir",
  },
  scenes: [
    {
      id: "intro",
      type: "hero",
      durationInFrames: 270,
      eyebrow: "Learn English Smarter",
      title: "Simple Present Tense",
      subtitle: "Habits, routines, facts, and general truths.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام! به LangAgent.ir خوش اومدید. امروز می‌خوایم زمان حال ساده یا همون Simple Present رو یاد بگیریم. این زمان برای صحبت درباره عادت‌ها، کارهای روزمره و حقایق کلی استفاده میشه.",
      audioSrc: "audio/simple-present/intro.mp3",
    },
    {
      id: "uses",
      type: "tutorial-cards",
      durationInFrames: 540,
      title: "When do we use it?",
      voiceover:
        "خب، کِی از زمان حال ساده استفاده می‌کنیم؟ وقتی می‌خوایم درباره عادت‌ها، کارهای روتین و روزمره و حقایق علمی یا همیشگی صحبت کنیم.",
      audioSrc: "audio/simple-present/uses.mp3",
      cards: [
        {
          label: "Habits",
          example: "I drink coffee every morning.",
        },
        {
          label: "Routines",
          example: "She goes to school at 8.",
        },
        {
          label: "Facts",
          example: "Water boils at 100°C.",
        },
        {
          label: "General truths",
          example: "The sun rises in the east.",
        },
      ],
    },
    {
      id: "base-structure",
      type: "formula-examples",
      durationInFrames: 480,
      title: "Sentence structure",
      formula: "Subject + Verb + Object",
      note: "For I, you, we, and they, use the base verb.",
      voiceover:
        "ساختار جملات چطوریه؟ خیلی ساده‌ست! برای ضمایر من، تو، ما و آن‌ها یعنی I, you, we و they فقط کافیه از شکل ساده فعل استفاده کنیم.",
      audioSrc: "audio/simple-present/base-structure.mp3",
      examples: [
        "I play football.",
        "You study English.",
        "We live in London.",
        "They work every day.",
      ],
    },
    {
      id: "third-person-rule",
      type: "formula-examples",
      durationInFrames: 450,
      title: "He / She / It rule",
      formula: "He / She / It + Verb + s/es",
      note: "Add s or es to the verb.",
      voiceover:
        "اما یه قانون مهم برای سوم شخص مفرد یعنی He, She و It داریم! برای این ضمایر، باید به آخر فعل یه s یا es اضافه کنیم.",
      audioSrc: "audio/simple-present/third-person-rule.mp3",
      examples: [
        "He plays football.",
        "She studies English.",
        "It rains a lot.",
      ],
    },
    {
      id: "negative-sentences",
      type: "negative-formulas",
      durationInFrames: 600,
      title: "Negative sentences",
      voiceover:
        "برای منفی کردن جملات، از do not و does not استفاده می‌کنیم. یادتون باشه، وقتی does not میاد، اون s یا es از آخر فعل اصلی حذف میشه و فعل به حالت ساده برمی‌گرده.",
      audioSrc: "audio/simple-present/negative-sentences.mp3",
      formulas: [
        "I / You / We / They + do not + verb",
        "He / She / It + does not + verb",
      ],
      examples: [
        "I do not like tea.",
        "They do not work on Sunday.",
        "She does not play tennis.",
        "He does not eat meat.",
      ],
    },
    {
      id: "questions",
      type: "question-formulas",
      durationInFrames: 540,
      title: "Questions",
      voiceover:
        "سوالی کردن هم خیلی راحته. فقط کافیه do یا does رو بیاریم اول جمله، و قبل از فاعل قرار بدیم.",
      audioSrc: "audio/simple-present/questions.mp3",
      formulas: [
        "Do + I / you / we / they + verb?",
        "Does + he / she / it + verb?",
      ],
      examples: [
        "Do you speak English?",
        "Do they live here?",
        "Does she like music?",
        "Does he work today?",
      ],
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 300,
      title: "Quick practice",
      question: "Choose the correct sentence:",
      revealAtFrame: 60,
      voiceover:
        "حالا یه تمرین کوتاه! به نظرتون کدوم جمله درسته؟ ... بله، جواب درست گزینه دومه: She plays football. چون برای she حتماً باید s سوم شخص بیاریم.",
      audioSrc: "audio/simple-present/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "She play football.",
        },
        {
          label: "B",
          text: "She plays football.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 420,
      title: "Simple Present Summary",
      voiceover:
        "عالی بود خسته نباشید! حالا دیگه شما زمان حال ساده و کاربردهاش رو به خوبی یاد گرفتید. این نکات رو حتماً مرور کنید.",
      audioSrc: "audio/simple-present/summary.mp3",
      points: [
        "Simple Present = habits, routines, facts",
        "I / You / We / They -> base verb",
        "He / She / It -> verb + s/es",
        "Negative -> do not / does not",
        "Question -> do / does",
      ],
    },
  ],
};
