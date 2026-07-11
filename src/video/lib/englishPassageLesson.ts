import type { AspectRatio } from "../data/formats";
import { getFormatForAspectRatio } from "../data/formats";
import { englishLessonTheme } from "../data/themes";
import type {
  PassageGrammarNote,
  PassagePhraseItem,
  PassagePronunciationTip,
  PassageSentenceTiming,
  PassageVocabularyItem,
  ProjectVideo,
  Theme,
  VideoScene,
} from "../types";

export type EnglishPassageLessonInput = {
  readonly id?: string;
  readonly projectId?: string;
  readonly title: string;
  readonly topic?: string;
  readonly text: string;
  readonly voice: "en-US" | "en-GB" | string;
  readonly difficulty: "A2" | "B1" | "B2" | "C1" | string;
  readonly theme: "light" | "dark";
  readonly aspectRatio: AspectRatio;
};

const fps = 30;

const stopWords = new Set([
  "about",
  "after",
  "again",
  "also",
  "because",
  "before",
  "could",
  "every",
  "from",
  "have",
  "into",
  "more",
  "should",
  "some",
  "than",
  "that",
  "their",
  "them",
  "then",
  "there",
  "these",
  "they",
  "this",
  "those",
  "through",
  "very",
  "when",
  "where",
  "which",
  "while",
  "with",
  "would",
  "your",
]);

const vocabularyLexicon: Record<string, PassageVocabularyItem> = {
  achieve: {
    word: "achieve",
    ipa: "/əˈtʃiːv/",
    partOfSpeech: "verb",
    meaning: "To successfully reach a goal.",
    definition: "To do something you worked for.",
    example: "She achieved her dream.",
    pronunciationTip: "Stress the second syllable: a-CHIEVE.",
  },
  attention: {
    word: "attention",
    ipa: "/əˈtenʃən/",
    partOfSpeech: "noun",
    meaning: "Careful listening, watching, or thinking.",
    definition: "Focus on one person, thing, or idea.",
    example: "Please pay attention to the speaker.",
    pronunciationTip: "The middle syllable is strongest: a-TEN-tion.",
  },
  confident: {
    word: "confident",
    ipa: "/ˈkɑːnfɪdənt/",
    partOfSpeech: "adjective",
    meaning: "Feeling sure about your ability.",
    definition: "Not afraid because you believe you can do it.",
    example: "I feel more confident when I practice.",
    pronunciationTip: "Stress the first syllable: CON-fi-dent.",
  },
  english: {
    word: "English",
    ipa: "/ˈɪŋɡlɪʃ/",
    partOfSpeech: "noun / adjective",
    meaning: "The English language, or something related to it.",
    definition: "The language people use in countries such as the United States and the United Kingdom.",
    example: "I practice English every day.",
    pronunciationTip: "Stress the first syllable: ENG-lish.",
  },
  improve: {
    word: "improve",
    ipa: "/ɪmˈpruːv/",
    partOfSpeech: "verb",
    meaning: "To become better.",
    definition: "To make progress or get stronger at something.",
    example: "Daily listening can improve your English.",
    pronunciationTip: "Stress the second syllable: im-PROVE.",
  },
  mistake: {
    word: "mistake",
    ipa: "/mɪˈsteɪk/",
    partOfSpeech: "noun",
    meaning: "Something that is wrong or not correct.",
    definition: "An error.",
    example: "Do not worry about every small mistake.",
    pronunciationTip: "Stress the second syllable: mis-TAKE.",
  },
  opportunity: {
    word: "opportunity",
    ipa: "/ˌɑːpərˈtuːnəti/",
    partOfSpeech: "noun",
    meaning: "A chance to do something useful.",
    definition: "A good moment or situation for action.",
    example: "Every conversation is an opportunity to learn.",
    pronunciationTip: "The main stress is on TOO.",
  },
  practice: {
    word: "practice",
    ipa: "/ˈpræktɪs/",
    partOfSpeech: "noun / verb",
    meaning: "Repeated training to get better.",
    definition: "Doing something again and again to improve.",
    example: "Short practice every day builds fluency.",
    pronunciationTip: "Keep the first vowel short: PRAK-tis.",
  },
  pronounce: {
    word: "pronounce",
    ipa: "/prəˈnaʊns/",
    partOfSpeech: "verb",
    meaning: "To say a word correctly.",
    definition: "To make the sounds of a word.",
    example: "Can you pronounce this word?",
    pronunciationTip: "Stress the second syllable: pro-NOUNCE.",
  },
  quickly: {
    word: "quickly",
    ipa: "/ˈkwɪkli/",
    partOfSpeech: "adverb",
    meaning: "Fast; in a short time.",
    definition: "With speed.",
    example: "She answered quickly.",
    pronunciationTip: "Do not add an extra vowel after quick.",
  },
  understand: {
    word: "understand",
    ipa: "/ˌʌndərˈstænd/",
    partOfSpeech: "verb",
    meaning: "To know the meaning of something.",
    definition: "To get the idea.",
    example: "I understand the sentence now.",
    pronunciationTip: "Stress the final syllable: under-STAND.",
  },
};

