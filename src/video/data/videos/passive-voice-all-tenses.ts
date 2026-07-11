import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

const audio = (name: string) => `audio/passive-voice-all-tenses/${name}.mp3`;

export const passiveVoiceAllTensesLesson: ProjectVideo = {
  id: "passive-voice-all-tenses",
  projectId: "english-lessons",
  title: "Passive Voice for All Tenses",
  description:
    "Complete English grammar lesson for passive voice forms across all major tenses.",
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
      durationInFrames: 520,
      eyebrow: "Complete Grammar Guide",
      title: "Passive Voice",
      subtitle: "Passive forms for all English tenses.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام! به ...LangAgent.ir... خوش اومدید. توی این درس، ...Passive Voice... یا مجهول رو برای همه زمان‌های اصلی انگلیسی یاد می‌گیریم؛ از ...Present Simple... تا ...Perfect... و ...Future... همراه با ساختار و مثال‌های واضح. مثلاً ...The room is cleaned... یعنی اتاق تمیز می‌شود.",
      audioSrc: audio("intro"),
    },
    {
      id: "active-vs-passive",
      type: "split-message",
      durationInFrames: 560,
      title: "Active vs Passive",
      leftTitle: "Active",
      leftBody: "The subject does the action.\nSara writes the report.",
      rightTitle: "Passive",
      rightBody: "The subject receives the action.\nThe report is written.",
      voiceover:
        "اول تفاوت ...Active... و ...Passive... رو ببینیم. در جمله ...Active... فاعل کار را انجام می‌دهد؛ مثال: ...Sara writes the report... یعنی سارا گزارش را می‌نویسد. اما در ...Passive... تمرکز روی چیزی است که کار روی آن انجام شده؛ مثال: ...The report is written... یعنی گزارش نوشته می‌شود.",
      audioSrc: audio("active-vs-passive"),
    },
    {
      id: "core-formula",
      type: "formula-examples",
      durationInFrames: 620,
      title: "Core passive formula",
      formula: "Object + be + past participle",
      note: "Change be to match the tense.",
      voiceover:
        "قانون اصلی مجهول این است: مفعول جمله ...Active... را اول می‌آوریم، بعد شکل مناسب فعل ...be... و بعد قسمت سوم فعل یا ...past participle... . مثال اول: ...They clean the room... می‌شود ...The room is cleaned... . مثال دوم: ...She wrote the letter... می‌شود ...The letter was written... .",
      audioSrc: audio("core-formula"),
      examples: [
        "They clean the room.",
        "The room is cleaned.",
        "She wrote the letter.",
        "The letter was written.",
      ],
    },
    {
      id: "be-map",
      type: "tutorial-cards",
      durationInFrames: 650,
      title: "Be carries the tense",
      voiceover:
        "در مجهول، فعل اصلی همیشه قسمت سوم می‌شود. چیزی که زمان جمله را نشان می‌دهد، شکل فعل ...be... است. برای حالت ...Simple... از ...is...، ...are...، ...was... و ...were... استفاده می‌کنیم. برای ...Continuous... کلمه ...being... را داریم؛ مثل ...The room is being cleaned... . برای ...Perfect... کلمه ...been... را داریم؛ مثل ...The room has been cleaned... .",
      audioSrc: audio("be-map"),
      cards: [
        {
          label: "Simple",
          example: "is / are / was / were + V3",
        },
        {
          label: "Continuous",
          example: "be + being + V3",
        },
        {
          label: "Perfect",
          example: "have / has / had been + V3",
        },
        {
          label: "Future",
          example: "will be / will have been + V3",
        },
      ],
    },
    {
      id: "present-passive",
      type: "tutorial-cards",
      durationInFrames: 760,
      title: "Present tense passives",
      voiceover:
        "حالا زمان‌های حال. ...Present Simple... می‌شود ...is... یا ...are... به اضافه قسمت سوم فعل؛ مثال: ...The room is cleaned... . ...Present Continuous... می‌شود ...is being cleaned...؛ مثال: ...The room is being cleaned... . ...Present Perfect... می‌شود ...has been cleaned...؛ مثال: ...The room has been cleaned... . و ...Present Perfect Continuous... در مجهول خیلی کم‌کاربرد و سنگین است؛ مثل ...has been being cleaned... .",
      audioSrc: audio("present-passive"),
      cards: [
        {
          label: "Present Simple",
          example: "The room is cleaned.",
        },
        {
          label: "Present Continuous",
          example: "The room is being cleaned.",
        },
        {
          label: "Present Perfect",
          example: "The room has been cleaned.",
        },
        {
          label: "Perfect Continuous",
          example: "Rare: has been being cleaned.",
        },
      ],
    },
    {
      id: "past-passive",
      type: "tutorial-cards",
      durationInFrames: 760,
      title: "Past tense passives",
      voiceover:
        "در زمان‌های گذشته، ...Past Simple... می‌شود ...was... یا ...were... به اضافه قسمت سوم فعل؛ مثال: ...The room was cleaned... . ...Past Continuous... می‌شود ...was being cleaned...؛ مثال: ...The room was being cleaned... . ...Past Perfect... می‌شود ...had been cleaned...؛ مثال: ...The room had been cleaned... . و ...Past Perfect Continuous... هم بسیار نادر است؛ مثل ...had been being cleaned... .",
      audioSrc: audio("past-passive"),
      cards: [
        {
          label: "Past Simple",
          example: "The room was cleaned.",
        },
        {
          label: "Past Continuous",
          example: "The room was being cleaned.",
        },
        {
          label: "Past Perfect",
          example: "The room had been cleaned.",
        },
        {
          label: "Perfect Continuous",
          example: "Rare: had been being cleaned.",
        },
      ],
    },
    {
      id: "future-passive",
      type: "tutorial-cards",
      durationInFrames: 790,
      title: "Future tense passives",
      voiceover:
        "برای آینده هم همین منطق را داریم. ...Future Simple... می‌شود ...will be cleaned...؛ مثال: ...The room will be cleaned... . ...Future Continuous... در مجهول خیلی سنگین است؛ مثل ...will be being cleaned... . ...Future Perfect... می‌شود ...will have been cleaned...؛ مثال: ...The room will have been cleaned... . و ...Future Perfect Continuous... تقریباً فقط در بحث گرامری دیده می‌شود؛ مثل ...will have been being cleaned... .",
      audioSrc: audio("future-passive"),
      cards: [
        {
          label: "Future Simple",
          example: "The room will be cleaned.",
        },
        {
          label: "Future Continuous",
          example: "Rare: will be being cleaned.",
        },
        {
          label: "Future Perfect",
          example: "The room will have been cleaned.",
        },
        {
          label: "Perfect Continuous",
          example: "Very rare: will have been being cleaned.",
        },
      ],
    },
    {
      id: "modal-passive",
      type: "formula-examples",
      durationInFrames: 650,
      title: "Modal passive",
      formula: "Modal + be + past participle",
      note: "Use the same pattern after can, should, must, may, and might.",
      voiceover:
        "بعد از ...modal verbs... هم ساختار مجهول ساده است: ...modal... به اضافه ...be... و بعد قسمت سوم فعل. مثال‌ها را دقت کنید: ...It can be done... یعنی می‌تواند انجام شود. ...The file should be checked... یعنی فایل باید بررسی شود. ...The work must be finished... یعنی کار باید تمام شود.",
      audioSrc: audio("modal-passive"),
      examples: [
        "It can be done.",
        "The file should be checked.",
        "The work must be finished.",
        "The rule may be changed.",
      ],
    },
    {
      id: "by-agent",
      type: "split-message",
      durationInFrames: 560,
      title: "Using by",
      leftTitle: "Without by",
      leftBody: "Use when the doer is unknown or unimportant.\nThe window was broken.",
      rightTitle: "With by",
      rightBody: "Use when the doer matters.\nThe window was broken by Ali.",
      voiceover:
        "در جمله مجهول، اگر انجام‌دهنده کار مهم نباشد یا آن را ندانیم، لازم نیست ...by... بیاوریم. مثال: ...The window was broken... یعنی پنجره شکسته شد. اما اگر انجام‌دهنده مهم باشد، با ...by... اضافه‌اش می‌کنیم؛ مثال: ...The window was broken by Ali... یعنی پنجره توسط علی شکسته شد.",
      audioSrc: audio("by-agent"),
    },
    {
      id: "negatives-questions",
      type: "negative-formulas",
      durationInFrames: 700,
      title: "Negatives and questions",
      voiceover:
        "برای منفی کردن ...Passive... کلمه ...not... را بعد از ...be... یا فعل کمکی می‌آوریم. مثال: ...The room is not cleaned... . برای سوال، فعل کمکی را اول جمله می‌آوریم. مثال‌ها: ...Was the letter written?... و ...Has the email been sent?... . اگر سوال با کلمه پرسشی باشد، می‌گوییم: ...When will it be finished?...",
      audioSrc: audio("negatives-questions"),
      formulas: [
        "Subject + be / auxiliary + not + V3",
        "Be / auxiliary + subject + V3?",
        "Question word + be / auxiliary + subject + V3?",
      ],
      examples: [
        "The room is not cleaned.",
        "Was the letter written?",
        "Has the email been sent?",
        "When will it be finished?",
      ],
    },
    {
      id: "when-to-use",
      type: "tutorial-cards",
      durationInFrames: 680,
      title: "When should we use passive?",
      voiceover:
        "از ...Passive... وقتی استفاده می‌کنیم که خود کار یا نتیجه مهم‌تر از انجام‌دهنده باشد. وقتی انجام‌دهنده را نمی‌دانیم، می‌گوییم: ...My bike was stolen... . برای نتیجه مهم، می‌گوییم: ...The bridge was built in 1998... . در متن رسمی یا علمی هم می‌گوییم: ...The data was collected... .",
      audioSrc: audio("when-to-use"),
      cards: [
        {
          label: "Unknown doer",
          example: "My bike was stolen.",
        },
        {
          label: "Result matters",
          example: "The bridge was built in 1998.",
        },
        {
          label: "Formal writing",
          example: "The data was collected.",
        },
        {
          label: "News style",
          example: "The decision was announced.",
        },
      ],
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 520,
      title: "Quick practice",
      question: "Choose the passive sentence:",
      revealAtFrame: 70,
      voiceover:
        "حالا یک تمرین کوتاه. کدام جمله ...Passive... است؟ گزینه A می‌گوید: ...Sara wrote the report... و این جمله ...Active... است. جواب درست گزینه B است: ...The report was written... چون فاعل جمله ...report... است و کار نوشتن روی آن انجام شده.",
      audioSrc: audio("quick-practice"),
      audioOffsetInFrames: 55,
      choices: [
        {
          label: "A",
          text: "Sara wrote the report.",
        },
        {
          label: "B",
          text: "The report was written.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 650,
      title: "Passive Voice Summary",
      voiceover:
        "بیایید جمع‌بندی کنیم. در ...Passive Voice... تمرکز روی دریافت‌کننده عمل است. ساختار اصلی این است: ...object plus be plus past participle... . در ...Simple passive... می‌گوییم: ...is cleaned... یا ...was cleaned... . در ...Continuous passive... می‌گوییم: ...is being cleaned... . در ...Perfect passive... می‌گوییم: ...has been cleaned... . و در ...Modal passive... می‌گوییم: ...can be done... یا ...must be finished... .",
      audioSrc: audio("summary"),
      points: [
        "Passive focus: the receiver of the action",
        "Core form -> be + past participle",
        "Simple passive -> is / are / was / were + V3",
        "Continuous passive -> be + being + V3",
        "Perfect passive -> have / has / had been + V3",
        "Future passive -> will be / will have been + V3",
        "Modal passive -> modal + be + V3",
      ],
    },
    {
      id: "outro",
      type: "hero",
      durationInFrames: 330,
      eyebrow: "AI Language Learning",
      title: "LangAgent.ir",
      subtitle: "Learn grammar, practice examples, and speak with confidence.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "این هم از ...Passive Voice... برای همه زمان‌های اصلی انگلیسی. برای درس‌های بیشتر، تمرین هدفمند و یادگیری سریع‌تر، ...LangAgent.ir... را دنبال کنید.",
      audioSrc: audio("outro"),
    },
  ],
};
