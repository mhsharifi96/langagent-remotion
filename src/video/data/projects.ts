import type { Project, ProjectVideo, Theme, VideoFormat } from "../types";

export const landscapeFormat: VideoFormat = {
  width: 1280,
  height: 720,
  fps: 30,
};

export const langAgentTheme: Theme = {
  background: "#10131a",
  surface: "#f4f1e8",
  primary: "#4cc9a7",
  secondary: "#f0b35a",
  accent: "#e85d75",
  text: "#ffffff",
  mutedText: "#c7ced8",
};

export const englishLessonTheme: Theme = {
  background: "#f7fbff",
  surface: "#ffffff",
  primary: "#2563eb",
  secondary: "#f59e0b",
  accent: "#10b981",
  text: "#132033",
  mutedText: "#506070",
};

const langAgentOverview: ProjectVideo = {
  id: "langagent-overview",
  projectId: "langagent",
  title: "LangAgent Overview",
  description: "A reusable sample video that demonstrates the architecture.",
  format: landscapeFormat,
  theme: langAgentTheme,
  scenes: [
    {
      id: "intro",
      type: "hero",
      durationInFrames: 90,
      eyebrow: "LangAgent",
      title: "Build agents around your product workflow",
      subtitle: "Turn features, use cases, and launches into generated videos.",
    },
    {
      id: "features",
      type: "feature-list",
      durationInFrames: 150,
      title: "Each video can tell a different story",
      features: [
        {
          label: "Feature promos",
          description: "Highlight one capability without depending on earlier videos.",
        },
        {
          label: "Launch explainers",
          description: "Sequence problem, solution, proof, and call to action.",
        },
        {
          label: "Product updates",
          description: "Swap the data while keeping your motion system consistent.",
        },
      ],
    },
    {
      id: "architecture",
      type: "split-message",
      durationInFrames: 120,
      title: "Use structure, not copied compositions",
      leftTitle: "Project data",
      leftBody: "Defines products, features, copy, colors, and render formats.",
      rightTitle: "Scene renderer",
      rightBody: "Turns unrelated stories into consistent Remotion timelines.",
    },
    {
      id: "outro",
      type: "outro",
      durationInFrames: 75,
      title: "Add the next video by adding data",
      cta: "Render: langagent-overview",
    },
  ],
};