const phraseLexicon: readonly PassagePhraseItem[] = [
  {
    phrase: "snowed under with work",
    meaning: "To have too much work to do.",
    usage: "Native speakers use it when someone feels overloaded or extremely busy.",
    example: "Emma was snowed under with work at the technology company.",
  },
  {
    phrase: "stay ahead of the game",
    meaning: "To remain more prepared or successful than others.",
    usage: "Used in work, business, school, and competitive situations.",
    example: "She worked late to stay ahead of the game.",
  },
  {
    phrase: "take it easy",
    meaning: "To relax or avoid working too hard.",
    usage: "Used as friendly advice when someone is tired or stressed.",
    example: "Her friends told her to take it easy.",
  },
  {
    phrase: "going from bad to worse",
    meaning: "A bad situation is becoming even worse.",
    usage: "Used when several problems happen one after another.",
    example: "Everything was going from bad to worse that morning.",
  },
  {
    phrase: "look on the bright side",
    meaning: "To focus on the positive part of a difficult situation.",
    usage: "Used to encourage optimism.",
    example: "Emma decided to look on the bright side.",
  },
  {
    phrase: "out of the blue",
    meaning: "Suddenly and unexpectedly.",
    usage: "Used when something happens without warning.",
    example: "She met an old friend out of the blue.",
  },
  {
    phrase: "put all your eggs in one basket",
    meaning: "To depend on only one plan, person, or thing.",
    usage: "Used as advice about avoiding risk.",
    example: "Do not put all your eggs in one basket.",
  },
  {
    phrase: "turn over a new leaf",
    meaning: "To start behaving in a better or different way.",
    usage: "Used when someone decides to make a positive life change.",
    example: "Emma decided to turn over a new leaf.",
  },
  {
    phrase: "every cloud has a silver lining",
    meaning: "Every difficult situation can have something positive in it.",
    usage: "Used to express hope after a problem.",
    example: "She remembered that every cloud has a silver lining.",
  },
  {
    phrase: "a little",
    meaning: "A small amount.",
    usage: "Native speakers use it to make a statement softer.",
    example: "I am a little tired.",
  },
  {
    phrase: "as soon as",
    meaning: "Immediately after something happens.",
    usage: "Used to connect two actions in time.",
    example: "Call me as soon as you arrive.",
  },
  {
    phrase: "at the same time",
    meaning: "Together or during the same moment.",
    usage: "Used when two things happen together.",
    example: "Listen and read at the same time.",
  },
  {
    phrase: "every day",
    meaning: "On each day.",
    usage: "Used for routines and habits.",
    example: "She studies English every day.",
  },
  {
    phrase: "in order to",
    meaning: "For the purpose of doing something.",
    usage: "Used before a verb to explain a goal.",
    example: "I listen in order to improve.",
  },
  {
    phrase: "look after",
    meaning: "To take care of someone or something.",
    usage: "Used for care and responsibility.",
    example: "He looks after his younger brother.",
  },
  {
    phrase: "make mistakes",
    meaning: "To do something incorrectly.",
    usage: "Often used when talking about learning.",
    example: "Learners make mistakes when they practice.",
  },
  {
    phrase: "pay attention to",
    meaning: "To focus on someone or something.",
    usage: "Used when careful listening or watching is needed.",
    example: "Pay attention to word stress.",
  },
  {
    phrase: "take care of",
    meaning: "To look after someone or something.",
    usage: "Used for care, help, or responsibility.",
    example: "She takes care of her younger brother.",
  },
];

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);

const splitIntoSentences = (text: string): readonly string[] => {
  const matches = cleanPassageText(text)
    .match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g);

  return (matches ?? [text]).map((sentence) => sentence.trim()).filter(Boolean);
};

const cleanPassageText = (text: string): string =>
  text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .trim();

