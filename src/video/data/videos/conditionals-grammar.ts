import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

export const conditionalsGrammarLesson: ProjectVideo = {
  id: "conditionals-grammar",
  projectId: "english-lessons",
  title: "Conditionals Grammar",
  description:
    "English grammar lesson covering zero, first, second, third, and mixed conditionals.",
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
      durationInFrames: 420,
      eyebrow: "English Grammar",
      title: "Conditionals Grammar",
      subtitle:
        "Zero, First, Second, Third, and Mixed Conditionals in one clear map.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام بچه‌ها! به LangAgent.ir خوش اومدید. توی این ویدیو قراره شرطی‌ها در انگلیسی رو کامل و ساده یاد بگیریم: ...Zero Conditional...، ...First Conditional...، ...Second Conditional...، ...Third Conditional... و در آخر ...Mixed Conditionals....",
      audioSrc: "audio/conditionals-grammar/intro.mp3",
    },
    {
      id: "main-idea",
      type: "split-message",
      durationInFrames: 520,
      title: "What is a conditional?",
      leftTitle: "Condition",
      leftBody: "The if-part explains the situation.\nIf it rains...",
      rightTitle: "Result",
      rightBody: "The main clause explains what happens.\n...we stay home.",
      voiceover:
        "اول اصل ماجرا رو ببینیم. جمله شرطی دو بخش دارد: بخش شرط، که معمولاً با if شروع می‌شود، و بخش نتیجه، که می‌گوید اگر آن شرط اتفاق بیفتد چه می‌شود.",
      audioSrc: "audio/conditionals-grammar/main-idea.mp3",
    },
    {
      id: "conditionals-map",
      type: "tutorial-cards",
      durationInFrames: 680,
      title: "The conditional map",
      voiceover:
        "برای اینکه شرطی‌ها قاطی نشوند، آن‌ها را با زمان و معنی جدا کنید. Zero برای حقیقت‌های همیشگی است. First برای احتمال واقعی در آینده است. Second برای موقعیت خیالی یا بعید است. Third برای گذشته‌ای است که دیگر قابل تغییر نیست.",
      audioSrc: "audio/conditionals-grammar/conditionals-map.mp3",
      cards: [
        {
          label: "Zero",
          example: "Facts and general truths",
        },
        {
          label: "First",
          example: "Real future possibility",
        },
        {
          label: "Second",
          example: "Imaginary or unlikely now",
        },
        {
          label: "Third",
          example: "Imaginary past result",
        },
      ],
    },
    {
      id: "zero-conditional",
      type: "formula-examples",
      durationInFrames: 610,
      title: "Zero Conditional",
      formula: "If + present simple, present simple",
      note: "Use it for facts, rules, and things that are always true.",
      voiceover:
        "Zero Conditional برای حقیقت‌ها، قوانین و نتیجه‌های همیشگی استفاده می‌شود. ساختارش این است: if به اضافه present simple، و بعد دوباره present simple. مثلا اگر آب به صد درجه برسد، می‌جوشد.",
      audioSrc: "audio/conditionals-grammar/zero-conditional.mp3",
      examples: [
        "If water reaches 100 degrees, it boils.",
        "If you heat ice, it melts.",
        "If people eat too much, they gain weight.",
      ],
    },
    {
      id: "first-conditional",
      type: "formula-examples",
      durationInFrames: 620,
      title: "First Conditional",
      formula: "If + present simple, will + base verb",
      note: "Use it for real possibilities in the future.",
      voiceover:
        "First Conditional برای آینده‌ای است که واقعی و ممکن است. در بخش if از present simple استفاده می‌کنیم، اما در بخش نتیجه will و شکل ساده فعل می‌آید. مثلا اگر باران ببارد، ما در خانه می‌مانیم.",
      audioSrc: "audio/conditionals-grammar/first-conditional.mp3",
      examples: [
        "If it rains, we will stay home.",
        "If she studies, she will pass.",
        "If you call me, I will help you.",
      ],
    },
    {
      id: "second-conditional",
      type: "formula-examples",
      durationInFrames: 650,
      title: "Second Conditional",
      formula: "If + past simple, would + base verb",
      note: "Use it for unreal, imaginary, or unlikely situations now.",
      voiceover:
        "Second Conditional درباره موقعیت‌های خیالی، غیرواقعی یا خیلی بعید در حال یا آینده است. ساختار آن if به اضافه past simple، و بعد would به اضافه شکل ساده فعل است. مثلا اگر پول بیشتری داشتم، سفر می‌کردم.",
      audioSrc: "audio/conditionals-grammar/second-conditional.mp3",
      examples: [
        "If I had more money, I would travel.",
        "If he knew the answer, he would tell us.",
        "If I were you, I would apologize.",
      ],
    },
    {
      id: "third-conditional",
      type: "formula-examples",
      durationInFrames: 670,
      title: "Third Conditional",
      formula: "If + past perfect, would have + past participle",
      note: "Use it for an unreal result in the past.",
      voiceover:
        "Third Conditional برای گذشته‌ای است که اتفاق نیفتاده و دیگر قابل تغییر نیست. در بخش if از past perfect استفاده می‌کنیم، و در بخش نتیجه would have به اضافه قسمت سوم فعل می‌آوریم.",
      audioSrc: "audio/conditionals-grammar/third-conditional.mp3",
      examples: [
        "If I had studied, I would have passed.",
        "If she had left earlier, she would have arrived on time.",
        "If they had listened, they would have understood.",
      ],
    },
    {
      id: "mixed-conditionals",
      type: "split-message",
      durationInFrames: 660,
      title: "Mixed Conditionals",
      leftTitle: "Past condition -> now",
      leftBody:
        "If I had learned coding,\nI would have a better job now.",
      rightTitle: "Now condition -> past",
      rightBody:
        "If I were more careful,\nI would not have made that mistake.",
      voiceover:
        "حالا می‌رسیم به Mixed Conditionals. اینجا زمان شرط و زمان نتیجه با هم فرق دارند. گاهی شرط در گذشته است اما نتیجه الان دیده می‌شود. گاهی هم یک ویژگی یا وضعیت الان را تصور می‌کنیم و نتیجه‌اش را در گذشته می‌بینیم.",
      audioSrc: "audio/conditionals-grammar/mixed-conditionals.mp3",
    },
    {
      id: "comma-rule",
      type: "split-message",
      durationInFrames: 480,
      title: "Comma rule",
      leftTitle: "If first",
      leftBody: "If it rains, we will stay home.\nUse a comma.",
      rightTitle: "Result first",
      rightBody: "We will stay home if it rains.\nNo comma needed.",
      voiceover:
        "یک نکته نوشتاری مهم: اگر جمله با if شروع شود، بعد از بخش شرط کاما می‌گذاریم. اما اگر اول نتیجه را بگوییم و بخش if آخر جمله بیاید، معمولاً کاما لازم نیست.",
      audioSrc: "audio/conditionals-grammar/comma-rule.mp3",
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 520,
      title: "Quick practice",
      question: "Which sentence is Third Conditional?",
      revealAtFrame: 70,
      voiceover:
        "حالا یک تمرین کوتاه. کدام جمله Third Conditional است؟ جواب درست گزینه B است، چون ساختار آن if به اضافه past perfect، و بعد would have به اضافه قسمت سوم فعل است.",
      audioSrc: "audio/conditionals-grammar/quick-practice.mp3",
      audioOffsetInFrames: 55,
      choices: [
        {
          label: "A",
          text: "If I see him, I will tell him.",
        },
        {
          label: "B",
          text: "If I had seen him, I would have told him.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 620,
      title: "Conditionals Summary",
      voiceover:
        "بیایید سریع جمع‌بندی کنیم. Zero برای حقیقت‌هاست. First برای احتمال واقعی آینده است. Second برای موقعیت خیالی یا بعید است. Third برای گذشته غیرواقعی است. و Mixed وقتی است که زمان شرط و نتیجه با هم فرق دارند.",
      audioSrc: "audio/conditionals-grammar/summary.mp3",
      points: [
        "Zero -> If + present, present",
        "First -> If + present, will + verb",
        "Second -> If + past, would + verb",
        "Third -> If + past perfect, would have + V3",
        "Mixed -> one time in the condition, another in the result",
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
        "این هم از شرطی‌ها در انگلیسی. برای یادگیری بیشتر، تمرین هدفمند و پیشرفت سریع‌تر، LangAgent.ir را دنبال کنید.",
      audioSrc: "audio/conditionals-grammar/outro.mp3",
    },
  ],
};