const simplePresentTenseLesson: ProjectVideo = {
  id: "simple-present-tense",
  projectId: "english-lessons",
  title: "Simple Present Tense",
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
      durationInFrames: 270,
      eyebrow: "Learn English Smarter",
      title: "Simple Present Tense",
      subtitle: "Habits, routines, facts, and general truths.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام! به LangAgent.ir خوش اومدید. امروز می‌خوایم زمان حال ساده یا همون Simple Present رو یاد بگیریم. این زمان برای صحبت درباره عادت‌ها، کارهای روزمره و حقایق کلی استفاده میشه.",
      audioSrc: "audio/simple-present/intro.mp3",
    },
    {
      id: "uses",
      type: "tutorial-cards",
      durationInFrames: 540,
      title: "When do we use it?",
      voiceover:
        "خب، کِی از زمان حال ساده استفاده می‌کنیم؟ وقتی می‌خوایم درباره عادت‌ها، کارهای روتین و روزمره و حقایق علمی یا همیشگی صحبت کنیم.",
      audioSrc: "audio/simple-present/uses.mp3",
      cards: [
        {
          label: "Habits",
          example: "I drink coffee every morning.",
        },
        {
          label: "Routines",
          example: "She goes to school at 8.",
        },
        {
          label: "Facts",
          example: "Water boils at 100°C.",
        },
        {
          label: "General truths",
          example: "The sun rises in the east.",
        },
      ],
    },
    {
      id: "base-structure",
      type: "formula-examples",
      durationInFrames: 480,
      title: "Sentence structure",
      formula: "Subject + Verb + Object",
      note: "For I, you, we, and they, use the base verb.",
      voiceover:
        "ساختار جملات چطوریه؟ خیلی ساده‌ست! برای ضمایر من، تو، ما و آن‌ها یعنی I, you, we و they فقط کافیه از شکل ساده فعل استفاده کنیم.",
      audioSrc: "audio/simple-present/base-structure.mp3",
      examples: [
        "I play football.",
        "You study English.",
        "We live in London.",
        "They work every day.",
      ],
    },
    {
      id: "third-person-rule",
      type: "formula-examples",
      durationInFrames: 450,
      title: "He / She / It rule",
      formula: "He / She / It + Verb + s/es",
      note: "Add s or es to the verb.",
      voiceover:
        "اما یه قانون مهم برای سوم شخص مفرد یعنی He, She و It داریم! برای این ضمایر، باید به آخر فعل یه s یا es اضافه کنیم.",
      audioSrc: "audio/simple-present/third-person-rule.mp3",
      examples: [
        "He plays football.",
        "She studies English.",
        "It rains a lot.",
      ],
    },
    {
      id: "negative-sentences",
      type: "negative-formulas",
      durationInFrames: 600,
      title: "Negative sentences",
      voiceover:
        "برای منفی کردن جملات، از do not و does not استفاده می‌کنیم. یادتون باشه، وقتی does not میاد، اون s یا es از آخر فعل اصلی حذف میشه و فعل به حالت ساده برمی‌گرده.",
      audioSrc: "audio/simple-present/negative-sentences.mp3",
      formulas: [
        "I / You / We / They + do not + verb",
        "He / She / It + does not + verb",
      ],
      examples: [
        "I do not like tea.",
        "They do not work on Sunday.",
        "She does not play tennis.",
        "He does not eat meat.",
      ],
    },
    {
      id: "questions",
      type: "question-formulas",
      durationInFrames: 540,
      title: "Questions",
      voiceover:
        "سوالی کردن هم خیلی راحته. فقط کافیه do یا does رو بیاریم اول جمله، و قبل از فاعل قرار بدیم.",
      audioSrc: "audio/simple-present/questions.mp3",
      formulas: [
        "Do + I / you / we / they + verb?",
        "Does + he / she / it + verb?",
      ],
      examples: [
        "Do you speak English?",
        "Do they live here?",
        "Does she like music?",
        "Does he work today?",
      ],
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 300,
      title: "Quick practice",
      question: "Choose the correct sentence:",
      revealAtFrame: 60,
      voiceover:
        "حالا یه تمرین کوتاه! به نظرتون کدوم جمله درسته؟ ... بله، جواب درست گزینه دومه: She plays football. چون برای she حتماً باید s سوم شخص بیاریم.",
      audioSrc: "audio/simple-present/quick-practice.mp3",
      audioOffsetInFrames: 60,
      choices: [
        {
          label: "A",
          text: "She play football.",
        },
        {
          label: "B",
          text: "She plays football.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 420,
      title: "Simple Present Summary",
      voiceover:
        "عالی بود خسته نباشید! حالا دیگه شما زمان حال ساده و کاربردهاش رو به خوبی یاد گرفتید. این نکات رو حتماً مرور کنید.",
      audioSrc: "audio/simple-present/summary.mp3",
      points: [
        "Simple Present = habits, routines, facts",
        "I / You / We / They -> base verb",
        "He / She / It -> verb + s/es",
        "Negative -> do not / does not",
        "Question -> do / does",
      ],
    },
  ],
};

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
        "سلام بچه‌ها! به LangAgent خیلی خوش اومدید. امروز قراره فرق بین زمان حال ساده و حال استمراری رو خیلی ساده و کاربردی یاد بگیریم. این دو زمان ممکنه شبیه هم به نظر برسن، اما هر کدوم برای موقعیت‌های کاملاً متفاوتی استفاده میشن.",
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
      type: "outro",
      durationInFrames: 240,
      title: "LangAgent.ir",
      cta: "Learn English Like a Pro",
      voiceover:
        "یادگیری زبان با هوش مصنوعی. حرفه‌ای زبان رو یاد بگیر! به سایت LangAgent.ir مراجعه کنید و حرفه‌ای بیاموزید.",
      audioSrc: "audio/simple-present-vs-continuous/outro.mp3",
    },
  ],
};

export const projects: readonly Project[] = [
  {
    id: "langagent",
    name: "LangAgent",
    videos: [langAgentOverview],
  },
  {
    id: "english-lessons",
    name: "English Lessons",
    videos: [
      simplePresentTenseLesson,
      presentContinuousLesson,
      simplePresentVsContinuousLesson,
    ],
  },
];

export const videos: readonly ProjectVideo[] = projects.flatMap(
  (project) => project.videos,
);