const getWords = (text: string): readonly string[] =>
  text.split(/\s+/).filter(Boolean);

const normalizeWord = (word: string): string =>
  word.toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, "");

const guessPartOfSpeech = (word: string): string => {
  if (word.endsWith("ly")) {
    return "adverb";
  }

  if (word.endsWith("ing") || word.endsWith("ed")) {
    return "verb";
  }

  if (
    word.endsWith("tion") ||
    word.endsWith("ment") ||
    word.endsWith("ness")
  ) {
    return "noun";
  }

  if (word.endsWith("ful") || word.endsWith("ive") || word.endsWith("al")) {
    return "adjective";
  }

  return "content word";
};

const buildFallbackVocabulary = (word: string): PassageVocabularyItem => ({
  word,
  ipa: "IPA depends on dialect",
  partOfSpeech: guessPartOfSpeech(word),
  meaning: `An important word in this sentence: "${word}".`,
  definition: "Use the sentence context to understand the exact meaning.",
  example: `Try to use "${word}" in your own sentence.`,
  pronunciationTip: "Listen for the stressed syllable and repeat slowly.",
});

const getVocabulary = (sentence: string): readonly PassageVocabularyItem[] => {
  const seen = new Set<string>();
  const candidates = getWords(sentence)
    .map(normalizeWord)
    .filter(
      (word) =>
        word.length > 4 &&
        !stopWords.has(word) &&
        !seen.has(word) &&
        seen.add(word),
    )
    .slice(0, 4);

  return candidates.map((word) => vocabularyLexicon[word] ?? buildFallbackVocabulary(word));
};

const getPhrases = (sentence: string): readonly PassagePhraseItem[] => {
  const lower = sentence.toLowerCase();
  return phraseLexicon
    .filter((item) => lower.includes(item.phrase))
    .slice(0, 2);
};

const getGrammarNotes = (sentence: string): readonly PassageGrammarNote[] => {
  const lower = sentence.toLowerCase();
  const notes: PassageGrammarNote[] = [];

  if (/\b(have|has)\s+\w+(ed|en|ne|wn|ght|lt|nt)\b/.test(lower)) {
    notes.push({
      rule: "Present Perfect",
      why: "Used for actions connected to the present.",
      structure: "have / has + past participle",
      example: "I have visited London.",
    });
  }

  if (/\b(am|is|are)\s+\w+ing\b/.test(lower)) {
    notes.push({
      rule: "Present Continuous",
      why: "Used for actions happening now or around now.",
      structure: "am / is / are + verb-ing",
      example: "She is learning English.",
    });
  }

  if (/\b(was|were)\s+\w+ing\b/.test(lower)) {
    notes.push({
      rule: "Past Continuous",
      why: "Used for an action in progress in the past.",
      structure: "was / were + verb-ing",
      example: "They were studying at eight.",
    });
  }

  if (/\bwill\s+\w+/.test(lower)) {
    notes.push({
      rule: "Future with will",
      why: "Used for predictions, promises, and quick decisions.",
      structure: "will + base verb",
      example: "I will call you later.",
    });
  }

  if (/\b(can|could|should|must|might|may)\s+\w+/.test(lower)) {
    notes.push({
      rule: "Modal Verb",
      why: "Used before a base verb to show ability, advice, possibility, or necessity.",
      structure: "modal + base verb",
      example: "You should practice every day.",
    });
  }

  if (/\bbecause\b/.test(lower)) {
    notes.push({
      rule: "Reason Clause",
      why: "Because introduces the reason for an action or idea.",
      structure: "main clause + because + reason",
      example: "I practice because I want to improve.",
    });
  }

  if (notes.length === 0) {
    notes.push({
      rule: "Core Sentence Structure",
      why: "English sentences usually need a clear subject and verb.",
      structure: "subject + verb + extra information",
      example: "Practice builds confidence.",
    });
  }

  return notes.slice(0, 2);
};

const getPronunciationTips = (
  vocabulary: readonly PassageVocabularyItem[],
): readonly PassagePronunciationTip[] =>
  vocabulary.slice(0, 6).map((item) => ({
    word: item.word,
    ipa: item.ipa,
    stress:
      item.pronunciationTip?.replace(/^Stress /, "") ??
      "Say the word slowly, then speed up.",
    mouth:
      item.word.includes("th")
        ? "Put the tongue lightly between the teeth for th."
        : "Open the mouth on the stressed vowel.",
    commonMistake:
      item.word.length > 7
        ? "Do not flatten all syllables; one syllable is stronger."
        : "Do not add an extra vowel at the end.",
  }));

