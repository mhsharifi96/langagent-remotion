import type { ProjectVideo } from "../../types";
import { landscapeFormat } from "../formats";
import { englishLessonTheme } from "../themes";

const audio = (name: string) => `audio/modal-verbs-going-to-used-to/${name}.mp3`;

export const modalVerbsGoingToUsedToLesson: ProjectVideo = {
  id: "modal-verbs-going-to-used-to",
  projectId: "english-lessons",
  title: "Modal Verbs, Going To, Used To",
  description:
    "Complete English grammar tutorial for modal verbs, going to, and used to.",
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
      durationInFrames: 660,
      eyebrow: "Complete Grammar Guide",
      title: "Modal Verbs, Going To, Used To",
      subtitle:
        "Ability, possibility, advice, obligation, future plans, and past habits.",
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover:
        "سلام! به LangAgent.ir خوش اومدید. توی این درس، همه مودال ورب‌های مهم انگلیسی رو با کاربردهاشون یاد می‌گیریم؛ بعد هم going to برای آینده و used to برای عادت‌های گذشته رو کامل و ساده بررسی می‌کنیم.",
      audioSrc: audio("intro"),
    },
    {
      id: "modal-core-rule",
      type: "formula-examples",
      durationInFrames: 690,
      title: "Modal verb core rule",
      formula: "Subject + modal + base verb",
      note: "No to, no s, no ed after a modal verb.",
      voiceover:
        "قانون اصلی مودال‌ها خیلی ساده است. بعد از modal verb، همیشه شکل ساده فعل میاد. نه to میاریم، نه s سوم شخص، نه ed. مثلاً می‌گیم She can swim، نه She can swims. و می‌گیم They must go، نه must to go.",
      audioSrc: audio("modal-core-rule"),
      examples: [
        "She can swim.",
        "They must go.",
        "He should study.",
        "We might travel.",
      ],
    },
    {
      id: "can-uses",
      type: "tutorial-cards",
      durationInFrames: 860,
      title: "Can: main uses",
      voiceover:
        "اول can. از can برای توانایی استفاده می‌کنیم: I can drive. برای اجازه غیررسمی: Can I sit here? برای امکان یا احتمال عمومی: It can get cold here. و برای درخواست یا پیشنهاد ساده: Can you help me? یا I can call you.",
      audioSrc: audio("can-uses"),
      cards: [
        {
          label: "Ability",
          example: "I can drive.",
        },
        {
          label: "Permission",
          example: "Can I sit here?",
        },
        {
          label: "General possibility",
          example: "It can get cold here.",
        },
        {
          label: "Request / offer",
          example: "Can you help me?",
        },
      ],
    },
    {
      id: "could-uses",
      type: "tutorial-cards",
      durationInFrames: 880,
      title: "Could: main uses",
      voiceover:
        "Could هم چند کاربرد مهم داره. برای توانایی در گذشته: I could swim when I was five. برای درخواست مودبانه: Could you open the door? برای پیشنهاد: We could try again. و برای احتمال ضعیف‌تر: It could rain later.",
      audioSrc: audio("could-uses"),
      cards: [
        {
          label: "Past ability",
          example: "I could swim at five.",
        },
        {
          label: "Polite request",
          example: "Could you open the door?",
        },
        {
          label: "Suggestion",
          example: "We could try again.",
        },
        {
          label: "Weak possibility",
          example: "It could rain later.",
        },
      ],
    },
    {
      id: "may-might-uses",
      type: "tutorial-cards",
      durationInFrames: 870,
      title: "May and might",
      voiceover:
        "May و might بیشتر برای احتمال استفاده میشن. May معمولاً کمی رسمی‌تر یا کمی محتمل‌تره: She may come. Might احتمال ضعیف‌تر یا محتاطانه‌تر میده: She might come. May برای اجازه رسمی هم میاد: May I leave? و در جمله‌های دعایی هم کاربرد داره: May you be happy.",
      audioSrc: audio("may-might-uses"),
      cards: [
        {
          label: "Possibility",
          example: "She may come.",
        },
        {
          label: "Lower chance",
          example: "She might come.",
        },
        {
          label: "Formal permission",
          example: "May I leave?",
        },
        {
          label: "Wish",
          example: "May you be happy.",
        },
      ],
    },
    {
      id: "must-have-to",
      type: "split-message",
      durationInFrames: 760,
      title: "Must vs have to",
      leftTitle: "Must",
      leftBody: "Strong obligation or strong deduction.\nYou must wear a seatbelt.\nHe must be tired.",
      rightTitle: "Have to",
      rightBody: "Rules, facts, or outside necessity.\nI have to work tomorrow.\nDo you have to leave?",
      voiceover:
        "حالا must و have to. Must برای اجبار قوی یا نتیجه‌گیری قوی استفاده میشه: You must wear a seatbelt، یا He must be tired. Have to بیشتر برای قانون، شرایط بیرونی، یا اجبار واقعی میاد: I have to work tomorrow. در سوال و منفی، have to مثل فعل معمولی با do و does کار می‌کنه.",
      audioSrc: audio("must-have-to"),
    },
    {
      id: "prohibition-no-necessity",
      type: "split-message",
      durationInFrames: 760,
      title: "Mustn't vs don't have to",
      leftTitle: "Mustn't",
      leftBody: "Prohibition: it is not allowed.\nYou mustn't smoke here.",
      rightTitle: "Don't have to",
      rightBody: "No necessity: it is optional.\nYou don't have to come.",
      voiceover:
        "یک تفاوت خیلی مهم: mustn't یعنی ممنوعه و اجازه نداری. You mustn't smoke here یعنی اینجا نباید سیگار بکشی. اما don't have to یعنی لازم نیست، اختیاریه. You don't have to come یعنی لازم نیست بیای، ولی اگر خواستی می‌تونی.",
      audioSrc: audio("prohibition-no-necessity"),
    },
    {
      id: "advice-modals",
      type: "tutorial-cards",
      durationInFrames: 850,
      title: "Advice modals",
      voiceover:
        "برای نصیحت و پیشنهاد، چند انتخاب داریم. Should رایج‌ترین گزینه است: You should rest. Ought to رسمی‌تر یا قوی‌تره: You ought to apologize. Had better هشدار یا توصیه فوری میده: You'd better hurry. و could پیشنهاد نرم و آزادانه است: You could ask Sara.",
      audioSrc: audio("advice-modals"),
      cards: [
        {
          label: "Should",
          example: "You should rest.",
        },
        {
          label: "Ought to",
          example: "You ought to apologize.",
        },
        {
          label: "Had better",
          example: "You'd better hurry.",
        },
        {
          label: "Could",
          example: "You could ask Sara.",
        },
      ],
    },
    {
      id: "will-would-shall",
      type: "tutorial-cards",
      durationInFrames: 910,
      title: "Will, would, shall",
      voiceover:
        "Will برای تصمیم لحظه‌ای، قول، پیشنهاد، پیش‌بینی، و عادت‌های معمول میاد: I'll help you. Would برای درخواست مودبانه، موقعیت فرضی، عادت گذشته، و آینده در گذشته استفاده میشه: Would you help me? I would visit my grandma. Shall بیشتر با I و we برای پیشنهاد یا سوال رسمی میاد: Shall we start?",
      audioSrc: audio("will-would-shall"),
      cards: [
        {
          label: "Will",
          example: "I'll help you.",
        },
        {
          label: "Would",
          example: "Would you help me?",
        },
        {
          label: "Past habit",
          example: "We would play outside.",
        },
        {
          label: "Shall",
          example: "Shall we start?",
        },
      ],
    },
    {
      id: "need-and-able-to",
      type: "tutorial-cards",
      durationInFrames: 850,
      title: "Semi-modals",
      voiceover:
        "چند ساختار شبیه مودال هم خیلی مهمن. Need to یعنی لازم بودن: I need to study. Be able to یعنی توانستن در زمان‌های مختلف: I will be able to help. Be supposed to یعنی انتظار یا قانون نرم: You are supposed to arrive early. و be allowed to یعنی اجازه داشتن: We are allowed to park here.",
      audioSrc: audio("need-and-able-to"),
      cards: [
        {
          label: "Need to",
          example: "I need to study.",
        },
        {
          label: "Be able to",
          example: "I will be able to help.",
        },
        {
          label: "Be supposed to",
          example: "You are supposed to arrive early.",
        },
        {
          label: "Be allowed to",
          example: "We are allowed to park here.",
        },
      ],
    },
    {
      id: "negative-questions",
      type: "negative-formulas",
      durationInFrames: 780,
      title: "Negatives and questions",
      voiceover:
        "برای منفی کردن مودال‌ها، not رو بعد از مودال میاریم: cannot، should not، might not. برای سوال، مودال اول جمله میاد: Can you drive? Should we wait? دقت کنید که با have to و need to معمولاً از do و does استفاده می‌کنیم: Do you have to go? یا She doesn't need to wait.",
      audioSrc: audio("negative-questions"),
      formulas: [
        "Subject + modal + not + base verb",
        "Modal + subject + base verb?",
        "Do / Does + subject + have to / need to?",
      ],
      examples: [
        "She can't drive.",
        "You shouldn't worry.",
        "Can you help me?",
        "Do we have to pay?",
      ],
    },
    {
      id: "going-to",
      type: "formula-examples",
      durationInFrames: 840,
      title: "Going to",
      formula: "am / is / are + going to + base verb",
      note: "Use it for plans and predictions with present evidence.",
      voiceover:
        "حالا going to. ساختارش اینه: am، is یا are، بعد going to، بعد شکل ساده فعل. Going to برای برنامه و تصمیم قبلی استفاده میشه: I'm going to study tonight. و برای پیش‌بینی بر اساس نشانه‌های الان: Look at the clouds. It's going to rain.",
      audioSrc: audio("going-to"),
      examples: [
        "I'm going to study tonight.",
        "She's going to call us.",
        "It's going to rain.",
        "Are you going to join?",
      ],
    },
    {
      id: "going-to-vs-will",
      type: "split-message",
      durationInFrames: 760,
      title: "Going to vs will",
      leftTitle: "Going to",
      leftBody: "A plan already exists, or evidence is visible.\nI'm going to buy a laptop.",
      rightTitle: "Will",
      rightBody: "Instant decision, promise, offer, or general prediction.\nI'll call you now.",
      voiceover:
        "فرق going to و will اینه: going to معمولاً برای برنامه‌ایه که از قبل داریم، یا نشانه‌ای که الان می‌بینیم. Will برای تصمیم لحظه‌ای، قول، پیشنهاد، یا پیش‌بینی عمومی استفاده میشه. مثلاً: I'll call you now یعنی همین الان تصمیم گرفتم تماس بگیرم.",
      audioSrc: audio("going-to-vs-will"),
    },
    {
      id: "used-to",
      type: "formula-examples",
      durationInFrames: 840,
      title: "Used to",
      formula: "Subject + used to + base verb",
      note: "Past habit or past state that is not true now.",
      voiceover:
        "Used to برای عادت یا وضعیت گذشته است که الان دیگه درست نیست. ساختارش: فاعل، used to، و شکل ساده فعل. مثلاً I used to live in Shiraz یعنی قبلاً شیراز زندگی می‌کردم، اما الان نه. She used to play tennis یعنی قبلاً تنیس بازی می‌کرد.",
      audioSrc: audio("used-to"),
      examples: [
        "I used to live in Shiraz.",
        "She used to play tennis.",
        "We used to be neighbors.",
        "He used to smoke.",
      ],
    },
    {
      id: "used-to-forms",
      type: "question-formulas",
      durationInFrames: 760,
      title: "Used to forms",
      voiceover:
        "در منفی و سوالی، چون did داریم، used به use تبدیل میشه. منفی: I didn't use to drink coffee. سوالی: Did you use to live here? اما در جمله مثبت، used to با d نوشته و تلفظ میشه.",
      audioSrc: audio("used-to-forms"),
      formulas: [
        "Positive: subject + used to + base verb",
        "Negative: didn't use to + base verb",
        "Question: Did + subject + use to + base verb?",
      ],
      examples: [
        "I used to walk to school.",
        "I didn't use to like coffee.",
        "Did you use to live here?",
        "Where did she use to work?",
      ],
    },
    {
      id: "modal-perfect",
      type: "formula-examples",
      durationInFrames: 850,
      title: "Modal perfect",
      formula: "modal + have + past participle",
      note: "Use it to talk about past possibility, regret, or deduction.",
      voiceover:
        "برای حرف زدن درباره گذشته با مودال‌ها، از modal perfect استفاده می‌کنیم: modal، بعد have، بعد قسمت سوم فعل. Must have یعنی حتماً اتفاق افتاده: He must have left. Might have یعنی شاید اتفاق افتاده. Should have برای پشیمانی یا انتقاد است: You should have called.",
      audioSrc: audio("modal-perfect"),
      examples: [
        "He must have left.",
        "She might have forgotten.",
        "You should have called.",
        "They could have won.",
      ],
    },
    {
      id: "quick-practice",
      type: "practice",
      durationInFrames: 660,
      title: "Quick practice",
      question: "Choose the best sentence:",
      revealAtFrame: 70,
      voiceover:
        "حالا یک تمرین کوتاه. کدوم جمله بهتره؟ گزینه دوم درست است: I didn't use to drink coffee. چون بعد از did، فعل به شکل ساده میاد و used to تبدیل میشه به use to.",
      audioSrc: audio("quick-practice"),
      audioOffsetInFrames: 70,
      choices: [
        {
          label: "A",
          text: "I didn't used to drink coffee.",
        },
        {
          label: "B",
          text: "I didn't use to drink coffee.",
          correct: true,
        },
      ],
    },
    {
      id: "summary",
      type: "summary",
      durationInFrames: 720,
      title: "Modal verbs summary",
      voiceover:
        "خلاصه درس: بعد از مودال‌ها فعل ساده میاد. Can برای توانایی و اجازه، could برای گذشته یا ادب، may و might برای احتمال، must و have to برای اجبار، should برای نصیحت، will و going to برای آینده، و used to برای عادت یا وضعیت گذشته است. برای گذشته با مودال‌ها هم از modal plus have plus قسمت سوم فعل استفاده می‌کنیم.",
      audioSrc: audio("summary"),
      points: [
        "Modal + base verb",
        "Can / could -> ability, permission, request",
        "May / might -> possibility",
        "Must / have to -> obligation",
        "Should / ought to -> advice",
        "Going to -> plans and evidence",
        "Used to -> past habit or past state",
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
      audioSrc: audio("outro"),
    },
  ],
};
