import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

export const allTensesFastReviewLesson: ProjectVideo = {
  id: "all-tenses-fast-review",
  projectId: "english-lessons",
  title: "All English Tenses Fast Review",
  description: "Fast review of the main English tenses.",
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
      durationInFrames: 150,
      eyebrow: "Fast Grammar Review",
      title: "All English Tenses",
      subtitle: "A quick map for present, past, and future forms.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام! توی این ویدیو یک مرور سریع از زمان‌های اصلی انگلیسی داریم؛ حال، گذشته و آینده، همراه با ساختار و مثال کوتاه.",
      audioSrc: "audio/all-tenses-fast-review/intro.mp3",
    },
    {
      id: "tense-map",
      type: "tutorial-cards",
      durationInFrames: 240,
      title: "The tense map",
      voiceover:
        "برای فهم سریع زمان‌ها، دو چیز رو جدا کنید: زمان یعنی present, past یا future؛ و حالت فعل یعنی simple, continuous, perfect یا perfect continuous.",
      audioSrc: "audio/all-tenses-fast-review/tense-map.mp3",
      cards: [
        {
          label: "Simple",
          example: "Facts, habits, completed actions",
        },
        {
          label: "Continuous",
          example: "Actions in progress",
        },
        {
          label: "Perfect",
          example: "Completed before another time",
        },
        {
          label: "Perfect Continuous",
          example: "Duration before or until a time",
        },
      ],
    },
    {
      id: "present-tenses",
      type: "tutorial-cards",
      durationInFrames: 270,
      title: "Present tenses",
      voiceover:
        "در زمان حال، Simple Present برای عادت‌ها و حقیقت‌هاست. Present Continuous برای کاریه که الان در جریانه. Present Perfect رابطه گذشته با الان رو نشون میده. Present Perfect Continuous روی مدت و ادامه داشتن تاکید می‌کنه.",
      audioSrc: "audio/all-tenses-fast-review/present-tenses.mp3",
      cards: [
        {
          label: "Present Simple",
          example: "I work every day.",
        },
        {
          label: "Present Continuous",
          example: "I am working now.",
        },
        {
          label: "Present Perfect",
          example: "I have worked here.",
        },
        {
          label: "Present Perfect Continuous",
          example: "I have been working for hours.",
        },
      ],
    },
    {
      id: "past-tenses",
      type: "tutorial-cards",
      durationInFrames: 270,
      title: "Past tenses",
      voiceover:
        "در گذشته، Past Simple برای کار کامل‌شده در گذشته است. Past Continuous برای کاریه که در یک لحظه در گذشته در جریان بوده. Past Perfect یعنی قبل از یک اتفاق گذشته. Past Perfect Continuous یعنی مدت انجام کاری قبل از یک زمان گذشته.",
      audioSrc: "audio/all-tenses-fast-review/past-tenses.mp3",
      cards: [
        {
          label: "Past Simple",
          example: "I worked yesterday.",
        },
        {
          label: "Past Continuous",
          example: "I was working at 8.",
        },
        {
          label: "Past Perfect",
          example: "I had worked before lunch.",
        },
        {
          label: "Past Perfect Continuous",
          example: "I had been working for hours.",
        },
      ],
    },
    {
      id: "future-tenses",
      type: "tutorial-cards",
      durationInFrames: 270,
      title: "Future tenses",
      voiceover:
        "برای آینده، Future Simple با will تصمیم یا پیش‌بینی رو میگه. Future Continuous یعنی کاری در یک زمان آینده در جریان خواهد بود. Future Perfect یعنی تا قبل از یک زمان آینده کامل میشه. Future Perfect Continuous یعنی تا آن زمان، مدتی ادامه داشته.",
      audioSrc: "audio/all-tenses-fast-review/future-tenses.mp3",
      cards: [
        {
          label: "Future Simple",
          example: "I will work tomorrow.",
        },
        {
          label: "Future Continuous",
          example: "I will be working at 8.",
        },
        {
          label: "Future Perfect",
          example: "I will have worked by then.",
        },
        {
          label: "Future Perfect Continuous",
          example: "I will have been working for hours.",
        },
      ],
    },
    {
      id: "fast-signals",
      type: "summary",
      durationInFrames: 300,
      title: "Fast signals",
      voiceover:
        "برای تشخیص سریع، به نشانه‌ها دقت کنید. Every برای عادت، now برای کاری که الان جریان داره، yesterday برای گذشته ساده، already و yet برای perfect، و for و since معمولاً برای مدت زمان استفاده میشن.",
      audioSrc: "audio/all-tenses-fast-review/fast-signals.mp3",
      points: [
        "Every day -> Simple Present",
        "Now / right now -> Present Continuous",
        "Yesterday / last week -> Past Simple",
        "At 8 yesterday -> Past Continuous",
        "Already / yet / ever -> Present Perfect",
        "For / since -> Perfect or Perfect Continuous",
        "Tomorrow / next week -> Future",
      ],
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 240,
      title: "Quick practice",
      question: "Which tense shows an action in progress now?",
      revealAtFrame: 60,
      voiceover:
        "تمرین سریع! کدوم زمان کاری رو نشون میده که همین الان در حال انجامه؟ جواب درست Present Continuous هست؛ مثل I am studying now.",
      audioSrc: "audio/all-tenses-fast-review/quick-practice.mp3",
      audioOffsetInFrames: 45,
      choices: [
        {
          label: "A",
          text: "Present Simple",
        },
        {
          label: "B",
          text: "Present Continuous",
          correct: true,
        },
      ],
    },
    {
      id: "outro",
      type: "hero",
      durationInFrames: 180,
      eyebrow: "AI Language Learning",
      title: "LangAgent.ir",
      subtitle: "Review, practice, and speak with confidence.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "این یک نقشه سریع از زمان‌های انگلیسی بود. برای یادگیری بیشتر و تمرین هدفمند، LangAgent.ir رو دنبال کنید.",
      audioSrc: "audio/all-tenses-fast-review/outro.mp3",
    },
  ],
};