const getTheme = (theme: EnglishPassageLessonInput["theme"]): Theme =>
  theme === "dark"
    ? {
        background: "#070b14",
        surface: "rgba(15, 23, 42, 0.88)",
        primary: "#38bdf8",
        secondary: "#f59e0b",
        accent: "#22c55e",
        text: "#f8fafc",
        mutedText: "#94a3b8",
      }
    : englishLessonTheme;

const getReadingFrames = (
  sentence: string,
  wpm: number,
  pauseInFrames: number,
): number => {
  const words = getWords(sentence).length;
  const spokenFrames = Math.ceil((words / wpm) * 60 * fps);
  return Math.max(105, spokenFrames + pauseInFrames);
};

const buildTimedSentence = (
  sentence: string,
  durationInFrames: number,
  leadInFrames: number,
  pauseInFrames: number,
): PassageSentenceTiming => {
  const words = getWords(sentence);
  const spokenFrames = Math.max(1, durationInFrames - leadInFrames - pauseInFrames);
  const framesPerWord = spokenFrames / Math.max(1, words.length);

  return {
    text: sentence,
    words: words.map((word, index) => ({
      text: word,
      startFrame: Math.round(leadInFrames + index * framesPerWord),
      endFrame: Math.round(leadInFrames + (index + 1) * framesPerWord),
    })),
  };
};

const createVoiceoverText = (
  sentence: string,
  vocabulary: readonly PassageVocabularyItem[],
  phrases: readonly PassagePhraseItem[],
  grammarNotes: readonly PassageGrammarNote[],
): string => {
  const vocabText = vocabulary
    .map((item) => `${item.word} means ${item.meaning}`)
    .join(" ");
  const phraseText = phrases
    .map((item) => `The phrase ${item.phrase} means ${item.meaning}`)
    .join(" ");
  const grammarText = grammarNotes
    .map((item) => `${item.rule}: ${item.why} The structure is ${item.structure}.`)
    .join(" ");

  return `Sentence: ${sentence} Vocabulary. ${vocabText} ${
    phraseText ? `Phrases. ${phraseText}` : ""
  } Grammar. ${grammarText}`;
};

