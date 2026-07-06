# Present Perfect Video Object

Create `src/video/data/videos/present-perfect-tense.ts` with this content when
you are ready to add the new video to the Remotion registry.

```ts
import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

export const presentPerfectLesson: ProjectVideo = {
  id: "present-perfect-tense",
  projectId: "english-lessons",
  title: "Present Perfect Tense",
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
      title: "Present Perfect Tense",
      subtitle: "Past actions connected to the present.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام بچه‌ها! به LangAgent.ir خیلی خوش اومدید. امروز قراره یکی از مهم‌ترین زمان‌ها در زبان انگلیسی یعنی حال کامل یا همون Present Perfect رو با هم یاد بگیریم. این زمان پلی هست بین گذشته و حال؛ یعنی کاری که تو گذشته انجام شده ولی اثر یا نتیجه‌اش هنوز تو زمان حال باقیه.",
      audioSrc: "audio/present-perfect/intro.mp3",
    },
    {
      id: "main-idea",
      type: "split-message",
      durationInFrames: 420,
      title: "Main idea",
      leftTitle: "Past action",
      leftBody: "The action happened before now.",
      rightTitle: "Present connection",
      rightBody: "The result or experience matters now.",
      voiceover:
        "بیاید به این دو تا کادر دقت کنیم. سمت چپ میگه کار تو گذشته اتفاق افتاده، و سمت راست میگه نتیجه یا تجربه‌اش الان برامون مهمه. پس ما تو Present Perfect کاری به زمان دقیق انجام اون کار در گذشته نداریم، بلکه اهمیتش برای ما توی زمان حاله.",
      audioSrc: "audio/present-perfect/main-idea.mp3",
    },
    {
      id: "uses",
      type: "tutorial-cards",
      durationInFrames: 600,
      title: "When do we use it?",
      voiceover:
        "خب، کجاها از این زمان استفاده می‌کنیم؟ لطفاً به کارت‌ها دقت کنید. کارت اول در مورد تجربه‌های زندگیه: I have visited Turkey. کارت دوم نتیجه‌ایه که الان مهمه: کلیدهاش رو گم کرده. کارت سوم کاریه که از گذشته شروع شده و هنوزم ادامه داره، و کارت آخر هم برای اتفاقیه که همین تازگی رخ داده.",
      audioSrc: "audio/present-perfect/uses.mp3",
      cards: [
        {
          label: "Life experience",
          example: "I have visited Turkey.",
        },
        {
          label: "Present result",
          example: "She has lost her keys.",
        },
        {
          label: "Still continuing",
          example: "We have lived here for years.",
        },
        {
          label: "Recent action",
          example: "He has just arrived.",
        },
      ],
    },
    {
      id: "structure",
      type: "formula-examples",
      durationInFrames: 540,
      title: "Sentence structure",
      formula: "Subject + have / has + past participle",
      note: "Use the third form of the verb.",
      voiceover:
        "ساختار این جملات چطوریه؟ خیلی ساده‌ست! اول فاعل رو میاریم، بعد کلمه have یا has، و در آخر قسمت سوم فعل یا همون past participle. مثلاً تو جمله I have finished، کلمه have اومده و بعدش فعل با ed که میشه قسمت سومش.",
      audioSrc: "audio/present-perfect/structure.mp3",
      examples: [
        "I have finished.",
        "She has studied.",
        "They have arrived.",
        "He has broken his phone.",
      ],
    },
    {
      id: "have-has-rule",
      type: "formula-examples",
      durationInFrames: 510,
      title: "Have / Has rule",
      formula: "I / You / We / They have | He / She / It has",
      note: "Choose have or has based on the subject.",
      voiceover:
        "اما کجا have بیاریم و کجا has؟ قانونش رو تو تصویر می‌بینید: برای I, You, We و They همیشه از have استفاده می‌کنیم، و برای سوم شخص مفرد یعنی He, She و It حتماً باید has بیاریم. فعل اصلیمون هم که همیشه تو قسمت سومش باقی می‌مونه.",
      audioSrc: "audio/present-perfect/have-has-rule.mp3",
      examples: [
        "I have seen it.",
        "You have done well.",
        "She has gone home.",
        "It has changed.",
      ],
    },
    {
      id: "past-participle",
      type: "tutorial-cards",
      durationInFrames: 570,
      title: "Past participle",
      voiceover:
        "حالا این قسمت سوم فعل یا past participle چیه؟ به کارت‌ها نگاه کنید. برای فعل‌های باقاعده، دقیقاً مثل گذشته ساده فقط یه ed می‌گیرن، مثل worked. اما فعل‌های بی‌قاعده شکلشون عوض میشه! مثلاً go میشه gone و eat میشه eaten. اینا رو حتماً باید به مرور زمان حفظ کنید.",
      audioSrc: "audio/present-perfect/past-participle.mp3",
      cards: [
        {
          label: "Regular verbs",
          example: "work -> worked",
        },
        {
          label: "Irregular verbs",
          example: "go -> gone",
        },
        {
          label: "Another irregular",
          example: "eat -> eaten",
        },
        {
          label: "Common example",
          example: "see -> seen",
        },
      ],
    },
    {
      id: "already-yet-just",
      type: "tutorial-cards",
      durationInFrames: 570,
      title: "Already, yet, just",
      voiceover:
        "ما سه تا کلمه کلیدی تو این زمان داریم. به مثال‌های روی کارت‌ها دقت کنید: Already یعنی قبلاً یه کاری انجام شده. Yet معمولاً آخر جملات سوالی و منفی میاد و به معنیِ «هنوز» هست. و Just برای کاریه که همین الان یا خیلی تازه تموم شده.",
      audioSrc: "audio/present-perfect/already-yet-just.mp3",
      cards: [
        {
          label: "Already",
          example: "I have already eaten.",
        },
        {
          label: "Yet",
          example: "Have you finished yet?",
        },
        {
          label: "Not yet",
          example: "She has not called yet.",
        },
        {
          label: "Just",
          example: "They have just left.",
        },
      ],
    },
    {
      id: "for-and-since",
      type: "split-message",
      durationInFrames: 450,
      title: "For and since",
      leftTitle: "For",
      leftBody: "Use for with a length of time.\nfor two years",
      rightTitle: "Since",
      rightBody: "Use since with a starting point.\nsince 2022",
      voiceover:
        "دو تا کلمه مهم دیگه for و since هستن. سمت چپ رو ببینید: For برای یک «طول دوره زمانی» استفاده میشه، مثلاً for two years یعنی به مدت دو سال. اما سمت راست، Since برای «نقطه شروع» یک زمان تو گذشته‌ست، مثلاً since 2022 یعنی از سال ۲۰۲۲ تا الان.",
      audioSrc: "audio/present-perfect/for-and-since.mp3",
    },
    {
      id: "negative-sentences",
      type: "negative-formulas",
      durationInFrames: 570,
      title: "Negative sentences",
      voiceover:
        "منفی کردنش هم خیلی راحته! فقط کافیه کلمه not رو بعد از have یا has بیارید، که مخففشون میشه haven't و hasn't. به مثال‌ها دقت کنید؛ مثلاً می‌گیم I have not finished. حواستون باشه که فعل اصلی همچنان تو حالت قسمت سومش باقی می‌مونه.",
      audioSrc: "audio/present-perfect/negative-sentences.mp3",
      formulas: [
        "Subject + have / has + not + past participle",
        "have not = haven't | has not = hasn't",
      ],
      examples: [
        "I have not finished.",
        "She hasn't called.",
        "They have not arrived.",
        "He hasn't seen it.",
      ],
    },
    {
      id: "questions",
      type: "question-formulas",
      durationInFrames: 540,
      title: "Questions",
      voiceover:
        "برای سوالی کردن هم، همون‌طور که تو فرمول می‌بینید، have یا has رو میاریم اول جمله، یعنی قبل از فاعل. مثلاً می‌پرسیم Have you finished? یعنی آیا کارت رو تموم کردی؟ به بقیه مثال‌ها هم خوب دقت کنید تا ساختار تو ذهنتون جا بیفته.",
      audioSrc: "audio/present-perfect/questions.mp3",
      formulas: [
        "Have / Has + subject + past participle?",
        "Question word + have / has + subject + past participle?",
      ],
      examples: [
        "Have you finished?",
        "Has she arrived?",
        "Where have they gone?",
        "What has he done?",
      ],
    },
    {
      id: "present-perfect-vs-past-simple",
      type: "split-message",
      durationInFrames: 480,
      title: "Present Perfect vs Past Simple",
      leftTitle: "Present Perfect",
      leftBody: "No exact finished time.\nI have seen that movie.",
      rightTitle: "Past Simple",
      rightBody: "Exact finished time.\nI saw it yesterday.",
      voiceover:
        "یه اشتباه رایج، قاطی کردن این زمان با گذشته ساده‌ست. به تصویر دقت کنید؛ تو Present Perfect ما زمان دقیق رو نمیگیم، چون خود کار مهمه، مثل I have seen that movie. اما تو Past Simple یا گذشته ساده، زمان دقیقِ تموم شدن کار مشخصه، مثل yesterday در جمله سمت راست.",
      audioSrc: "audio/present-perfect/present-perfect-vs-past-simple.mp3",
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 360,
      title: "Quick practice",
      question: "Choose the correct sentence:",
      revealAtFrame: 60,
      voiceover:
        "حالا وقت یه تمرین کوتاهه! به نظرتون کدوم یکی از این جمله‌ها درسته؟ ... آفرین، گزینه دوم درسته! اما چرا؟ چون فاعل ما She هست و برای سوم شخص مفرد حتماً باید از has استفاده کنیم، پس میشه She has finished.",
      audioSrc: "audio/present-perfect/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "She have finished her homework.",
        },
        {
          label: "B",
          text: "She has finished her homework.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 450,
      title: "Present Perfect Summary",
      voiceover:
        "خسته نباشید، عالی بودید! پس یادتون نره: حال کامل یا Present Perfect پلی بین گذشته و حاله. ساختارش have/has به اضافه قسمت سوم فعله. لطفاً این نکات پایانی رو روی صفحه بخونید و خوب مرور کنید.",
      audioSrc: "audio/present-perfect/summary.mp3",
      points: [
        "Present Perfect = past action connected to now",
        "Structure -> have / has + past participle",
        "I / You / We / They -> have",
        "He / She / It -> has",
        "Use it with already, yet, just, for, and since",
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
      audioSrc: "audio/present-perfect/outro.mp3",
    },
  ],
};
```

To register it later, import it in `src/video/data/projects.ts`:

```ts
import { presentPerfectLesson } from "./videos/present-perfect-tense";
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
    presentPerfectLesson,
  ],
}
```
