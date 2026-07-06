# Past Simple Video Object

Copy this object into `src/video/data/projects.ts` when you are ready to add the
new video to the Remotion registry.

```ts
const pastSimpleLesson: ProjectVideo = {
  id: "past-simple-tense",
  projectId: "english-lessons",
  title: "Past Simple Tense",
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
      title: "Past Simple Tense",
      subtitle: "Finished actions and events in the past.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام بچه‌ها! به LangAgent.ir خوش اومدید. امروز قراره زمان گذشته ساده یا Past Simple رو یاد بگیریم. این زمان برای کارهاییه که تو گذشته شروع شدن و همونجا هم تموم شدن.",
      audioSrc: "audio/past-simple/intro.mp3",
    },
    {
      id: "uses",
      type: "tutorial-cards",
      durationInFrames: 540,
      title: "When do we use it?",
      voiceover:
        "کِی از این زمان استفاده می‌کنیم؟ لطفاً به کارت‌ها نگاه کنید. کارت اول یه کار کاملاً تموم‌شده رو نشون میده: I watched a movie yesterday. کارت‌های بعدی هم نشون میدن که از این زمان برای اتفاقات گذشته، عادت‌های قدیمی مثل We played football و ترتیب اتفاقات تو داستان‌ها استفاده میشه.",
      audioSrc: "audio/past-simple/uses.mp3",
      cards: [
        {
          label: "Finished actions",
          example: "I watched a movie yesterday.",
        },
        {
          label: "Past events",
          example: "She visited Paris last year.",
        },
        {
          label: "Past habits",
          example: "We played football every Friday.",
        },
        {
          label: "Story order",
          example: "He opened the door and walked in.",
        },
      ],
    },
    {
      id: "structure",
      type: "formula-examples",
      durationInFrames: 510,
      title: "Sentence structure",
      formula: "Subject + past verb + object",
      note: "Use the past form of the main verb.",
      voiceover:
        "ساختارش چطوریه؟ فاعل به علاوه شکل گذشته فعل. تو مثال‌های تصویر دقت کنید؛ برای مثال تو جمله I worked yesterday، فعل work با گرفتن ed تبدیل به گذشته شده. بقیه مثال‌ها هم به همین شکل هستن.",
      audioSrc: "audio/past-simple/structure.mp3",
      examples: [
        "I worked yesterday.",
        "She cleaned her room.",
        "They visited their grandparents.",
        "He bought a new phone.",
      ],
    },
    {
      id: "regular-verbs",
      type: "tutorial-cards",
      durationInFrames: 510,
      title: "Regular verbs",
      voiceover:
        "برای فعل‌های باقاعده، به کارت‌ها دقت کنید: تو کارت اول می‌بینید بیشتر فعل‌ها فقط ed می‌گیرن. اما کارت دوم میگه اگه فعلی آخرش e داشت، فقط d می‌گیره مثل lived. و طبق کارت سوم اگه آخر فعل y بود، y حذف میشه و ied می‌گیره مثل studied.",
      audioSrc: "audio/past-simple/regular-verbs.mp3",
      cards: [
        {
          label: "Most verbs",
          example: "work -> worked",
        },
        {
          label: "Ends with e",
          example: "live -> lived",
        },
        {
          label: "Consonant + y",
          example: "study -> studied",
        },
        {
          label: "Short verbs",
          example: "stop -> stopped",
        },
      ],
    },
    {
      id: "irregular-verbs",
      type: "formula-examples",
      durationInFrames: 510,
      title: "Irregular verbs",
      formula: "No -ed rule: learn the past form",
      note: "Irregular verbs change in different ways.",
      voiceover:
        "اما فعل‌های بی‌قاعده ed نمی‌گیرن و کلاً شکلشون عوض میشه! تو این مثال‌ها می‌بینید که رفتن یا go میشه went، و خریدن یا buy میشه bought. این تغییرات رو باید حفظ کنید.",
      audioSrc: "audio/past-simple/irregular-verbs.mp3",
      examples: [
        "go -> went",
        "see -> saw",
        "buy -> bought",
        "eat -> ate",
      ],
    },
    {
      id: "negative-sentences",
      type: "negative-formulas",
      durationInFrames: 570,
      title: "Negative sentences",
      voiceover:
        "برای منفی کردن، خیلی راحت did not یا مخفف اون یعنی didn't رو قبل از فعل میاریم. به مثال‌ها دقت کنید، نکته طلایی اینه که فعل برمی‌گرده به حالت ساده! تو مثال دوم نمی‌گیم didn't went، درستش اینه: didn't go.",
      audioSrc: "audio/past-simple/negative-sentences.mp3",
      formulas: [
        "Subject + did not + base verb",
        "did not = didn't",
      ],
      examples: [
        "I did not watch TV.",
        "She didn't go to school.",
        "They did not play football.",
        "He didn't buy a car.",
      ],
    },
    {
      id: "questions",
      type: "question-formulas",
      durationInFrames: 540,
      title: "Questions",
      voiceover:
        "سوالی کردنش هم کاری نداره. کلمه did میاد اول جمله. باز هم تو مثال‌ها می‌بینید که فعل ساده استفاده شده. مثلاً مثال اول: Did you study English? یعنی آیا انگلیسی خوندی؟",
      audioSrc: "audio/past-simple/questions.mp3",
      formulas: [
        "Did + subject + base verb?",
        "Question word + did + subject + base verb?",
      ],
      examples: [
        "Did you study English?",
        "Did she call you?",
        "Where did they go?",
        "What did he buy?",
      ],
    },
    {
      id: "time-expressions",
      type: "tutorial-cards",
      durationInFrames: 510,
      title: "Past time expressions",
      voiceover:
        "کلمه‌های زمانی خیلی بهمون کمک می‌کنن. به کارت‌ها نگاه کنید: yesterday به معنی دیروز، last night یعنی دیشب، و last year یعنی سال گذشته. کارت آخر هم کلمه ago رو نشون میده؛ مثلاً She left two hours ago یعنی اون دو ساعت پیش رفت.",
      audioSrc: "audio/past-simple/time-expressions.mp3",
      cards: [
        {
          label: "Yesterday",
          example: "I finished it yesterday.",
        },
        {
          label: "Last night",
          example: "We watched a film last night.",
        },
        {
          label: "Last year",
          example: "They moved here last year.",
        },
        {
          label: "Ago",
          example: "She left two hours ago.",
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
        "حالا یه تمرین سریع! به نظرتون کدوم جمله درسته؟ ... بله، دقیقاً گزینه دوم: She did not go to school. چون بعد از did not فعل حتماً باید ساده بیاد.",
      audioSrc: "audio/past-simple/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "She did not went to school.",
        },
        {
          label: "B",
          text: "She did not go to school.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 420,
      title: "Past Simple Summary",
      voiceover:
        "عالی بود! پس یادتون باشه: گذشته ساده برای کارهای تموم‌شده‌ست، فعل‌های باقاعده ed می‌گیرن، و برای سوالی و منفی از did استفاده می‌کنیم. حتماً این نکات رو مرور کنید.",
      audioSrc: "audio/past-simple/summary.mp3",
      points: [
        "Past Simple = finished actions in the past",
        "Regular verbs -> verb + ed",
        "Irregular verbs -> special past forms",
        "Negative -> did not + base verb",
        "Question -> Did + subject + base verb?",
      ],
    },
    {
      id: "outro",
      type: "outro",
      durationInFrames: 240,
      eyebrow: "AI Language Learning",
      title: "LangAgent.ir",
      subtitle: "Learn English Like a Pro",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "یادگیری زبان با هوش مصنوعی. حرفه‌ای زبان رو یاد بگیر! به سایت LangAgent.ir مراجعه کنید و حرفه‌ای بیاموزید.",
      audioSrc: "audio/past-simple/outro.mp3",
    },
  ],
};
```

To register it later, add it to the English lessons project:

```ts
{
  id: "english-lessons",
  name: "English Lessons",
  videos: [
    simplePresentTenseLesson,
    presentContinuousLesson,
    simplePresentVsContinuousLesson,
    pastSimpleLesson,
  ],
}
```
