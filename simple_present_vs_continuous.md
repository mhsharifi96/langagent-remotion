# Simple Present vs Present Continuous Video Object

Copy this object into `src/video/data/projects.ts` when you are ready to add the
new video to the Remotion registry.

```ts
const simplePresentVsContinuousLesson: ProjectVideo = {
  id: "simple-present-vs-present-continuous",
  projectId: "english-lessons",
  title: "Comparison of the Simple Present and the Present Continuous Tense",
  description: "Beginner-friendly English grammar comparison lesson.",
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
      title: "Simple Present vs Present Continuous",
      subtitle: "Compare habits and routines with actions happening now.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام بچه‌ها! به LangAgent.ir خیلی خوش اومدید. امروز قراره فرق بین زمان حال ساده و حال استمراری رو خیلی ساده و کاربردی یاد بگیریم. این دو زمان ممکنه شبیه هم به نظر برسن، اما هر کدوم برای موقعیت‌های کاملاً متفاوتی استفاده میشن.",
      audioSrc: "audio/simple-present-vs-continuous/intro.mp3",
    },
    {
      id: "main-idea",
      type: "split-message",
      durationInFrames: 360,
      title: "Main idea",
      leftTitle: "Simple Present",
      leftBody: "Habits, routines, facts, and general truths.",
      rightTitle: "Present Continuous",
      rightBody: "Actions happening now, temporary situations, and changing situations.",
      voiceover:
        "فرق اصلی این دو تا زمان تو کاربردشونه. ما حال ساده رو برای عادت‌ها، کارهای روزمره و حقایق کلی استفاده می‌کنیم. اما حال استمراری برای کاریه که دقیقاً همین الان داره انجام میشه، یا برای یه وضعیت موقتی.",
      audioSrc: "audio/simple-present-vs-continuous/main-idea.mp3",
    },
    {
      id: "structure-comparison",
      type: "split-message",
      durationInFrames: 390,
      title: "Sentence structure",
      leftTitle: "Simple Present",
      leftBody: "Subject + base verb\nHe / She / It + verb + s/es",
      rightTitle: "Present Continuous",
      rightBody: "Subject + am / is / are + verb-ing",
      voiceover:
        "از نظر ساختار هم تفاوت‌های مهمی دارن. تو حال ساده، ما معمولاً از شکل ساده فعل استفاده می‌کنیم و یادتون نره، برای he, she و it به آخر فعل s یا es اضافه می‌کنیم. اما تو حال استمراری، ساختارمون شامل am, is یا are به همراه یه فعل ing دار هست.",
      audioSrc: "audio/simple-present-vs-continuous/structure-comparison.mp3",
    },
    {
      id: "example-cards",
      type: "tutorial-cards",
      durationInFrames: 750,
      title: "Example pairings",
      voiceover:
        "بیاید با چند تا مثال، این تفاوت رو خیلی روشن‌تر ببینیم. مثلاً به جفت اول دقت کنید: وقتی می‌گیم I drink coffee every morning، یعنی من هر روز صبح قهوه می‌خورم، که یه عادته و حال ساده‌ست. اما وقتی می‌گیم I am drinking coffee now، یعنی دقیقاً همین الان دارم قهوه می‌خورم. یا تو مثال دوم: She works at a bank یعنی شغل همیشگی اونه، ولی She is working from home this week یه وضعیت موقتی برای این هفته‌ست که از حال استمراری استفاده کردیم. لطفاً به بقیه مثال‌ها هم خوب دقت کنید.",
      audioSrc: "audio/simple-present-vs-continuous/example-cards.mp3",
      cards: [
        {
          label: "Habit vs now",
          example: "I drink coffee every morning. / I am drinking coffee now.",
        },
        {
          label: "Routine vs temporary action",
          example: "She works at a bank. / She is working from home this week.",
        },
        {
          label: "Fact vs change",
          example: "Water boils at 100°C. / The water is boiling right now.",
        },
        {
          label: "General truth vs current situation",
          example: "They live in Tehran. / They are living with their uncle this month.",
        },
      ],
    },
    {
      id: "negative-and-question-compare",
      type: "split-message",
      durationInFrames: 390,
      title: "Negative and question forms",
      leftTitle: "Simple Present",
      leftBody: "Negative: do not / does not\nQuestion: Do / Does + subject + verb?",
      rightTitle: "Present Continuous",
      rightBody: "Negative: am / is / are + not\nQuestion: Am / Is / Are + subject + verb-ing?",
      voiceover:
        "برای منفی و سوالی کردن هم باید الگوی هر زمان رو جداگانه یاد بگیریم. تو حال ساده از افعال کمکی do و does استفاده می‌کنیم، ولی تو حال استمراری کارمون راحت‌تره و از خودِ همون am, is و are کمک می‌گیریم.",
      audioSrc: "audio/simple-present-vs-continuous/negative-and-question-compare.mp3",
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 330,
      title: "Quick practice",
      question: "Choose the correct sentence:",
      revealAtFrame: 60,
      voiceover:
        "حالا وقت یه تمرین کوتاهه! به نظرتون کدوم یکی از این جمله‌ها درست‌تره؟ ... آفرین! دقیقاً گزینه دوم درسته: She is studying English now. چون کلمه now بهمون نشون میده که کار داره همین الان انجام میشه، پس باید حتماً از حال استمراری استفاده کنیم.",
      audioSrc: "audio/simple-present-vs-continuous/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "She studies English now.",
        },
        {
          label: "B",
          text: "She is studying English now.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 420,
      title: "Comparison summary",
      voiceover:
        "خسته نباشید، عالی بودید! حالا دیگه فرق بین زمان حال ساده و حال استمراری رو کامل می‌دونید. فقط یادتون باشه: حال ساده برای عادت‌ها و حقایق، و حال استمراری برای کاریه که همین الان یا به طور موقت در حال انجامه. لطفاً به این نکات پایانی خوب دقت کنید.",
      audioSrc: "audio/simple-present-vs-continuous/summary.mp3",
      points: [
        "Simple Present -> habits, routines, facts",
        "Present Continuous -> actions happening now",
        "Simple Present -> base verb / verb + s/es",
        "Present Continuous -> am / is / are + verb-ing",
        "Use context words like every day, now, and this week",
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
      audioSrc: "audio/simple-present-vs-continuous/outro.mp3",
    },
  ],
};
```

To register it later, add it to the English lessons project:

```ts
{
  id: "english-lessons",
  name: "English Lessons",
  videos: [simplePresentTenseLesson, presentContinuousLesson, simplePresentVsContinuousLesson],
}
```
