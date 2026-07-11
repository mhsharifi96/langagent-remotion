import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

export const presentPerfectContinuousLesson: ProjectVideo = {
  id: "present-perfect-continuous-tense",
  projectId: "english-lessons",
  title: "Present Perfect Continuous Tense",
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
      durationInFrames: 620,
      eyebrow: "Learn English Smarter",
      title: "Present Perfect Continuous Tense",
      subtitle: "Actions that started in the past and are still continuing.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام! به LangAgent.ir خیلی خوش اومدید. امروز قراره زمان حال کامل استمراری یا Present Perfect Continuous رو یاد بگیریم. این زمان برای کاریه که از گذشته شروع شده، تا الان ادامه داشته، و معمولاً خود ادامه داشتن اون کار برامون مهمه.",
      audioSrc: "audio/present-perfect-continuous/intro.mp3",
    },
    {
      id: "main-idea",
      type: "split-message",
      durationInFrames: 590,
      title: "Main idea",
      leftTitle: "Started before now",
      leftBody: "The action began in the past.",
      rightTitle: "Still connected to now",
      rightBody: "It is continuing, or we can see its result now.",
      voiceover:
        "ایده اصلی این زمان دو بخش داره. سمت چپ میگه کار قبل از الان شروع شده. سمت راست میگه هنوز به زمان حال وصله؛ یا هنوز ادامه داره، یا نتیجه‌اش الان دیده میشه. پس تمرکز ما روی مدت و ادامه داشتن کاره.",
      audioSrc: "audio/present-perfect-continuous/main-idea.mp3",
    },
    {
      id: "uses",
      type: "tutorial-cards",
      durationInFrames: 820,
      title: "When do we use it?",
      voiceover:
        "کجا از این زمان استفاده می‌کنیم؟ کارت اول برای کاریه که هنوز ادامه داره: دو ساعت دارم درس می‌خونم. کارت دوم برای کاریه که تازه تموم شده ولی نتیجه‌اش پیداست: خسته‌ست چون داشته می‌دویده. کارت سوم برای تاکید روی مدت زمانه، و کارت آخر برای فعالیت‌های تکراری اخیر.",
      audioSrc: "audio/present-perfect-continuous/uses.mp3",
      cards: [
        {
          label: "Still happening",
          example: "I have been studying for two hours.",
        },
        {
          label: "Visible result",
          example: "She is tired. She has been running.",
        },
        {
          label: "Duration",
          example: "They have been waiting since 9 AM.",
        },
        {
          label: "Recent activity",
          example: "He has been calling me all day.",
        },
      ],
    },
    {
      id: "structure",
      type: "formula-examples",
      durationInFrames: 700,
      title: "Sentence structure",
      formula: "Subject + have / has + been + Verb-ing",
      note: "Been stays the same for every subject.",
      voiceover:
        "ساختارش رو خوب ببینید: اول فاعل، بعد have یا has، بعد been، و در آخر فعل با ing. کلمه been همیشه ثابته و تغییر نمی‌کنه. مثلاً می‌گیم I have been working یا She has been studying.",
      audioSrc: "audio/present-perfect-continuous/structure.mp3",
      examples: [
        "I have been working.",
        "She has been studying.",
        "They have been playing.",
        "It has been raining.",
      ],
    },
    {
      id: "have-has-rule",
      type: "formula-examples",
      durationInFrames: 650,
      title: "Have / Has rule",
      formula: "I / You / We / They have | He / She / It has",
      note: "After have or has, always use been + Verb-ing.",
      voiceover:
        "حالا کجا have و کجا has میاریم؟ برای I, You, We و They از have استفاده می‌کنیم. برای He, She و It از has استفاده می‌کنیم. نکته مهم اینه که بعدش همیشه been و فعل ing دار میاد.",
      audioSrc: "audio/present-perfect-continuous/have-has-rule.mp3",
      examples: [
        "I have been learning.",
        "You have been practicing.",
        "She has been reading.",
        "He has been working.",
      ],
    },
    {
      id: "for-since-how-long",
      type: "tutorial-cards",
      durationInFrames: 780,
      title: "For, since, how long",
      voiceover:
        "این زمان خیلی وقت‌ها با for، since و how long میاد. For برای طول زمانه، مثل for three hours. Since برای نقطه شروعه، مثل since morning. و How long برای پرسیدن مدت زمان استفاده میشه: How long have you been learning English?",
      audioSrc: "audio/present-perfect-continuous/for-since-how-long.mp3",
      cards: [
        {
          label: "For",
          example: "for three hours",
        },
        {
          label: "Since",
          example: "since morning",
        },
        {
          label: "How long",
          example: "How long have you been learning?",
        },
        {
          label: "Full example",
          example: "I have been learning English for years.",
        },
      ],
    },
    {
      id: "negative-sentences",
      type: "negative-formulas",
      durationInFrames: 650,
      title: "Negative sentences",
      voiceover:
        "برای منفی کردن، فقط not رو بعد از have یا has میاریم. مخففشون میشه haven't و hasn't. بعد از اون، been و فعل ing دار بدون تغییر میان. مثلاً می‌گیم I have not been sleeping well.",
      audioSrc: "audio/present-perfect-continuous/negative-sentences.mp3",
      formulas: [
        "Subject + have / has + not + been + Verb-ing",
        "have not = haven't | has not = hasn't",
      ],
      examples: [
        "I have not been sleeping well.",
        "She hasn't been studying.",
        "They have not been waiting long.",
        "He hasn't been feeling well.",
      ],
    },
    {
      id: "questions",
      type: "question-formulas",
      durationInFrames: 650,
      title: "Questions",
      voiceover:
        "برای سوالی کردن، have یا has رو اول جمله میاریم. بعد فاعل، بعد been و فعل ing دار. مثلاً می‌پرسیم Have you been studying? برای سوال با کلمه پرسشی هم می‌گیم: How long have you been working?",
      audioSrc: "audio/present-perfect-continuous/questions.mp3",
      formulas: [
        "Have / Has + subject + been + Verb-ing?",
        "How long + have / has + subject + been + Verb-ing?",
      ],
      examples: [
        "Have you been studying?",
        "Has she been working?",
        "What have they been doing?",
        "How long has he been waiting?",
      ],
    },
    {
      id: "vs-present-perfect",
      type: "split-message",
      durationInFrames: 690,
      title: "Present Perfect vs Continuous",
      leftTitle: "Present Perfect",
      leftBody: "Focus on completion or result.\nI have read the book.",
      rightTitle: "Present Perfect Continuous",
      rightBody: "Focus on activity and duration.\nI have been reading for two hours.",
      voiceover:
        "حالا فرقش با Present Perfect چیه؟ سمت چپ تمرکز روی کامل شدن یا نتیجه کاره: I have read the book. یعنی کتاب رو خونده‌ام. سمت راست تمرکز روی خود فعالیت و مدتشه: I have been reading for two hours. یعنی دو ساعته دارم می‌خونم.",
      audioSrc: "audio/present-perfect-continuous/vs-present-perfect.mp3",
    },
    {
      id: "vs-present-continuous",
      type: "split-message",
      durationInFrames: 650,
      title: "Present Continuous vs Perfect Continuous",
      leftTitle: "Present Continuous",
      leftBody: "Happening right now.\nI am studying now.",
      rightTitle: "Present Perfect Continuous",
      rightBody: "Started before now and continues.\nI have been studying since 6.",
      voiceover:
        "با Present Continuous هم اشتباه نگیرید. Present Continuous فقط میگه کاری همین الان در حال انجامه: I am studying now. اما Present Perfect Continuous میگه کار از قبل شروع شده و تا الان ادامه داشته: I have been studying since 6.",
      audioSrc: "audio/present-perfect-continuous/vs-present-continuous.mp3",
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 620,
      title: "Quick practice",
      question: "Choose the correct sentence:",
      revealAtFrame: 60,
      voiceover:
        "حالا وقت تمرینه! کدوم جمله درسته؟ ... آفرین، گزینه دوم درسته. چون فاعل ما He هست، باید از has استفاده کنیم، بعد been و فعل ing دار. پس جمله درست میشه: He has been working since morning.",
      audioSrc: "audio/present-perfect-continuous/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "He have been working since morning.",
        },
        {
          label: "B",
          text: "He has been working since morning.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 600,
      title: "Present Perfect Continuous Summary",
      voiceover:
        "خسته نباشید، عالی بودید! پس یادتون نره: Present Perfect Continuous برای کاریه که از گذشته شروع شده و تا الان ادامه داشته، یا اثرش الان پیداست. ساختارش have یا has، بعد been، بعد فعل ing داره.",
      audioSrc: "audio/present-perfect-continuous/summary.mp3",
      points: [
        "Started in the past and connects to now",
        "Focus on duration or ongoing activity",
        "Structure -> have / has + been + Verb-ing",
        "Use for with a length of time",
        "Use since with a starting point",
      ],
    },
    {
      id: "outro",
      type: "hero",
      durationInFrames: 360,
      eyebrow: "AI Language Learning",
      title: "LangAgent.ir",
      subtitle: "Learn English Like a Pro",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "یادگیری زبان با هوش مصنوعی. حرفه‌ای زبان رو یاد بگیر! به سایت LangAgent.ir مراجعه کنید و حرفه‌ای بیاموزید.",
      audioSrc: "audio/present-perfect-continuous/outro.mp3",
    },
  ],
};