export const createEnglishPassageLesson = (
  input: EnglishPassageLessonInput,
): ProjectVideo => {
  const id = input.id ?? `english-passage-${slugify(input.title)}`;
  const cleanText = cleanPassageText(input.text);
  const sentences = splitIntoSentences(cleanText);
  const sentenceAnalyses = sentences.map((sentence) => {
    const vocabulary = getVocabulary(sentence);
    const phrases = getPhrases(sentence);
    const grammarNotes = getGrammarNotes(sentence);

    return {
      sentence,
      vocabulary,
      phrases,
      grammarNotes,
    };
  });
  const allVocabulary = sentenceAnalyses.flatMap((item) => item.vocabulary);
  const uniqueVocabulary = [
    ...new Map(allVocabulary.map((item) => [item.word, item])).values(),
  ];
  const uniquePhrases = [
    ...new Map(
      sentenceAnalyses
        .flatMap((item) => item.phrases)
        .map((item) => [item.phrase, item]),
    ).values(),
  ];
  const uniqueGrammar = [
    ...new Map(
      sentenceAnalyses
        .flatMap((item) => item.grammarNotes)
        .map((item) => [item.rule, item]),
    ).values(),
  ];
  const pronunciationTips = getPronunciationTips(uniqueVocabulary);
  const topic = input.topic ?? "English Listening Lesson";
  const scenes: VideoScene[] = [
    {
      id: "title",
      type: "passage-title",
      durationInFrames: 150,
      title: input.title,
      topic,
      difficulty: input.difficulty,
      accent: input.voice,
      logoSrc: "512-512.png",
      logoLabel: "LangAgent.ir",
      voiceover: `Welcome to LangAgent dot I R. Today's lesson is ${input.title}. Topic: ${topic}.`,
      audioSrc: `audio/${id}/title.mp3`,
    },
  ];

  sentenceAnalyses.forEach((analysis, index) => {
    const readingDuration = getReadingFrames(analysis.sentence, 150, 45);
    scenes.push({
      id: `read-${index + 1}`,
      type: "passage-reading",
      durationInFrames: readingDuration,
      title: `Read the Text ${index + 1}/${sentences.length}`,
      mode: "sentence",
      sentenceIndex: index,
      sentences: [
        buildTimedSentence(analysis.sentence, readingDuration, 18, 45),
      ],
      subtitle: analysis.sentence,
      wpm: 150,
      voiceover: analysis.sentence,
      audioSrc: `audio/${id}/read-${index + 1}.mp3`,
    });

    scenes.push({
      id: `explain-${index + 1}`,
      type: "sentence-explanation",
      durationInFrames: Math.max(
        330,
        210 +
          analysis.vocabulary.length * 46 +
          analysis.phrases.length * 46 +
          analysis.grammarNotes.length * 52,
      ),
      title: `Sentence ${index + 1} Explanation`,
      sentence: analysis.sentence,
      sentenceIndex: index,
      sentenceCount: sentences.length,
      vocabulary: analysis.vocabulary,
      phrases: analysis.phrases,
      grammarNotes: analysis.grammarNotes,
      voiceover: createVoiceoverText(
        analysis.sentence,
        analysis.vocabulary,
        analysis.phrases,
        analysis.grammarNotes,
      ),
      audioSrc: `audio/${id}/explain-${index + 1}.mp3`,
    });
  });

  if (pronunciationTips.length > 0) {
    scenes.push({
      id: "pronunciation",
      type: "pronunciation-tips",
      durationInFrames: Math.max(270, 120 + pronunciationTips.length * 48),
      title: "Pronunciation Tips",
      tips: pronunciationTips,
      voiceover: `Now let's practice pronunciation. ${pronunciationTips
        .map((tip) => `${tip.word}: ${tip.stress}`)
        .join(" ")}`,
      audioSrc: `audio/${id}/pronunciation.mp3`,
    });
  }

  scenes.push({
    id: "quick-review",
    type: "quick-review",
    durationInFrames: 270,
    title: "Quick Review",
    vocabulary: uniqueVocabulary.slice(0, 8).map((item) => item.word),
    phrases: uniquePhrases.slice(0, 5).map((item) => item.phrase),
    grammarPoints: uniqueGrammar.slice(0, 5).map((item) => item.rule),
    voiceover: `Quick review. New vocabulary: ${uniqueVocabulary
      .slice(0, 8)
      .map((item) => item.word)
      .join(", ")}. Useful phrases: ${uniquePhrases
      .slice(0, 5)
      .map((item) => item.phrase)
      .join(", ") || "none in this passage"}. Grammar points: ${uniqueGrammar
      .slice(0, 5)
      .map((item) => item.rule)
      .join(", ")}.`,
    audioSrc: `audio/${id}/quick-review.mp3`,
  });

  const finalWpm = 130;
  const finalSentenceDurations = sentences.map((sentence) =>
    getReadingFrames(sentence, finalWpm, 18),
  );
  const finalTimedSentences: PassageSentenceTiming[] = [];
  let finalCursor = 24;
  sentences.forEach((sentence, index) => {
    const duration = finalSentenceDurations[index];
    const timedSentence = buildTimedSentence(sentence, duration, 0, 18);
    finalTimedSentences.push({
      text: sentence,
      words: timedSentence.words.map((word) => ({
        ...word,
        startFrame: word.startFrame + finalCursor,
        endFrame: word.endFrame + finalCursor,
      })),
    });
    finalCursor += duration;
  });

  scenes.push({
    id: "final-reading",
    type: "passage-reading",
    durationInFrames: finalCursor + 45,
    title: "Final Reading",
    mode: "final",
    sentences: finalTimedSentences,
    subtitle: cleanText,
    wpm: finalWpm,
    voiceover: cleanText,
    audioSrc: `audio/${id}/final-reading.mp3`,
  });

  scenes.push({
    id: "ending",
    type: "passage-ending",
    durationInFrames: 150,
    title: "Great job!",
    lines: [
      "Replay this lesson to improve your fluency.",
      "See you in the next lesson.",
      "LangAgent.ir",
    ],
    voiceover:
      "Great job. Replay this lesson to improve your fluency. See you in the next lesson.",
    audioSrc: `audio/${id}/ending.mp3`,
  });

  return {
    id,
    projectId: input.projectId ?? "english-passage-lessons",
    title: input.title,
    description:
      "Generated English-learning passage lesson with reading, explanation, pronunciation, review, and final reading.",
    format: getFormatForAspectRatio(input.aspectRatio),
    theme: getTheme(input.theme),
    brand: {
      logoSrc: "512-512.png",
      label: "LangAgent.ir",
    },
    scenes,
  };
};
