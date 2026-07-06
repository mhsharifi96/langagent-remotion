# Past Continuous Video Object

Create `src/video/data/videos/past-continuous-tense.ts` with this content when
you are ready to add the new video to the Remotion registry.

```ts
import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

export const pastContinuousLesson: ProjectVideo = {
  id: "past-continuous-tense",
  projectId: "english-lessons",
  title: "Past Continuous Tense",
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
      durationInFrames: 300,
      eyebrow: "Learn English Smarter",
      title: "Past Continuous Tense",
      subtitle: "Actions that were happening at a specific time in the past.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام بچه‌ها! به LangAgent.ir خوش اومدید. من اینجام تا امروز با هم زمان گذشته استمراری یا Past Continuous رو یاد بگیریم. این زمان برای کارهایی استفاده میشه که دقیقاً تو یه لحظه مشخص تو گذشته، در حال انجام بودن و یه مدتی طول کشیدن.",
      audioSrc: "audio/past-continuous/intro.mp3",
    },
    {
      id: "uses",
      type: "tutorial-cards",
      durationInFrames: 570,
      title: "When do we use it?",
      voiceover:
        "کِی از این زمان استفاده می‌کنیم؟ به کارت‌ها دقت کنید. کارت اول یه لحظه مشخص رو میگه: ساعت ۸ داشتم درس می‌خوندم. کارت دوم برای کاریه که وسطش قطع شده: داشت آشپزی می‌کرد که زنگ زدم. کارت سوم دو تا کار همزمانه: اونا داشتن حرف می‌زدن در حالی که من کار می‌کردم. و کارت آخر برای فضاسازی تو داستان‌هاست.",
      audioSrc: "audio/past-continuous/uses.mp3",
      cards: [
        {
          label: "Past moment",
          example: "I was studying at 8 PM.",
        },
        {
          label: "Interrupted action",
          example: "She was cooking when I called.",
        },
        {
          label: "Two actions",
          example: "They were talking while I was working.",
        },
        {
          label: "Story background",
          example: "It was raining, and people were running.",
        },
      ],
    },
    {
      id: "structure",
      type: "formula-examples",
      durationInFrames: 510,
      title: "Sentence structure",
      formula: "Subject + was / were + Verb-ing",
      note: "Use was or were before the -ing verb.",
      voiceover:
        "ساختارش خیلی شبیه حال استمراریه، ولی اینجا به جای am و is و are، از was و were استفاده می‌کنیم. به مثال‌ها نگاه کنید: اول فاعل، بعد was یا were و در آخر فعل با ing. مثلاً می‌گیم: I was studying.",
      audioSrc: "audio/past-continuous/structure.mp3",
      examples: [
        "I was studying.",
        "She was reading.",
        "We were watching TV.",
        "They were playing football.",
      ],
    },
    {
      id: "was-were-rule",
      type: "formula-examples",
      durationInFrames: 480,
      title: "Was / Were rule",
      formula: "I / He / She / It was | You / We / They were",
      note: "Choose was or were based on the subject.",
      voiceover:
        "اما کجا was بیاریم کجا were؟ قانونش تو تصویر هست: برای I, He, She و It همیشه از was استفاده می‌کنیم و برای You, We و They از were. تو مثال‌ها می‌بینید که فعل اصلی هم همیشه ing خودش رو حفظ می‌کنه.",
      audioSrc: "audio/past-continuous/was-were-rule.mp3",
      examples: [
        "I was learning.",
        "He was sleeping.",
        "You were listening.",
        "They were cooking.",
      ],
    },
    {
      id: "interrupted-actions",
      type: "tutorial-cards",
      durationInFrames: 570,
      title: "Interrupted actions",
      voiceover:
        "یکی از کاربردهای مهمش وقتیه که یه کار طولانی با یه اتفاق کوتاه قطع میشه. به کارت‌ها دقت کنید: کار طولانی تو گذشته استمراری میاد مثل I was sleeping (داشتم می‌خوابیدم)، و اتفاق کوتاه تو گذشته ساده‌ست مثل when the phone rang (که تلفن زنگ زد). جمله کاملشون رو تو کارت سوم ببینید.",
      audioSrc: "audio/past-continuous/interrupted-actions.mp3",
      cards: [
        {
          label: "Long action",
          example: "I was sleeping...",
        },
        {
          label: "Short action",
          example: "...when the phone rang.",
        },
        {
          label: "Full sentence",
          example: "I was sleeping when the phone rang.",
        },
        {
          label: "Another example",
          example: "She was driving when it started to rain.",
        },
      ],
    },
    {
      id: "while-and-when",
      type: "split-message",
      durationInFrames: 420,
      title: "While and when",
      leftTitle: "While",
      leftBody: "Use while with a longer action.\nWhile I was studying...",
      rightTitle: "When",
      rightBody: "Use when before a shorter event.\n...when Ali arrived.",
      voiceover:
        "این دو تا کلمه خیلی مهمن! به دو سمت تصویر نگاه کنید. کلمه while معمولاً قبل از کار طولانی میاد، مثل while I was studying یعنی در حالی که داشتم درس می‌خوندم. اما when قبل از اون اتفاق کوتاه و ناگهانی میاد، مثل when Ali arrived یعنی وقتی علی رسید.",
      audioSrc: "audio/past-continuous/while-and-when.mp3",
    },
    {
      id: "negative-sentences",
      type: "negative-formulas",
      durationInFrames: 570,
      title: "Negative sentences",
      voiceover:
        "منفی کردنش خیلی راحته. فقط یه not بعد از was یا were اضافه می‌کنیم که مخفف میشن wasn't و weren't. به مثال‌ها دقت کنید: I was not sleeping. نکته مهم اینه که فعل ing دارمون اصلاً تغییری نمی‌کنه.",
      audioSrc: "audio/past-continuous/negative-sentences.mp3",
      formulas: [
        "Subject + was / were + not + Verb-ing",
        "was not = wasn't | were not = weren't",
      ],
      examples: [
        "I was not sleeping.",
        "She wasn't working.",
        "They were not playing.",
        "We weren't watching TV.",
      ],
    },
    {
      id: "questions",
      type: "question-formulas",
      durationInFrames: 540,
      title: "Questions",
      voiceover:
        "برای سوالی کردن، همون‌طور که تو فرمول می‌بینید، was یا were رو میاریم اول جمله. مثلاً تو مثال اول می‌پرسیم: Were you studying? یعنی آیا داشتی درس می‌خوندی؟ به بقیه مثال‌ها هم خوب دقت کنید.",
      audioSrc: "audio/past-continuous/questions.mp3",
      formulas: [
        "Was / Were + subject + Verb-ing?",
        "Question word + was / were + subject + Verb-ing?",
      ],
      examples: [
        "Were you studying?",
        "Was she cooking?",
        "What were they doing?",
        "Where was he going?",
      ],
    },
    {
      id: "time-expressions",
      type: "tutorial-cards",
      durationInFrames: 510,
      title: "Past Continuous clues",
      voiceover:
        "این کلمه‌ها نشانه‌های گذشته استمراری هستن. به کارت‌ها نگاه کنید: at 8 PM یعنی تو یه ساعت مشخص، یا all night یعنی تمام طول شب. کلمه‌های while و when هم که گفتیم رفیق‌های فابریک این زمان هستن!",
      audioSrc: "audio/past-continuous/time-expressions.mp3",
      cards: [
        {
          label: "At a time",
          example: "at 8 PM yesterday",
        },
        {
          label: "All night",
          example: "We were studying all night.",
        },
        {
          label: "While",
          example: "while I was walking",
        },
        {
          label: "When",
          example: "when the bell rang",
        },
      ],
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 330,
      title: "Quick practice",
      question: "Choose the correct sentence:",
      revealAtFrame: 60,
      voiceover:
        "وقت تمرینه! به نظرتون کدوم جمله درسته؟ ... آفرین، گزینه دوم. اما چرا؟ چون فاعل ما She هست و برای She حتماً باید از was استفاده کنیم، نه were. پس میشه She was watching TV.",
      audioSrc: "audio/past-continuous/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "She were watching TV when I called.",
        },
        {
          label: "B",
          text: "She was watching TV when I called.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 420,
      title: "Past Continuous Summary",
      voiceover:
        "خسته نباشید! پس یادتون نره: گذشته استمراری برای کاریه که تو گذشته در جریون بوده. ساختارش was/were به اضافه فعل ing داره. حتماً این نکات روی صفحه رو بخونید و مرور کنید.",
      audioSrc: "audio/past-continuous/summary.mp3",
      points: [
        "Past Continuous = action in progress in the past",
        "Structure -> was / were + verb-ing",
        "I / He / She / It -> was",
        "You / We / They -> were",
        "Use it with while, when, and past time clues",
      ],
    },
    {
      id: "outro",
      type: "hero",
      durationInFrames: 240,
      eyebrow: "AI Language Learning",
      title: "LangAgent.ir",
      subtitle: "Learn English Like a Pro",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "یادگیری زبان با هوش مصنوعی. حرفه‌ای زبان رو یاد بگیر! به سایت LangAgent.ir مراجعه کنید و حرفه‌ای بیاموزید.",
      audioSrc: "audio/past-continuous/outro.mp3",
    },
  ],
};
```

To register it later, import it in `src/video/data/projects.ts`:

```ts
import { pastContinuousLesson } from "./videos/past-continuous-tense";
```

Then add it to the English lessons project:

```ts
{
  id: "english-lessons",
  name: "English Lessons",
  videos: [
    simplePresentTenseLesson,
    presentContinuousLesson,
    simplePresentVsContinuousLesson,
    pastSimpleLesson,
    pastContinuousLesson,
  ],
}
```
