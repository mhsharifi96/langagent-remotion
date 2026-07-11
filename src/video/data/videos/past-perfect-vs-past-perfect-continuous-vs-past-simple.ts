import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

export const pastPerfectComparisonLesson: ProjectVideo = {
  id: "past-perfect-vs-past-perfect-continuous-vs-past-simple",
  projectId: "english-lessons",
  title: "Past Perfect vs Past Perfect Continuous vs Past Simple",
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
      durationInFrames: 620,
      eyebrow: "Learn English Smarter",
      title: "Past Tense Comparison",
      subtitle: "Past Perfect vs Past Perfect Continuous vs Past Simple.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام بچه‌ها! به LangAgent.ir خوش اومدید. امروز قراره سه زمان مهم گذشته رو با هم مقایسه کنیم: Past Simple، Past Perfect، و Past Perfect Continuous. هدفمون اینه که بدونید هر کدوم دقیقاً کی استفاده میشه و چطور اشتباه نگیرید.",
      audioSrc: "audio/past-perfect-comparison/intro.mp3",
    },
    {
      id: "big-picture",
      type: "tutorial-cards",
      durationInFrames: 780,
      title: "Big picture",
      voiceover:
        "اول تصویر کلی رو ببینیم. Past Simple برای کاریه که در گذشته تموم شده. Past Perfect برای کاریه که قبل از یه زمان یا اتفاق دیگه در گذشته اتفاق افتاده. Past Perfect Continuous برای کاریه که قبل از یه زمان در گذشته شروع شده و مدتی ادامه داشته.",
      audioSrc: "audio/past-perfect-comparison/big-picture.mp3",
      cards: [
        {
          label: "Past Simple",
          example: "Finished action in the past.",
        },
        {
          label: "Past Perfect",
          example: "Earlier action before another past action.",
        },
        {
          label: "Past Perfect Continuous",
          example: "Long activity before another past moment.",
        },
        {
          label: "Key question",
          example: "Do we need order, duration, or just a past fact?",
        },
      ],
    },
    {
      id: "past-simple",
      type: "formula-examples",
      durationInFrames: 680,
      title: "Past Simple",
      formula: "Subject + past verb",
      note: "Use it for completed actions at a finished past time.",
      voiceover:
        "Past Simple ساده‌ترین زمان بین این سه تاست. وقتی فقط می‌خوایم بگیم یه کار در گذشته انجام شد و تموم شد، از Past Simple استفاده می‌کنیم. ساختارش هم ساده‌ست: فاعل و فعل گذشته. مثلاً I visited my friend yesterday.",
      audioSrc: "audio/past-perfect-comparison/past-simple.mp3",
      examples: [
        "I visited my friend yesterday.",
        "She watched a movie last night.",
        "They finished the project.",
        "We met in 2022.",
      ],
    },
    {
      id: "past-perfect",
      type: "formula-examples",
      durationInFrames: 700,
      title: "Past Perfect",
      formula: "Subject + had + past participle",
      note: "Use it for the earlier action in a past sequence.",
      voiceover:
        "Past Perfect وقتی استفاده میشه که دو اتفاق در گذشته داریم و می‌خوایم نشون بدیم کدوم یکی زودتر اتفاق افتاده. ساختارش had به اضافه قسمت سوم فعله. مثلاً When I arrived, she had left. یعنی وقتی من رسیدم، او قبلش رفته بود.",
      audioSrc: "audio/past-perfect-comparison/past-perfect.mp3",
      examples: [
        "She had left before I arrived.",
        "I had finished my homework.",
        "They had eaten dinner.",
        "He had already called me.",
      ],
    },
    {
      id: "past-perfect-continuous",
      type: "formula-examples",
      durationInFrames: 720,
      title: "Past Perfect Continuous",
      formula: "Subject + had been + Verb-ing",
      note: "Use it for duration before a past moment.",
      voiceover:
        "Past Perfect Continuous هم قبل از یه زمان یا اتفاق در گذشته اتفاق میفته، اما تمرکزش روی ادامه داشتن و مدت اون کاره. ساختارش had been به اضافه فعل ing داره. مثلاً I had been studying for two hours before the exam started.",
      audioSrc: "audio/past-perfect-comparison/past-perfect-continuous.mp3",
      examples: [
        "I had been studying for two hours.",
        "She had been working all day.",
        "They had been waiting since noon.",
        "It had been raining all night.",
      ],
    },
    {
      id: "timeline",
      type: "split-message",
      durationInFrames: 650,
      title: "Past timeline",
      leftTitle: "Past Simple",
      leftBody: "One finished past event.\nI saw Ali yesterday.",
      rightTitle: "Perfect tenses",
      rightBody:
        "Look further back from a past moment.\nAli had already left.",
      voiceover:
        "برای فهم بهتر، به تایم‌لاین فکر کنید. Past Simple فقط یه اتفاق تموم‌شده در گذشته رو میگه. اما Perfect tense ها از یه نقطه در گذشته، به عقب‌تر نگاه می‌کنن. یعنی یه اتفاق یا فعالیت قبل از اون نقطه رخ داده.",
      audioSrc: "audio/past-perfect-comparison/timeline.mp3",
    },
    {
      id: "perfect-vs-continuous",
      type: "split-message",
      durationInFrames: 690,
      title: "Perfect vs Perfect Continuous",
      leftTitle: "Past Perfect",
      leftBody: "Focus on completion or order.\nShe had cleaned the room.",
      rightTitle: "Past Perfect Continuous",
      rightBody:
        "Focus on activity and duration.\nShe had been cleaning for hours.",
      voiceover:
        "حالا فرق Past Perfect با Past Perfect Continuous چیه؟ Past Perfect بیشتر روی کامل شدن کار یا ترتیب اتفاق‌ها تمرکز داره. اما Past Perfect Continuous روی فعالیت و مدت زمان تمرکز می‌کنه. یکی میگه کار انجام شده بود، اون یکی میگه مدتی در حال انجام اون کار بود.",
      audioSrc: "audio/past-perfect-comparison/perfect-vs-continuous.mp3",
    },
    {
      id: "time-markers",
      type: "tutorial-cards",
      durationInFrames: 760,
      title: "Common time markers",
      voiceover:
        "این کلمه‌ها خیلی کمک می‌کنن. برای Past Simple معمولاً yesterday، last night و in 2020 می‌بینیم. برای Past Perfect کلمه‌هایی مثل before، after و already زیاد میان. برای Past Perfect Continuous هم for، since و all day نشونه‌های مهمی هستن.",
      audioSrc: "audio/past-perfect-comparison/time-markers.mp3",
      cards: [
        {
          label: "Past Simple",
          example: "yesterday / last night / in 2020",
        },
        {
          label: "Past Perfect",
          example: "before / after / already",
        },
        {
          label: "Perfect Continuous",
          example: "for / since / all day",
        },
        {
          label: "Warning",
          example: "Markers help, but meaning decides the tense.",
        },
      ],
    },
    {
      id: "story-example",
      type: "tutorial-cards",
      durationInFrames: 780,
      title: "Story example",
      voiceover:
        "حالا یه مثال داستانی ببینیم. جمله اول Past Simple هست: I arrived at the station. جمله دوم Past Perfect هست چون قطار قبل از رسیدن من رفته بود. جمله سوم Past Perfect Continuous هست چون من قبل از رسیدن، مدتی منتظر بودم و روی مدت انتظار تاکید داریم.",
      audioSrc: "audio/past-perfect-comparison/story-example.mp3",
      cards: [
        {
          label: "Past Simple",
          example: "I arrived at the station.",
        },
        {
          label: "Past Perfect",
          example: "The train had already left.",
        },
        {
          label: "Perfect Continuous",
          example: "I had been waiting for an hour.",
        },
        {
          label: "Full story",
          example: "I was tired because I had been waiting.",
        },
      ],
    },
    {
      id: "negative-questions",
      type: "tutorial-cards",
      durationInFrames: 760,
      title: "Negatives and questions",
      voiceover:
        "برای منفی و سوالی کردن هم این تفاوت‌ها رو به خاطر بسپارید. Past Simple با did کار می‌کنه. Past Perfect با had کار می‌کنه. و Past Perfect Continuous هم با had been ساخته میشه. تو مثال‌ها ببینید فعل اصلی تو هر ساختار چطور تغییر می‌کنه.",
      audioSrc: "audio/past-perfect-comparison/negative-questions.mp3",
      cards: [
        {
          label: "Past Simple",
          example: "Did you see him? / I didn't see him.",
        },
        {
          label: "Past Perfect",
          example: "Had she left? / She hadn't left.",
        },
        {
          label: "Perfect Continuous",
          example: "Had they been waiting? / They hadn't been waiting.",
        },
        {
          label: "Remember",
          example: "did + base verb | had + participle | had been + ing",
        },
      ],
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 620,
      title: "Quick practice",
      question: "Choose the best sentence for an earlier past action:",
      revealAtFrame: 60,
      voiceover:
        "وقت تمرینه! کدوم جمله برای کاری که قبل از یه اتفاق دیگه در گذشته انجام شده بهتره؟ ... آفرین، گزینه دوم درسته. چون رفتن او قبل از رسیدن من اتفاق افتاده، باید از Past Perfect استفاده کنیم: She had left before I arrived.",
      audioSrc: "audio/past-perfect-comparison/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "She left before I had arrived.",
        },
        {
          label: "B",
          text: "She had left before I arrived.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 650,
      title: "Comparison summary",
      voiceover:
        "خسته نباشید! خلاصه درس اینه: Past Simple برای اتفاق تموم‌شده در گذشته‌ست. Past Perfect برای اتفاقی استفاده میشه که قبل از یه اتفاق دیگه در گذشته تموم شده. Past Perfect Continuous برای فعالیتی استفاده میشه که قبل از یه زمان در گذشته مدتی ادامه داشته.",
      audioSrc: "audio/past-perfect-comparison/summary.mp3",
      points: [
        "Past Simple -> finished past action",
        "Past Perfect -> earlier completed action",
        "Past Perfect Continuous -> earlier ongoing activity",
        "Past Simple uses did for negatives and questions",
        "Past Perfect forms use had",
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
      audioSrc: "audio/past-perfect-comparison/outro.mp3",
    },
  ],
};
