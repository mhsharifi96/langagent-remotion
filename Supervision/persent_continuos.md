# Present Continuous Video Object

Copy this object into `src/video/data/projects.ts` when you are ready to add the
new video to the Remotion registry.

```ts
const presentContinuousLesson: ProjectVideo = {
  id: "present-continuous-tense",
  projectId: "english-lessons",
  title: "Present Continuous Tense",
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
      title: "Present Continuous Tense",
      subtitle: "Actions happening now and temporary situations.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام بچه‌ها! به LangAgent.ir خیلی خوش اومدید. امروز قراره با هم زمان حال استمراری یا همون Present Continuous رو یاد بگیریم. این زمان رو وقتایی استفاده می‌کنیم که یه کاری دقیقاً همین الان داره انجام میشه.",
      audioSrc: "audio/present-continuous/intro.mp3",
    },
    {
      id: "uses",
      type: "tutorial-cards",
      durationInFrames: 540,
      title: "When do we use it?",
      voiceover:
        "خب، کِی از این زمان استفاده می‌کنیم؟ علاوه بر کارهایی که همین الان در حال انجامن، برای موقعیت‌های موقتی، تغییراتی که دارن اتفاق می‌افتن و حتی برنامه‌های قطعی تو آینده نزدیک هم کاربرد داره. به مثال‌ها خوب دقت کنید.",
      audioSrc: "audio/present-continuous/uses.mp3",
      cards: [
        {
          label: "Now",
          example: "I am studying English now.",
        },
        {
          label: "Temporary",
          example: "She is living in London this month.",
        },
        {
          label: "Changing situations",
          example: "The weather is getting colder.",
        },
        {
          label: "Future plans",
          example: "We are meeting Ali tonight.",
        },
      ],
    },
    {
      id: "structure",
      type: "formula-examples",
      durationInFrames: 510,
      title: "Sentence structure",
      formula: "Subject + am / is / are + Verb-ing",
      note: "Use am, is, or are before the -ing verb.",
      voiceover:
        "ساختار این جملات چطوریه؟ خیلی راحته! اول فاعل رو میاریم، بعد فعل کمکی am، is یا are، و در آخر هم به فعل اصلیمون یه ing اضافه می‌کنیم. مثلاً می‌گیم: I am working.",
      audioSrc: "audio/present-continuous/structure.mp3",
      examples: [
        "I am working.",
        "You are studying.",
        "She is reading.",
        "They are playing.",
      ],
    },
    {
      id: "am-is-are-rule",
      type: "formula-examples",
      durationInFrames: 480,
      title: "Am / Is / Are rule",
      formula: "I am | He / She / It is | You / We / They are",
      note: "Choose the correct be verb for the subject.",
      voiceover:
        "یادتون نره که برای ضمیر I همیشه از am، برای سوم شخص مفرد یعنی He, She و It از is، و برای You, We و They حتماً از are استفاده می‌کنیم.",
      audioSrc: "audio/present-continuous/am-is-are-rule.mp3",
      examples: [
        "I am learning.",
        "He is sleeping.",
        "We are watching TV.",
        "They are cooking.",
      ],
    },
    {
      id: "negative-sentences",
      type: "negative-formulas",
      durationInFrames: 570,
      title: "Negative sentences",
      voiceover:
        "برای منفی کردن جملات کافیه فقط کلمه not رو بعد از افعال کمکی am، is یا are بیاریم. حواستون باشه که فعل اصلی همچنان همون ing خودش رو نگه می‌داره!",
      audioSrc: "audio/present-continuous/negative-sentences.mp3",
      formulas: [
        "Subject + am / is / are + not + Verb-ing",
        "I am not | He is not | They are not",
      ],
      examples: [
        "I am not sleeping.",
        "She is not working.",
        "They are not playing.",
        "We are not watching TV.",
      ],
    },
    {
      id: "questions",
      type: "question-formulas",
      durationInFrames: 540,
      title: "Questions",
      voiceover:
        "سوالی کردنش هم کاری نداره! فقط باید افعال کمکی am، is یا are رو بیاریم اول جمله، یعنی قبل از فاعل. به همین سادگی!",
      audioSrc: "audio/present-continuous/questions.mp3",
      formulas: [
        "Am / Is / Are + subject + Verb-ing?",
        "Am I...? | Is she...? | Are they...?",
      ],
      examples: [
        "Are you listening?",
        "Is she studying?",
        "Are they coming?",
        "Am I speaking clearly?",
      ],
    },
    {
      id: "spelling-rules",
      type: "tutorial-cards",
      durationInFrames: 540,
      title: "Verb + ing spelling",
      voiceover:
        "اضافه کردن ing معمولاً ساده‌ست، اما تو املا یه سری نکات هست. مثلاً گاهی اوقات e آخر فعل حذف میشه، یا حرف آخرش دو بار تکرار میشه. لطفاً این تغییرات رو تو مثال‌ها با دقت ببینید.",
      audioSrc: "audio/present-continuous/spelling-rules.mp3",
      cards: [
        {
          label: "Most verbs",
          example: "work -> working",
        },
        {
          label: "Drop final e",
          example: "write -> writing",
        },
        {
          label: "Double final letter",
          example: "run -> running",
        },
        {
          label: "ie becomes y",
          example: "lie -> lying",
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
        "حالا وقت یه تمرین کوتاهه! به نظرتون کدوم یکی از این دو تا جمله درسته؟ ... بله، دقیقاً! جواب درست گزینه دومه: She is studying English. چون برای she حتماً باید از is استفاده کنیم و فعلمون هم باید ing داشته باشه.",
      audioSrc: "audio/present-continuous/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "She studying English.",
        },
        {
          label: "B",
          text: "She is studying English.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 420,
      title: "Present Continuous Summary",
      voiceover:
        "خسته نباشید، عالی بودید! حالا دیگه زمان حال استمراری رو کامل یاد گرفتید. مثلاً یادتون باشه ساختار اصلیمون am، is یا are به اضافه فعل ing دار هست. لطفاً به مثال‌ها دقت کنید و این نکات پایانی رو حتماً مرور کنید.",
      audioSrc: "audio/present-continuous/summary.mp3",
      points: [
        "Present Continuous = actions happening now",
        "Structure -> am / is / are + verb-ing",
        "Negative -> am / is / are + not",
        "Question -> am / is / are at the beginning",
        "Examples -> I am working. She is studying.",
      ],
    },
  ],
};
```

To register it later, add it to the English lessons project:

```ts
{
  id: "english-lessons",
  name: "English Lessons",
  videos: [simplePresentTenseLesson, presentContinuousLesson],
}
```
