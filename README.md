# LangAgent video renderer

This is a data-driven Remotion project for generating educational videos.
Each video is defined as data in `src/video/data/projects.ts`, then rendered
through the shared scene system.

## Structure

- `src/video/data/projects.ts` defines projects, videos, scenes, themes, and formats.
- `src/video/types.ts` defines the shared video schema.
- `src/video/lib/timeline.ts` calculates scene timing and total duration.
- `src/video/scenes/` contains reusable scene templates.
- `src/Root.tsx` registers every video as a Remotion composition.
- `src/Composition.tsx` renders a selected video from its data.

## Workflow

1. Add or update a `ProjectVideo` in `src/video/data/projects.ts`.
2. Place any required assets in `public/`.
3. Generate voiceover audio with the ElevenLabs script if the video uses narration.
4. Preview the composition in Remotion Studio.
5. Render the final video with the Remotion CLI.

## Common Commands

Install dependencies:

```bash
npm i
```

Start the local preview:

```bash
npm run dev
```

Check code:

```bash
npm run lint
```

Render a video:

```bash
npx remotion render simple-present-vs-present-continuous
```

Generate voiceover audio:

```bash
npm run voice:video -- simple-present-vs-present-continuous
```

## English Passage Lesson Videos

The reusable passage generator lives in
`src/video/lib/englishPassageLesson.ts`. Add a new data file under
`src/video/data/videos/` and pass the requested input shape:

```ts
import { createEnglishPassageLesson } from "../../lib/englishPassageLesson";

export const myPassageLesson = createEnglishPassageLesson({
  id: "my-passage-lesson",
  title: "Lesson Title",
  topic: "Listening and vocabulary",
  text: "...English passage...",
  voice: "en-US",
  difficulty: "B1",
  theme: "light",
  aspectRatio: "16:9",
});
```

Register the exported video in `src/video/data/projects.ts`.

The generator automatically:

- splits the passage into sentences
- creates one reading scene per sentence
- estimates word-level karaoke timings
- creates one explanation section per sentence
- adds vocabulary, phrase, grammar, pronunciation, review, final reading, and
  ending scenes
- supports `16:9`, `9:16`, and `1:1` output formats

Preview the included demo:

```bash
npm run dev
```

Render the included demo:

```bash
npx remotion render english-passage-demo
```

Generate narration for all scenes with the existing ElevenLabs workflow:

```bash
npm run voice:video -- english-passage-demo
```

## Notes

- Video compositions are registered automatically from `src/video/data/projects.ts`.
- The final render length is driven by scene durations and generated audio timings.
- For grammar lessons, keep the text large and the scene layout simple.


# sample Vedio 

[LangAgent.ir Grammar](https://youtu.be/nBGw3-e8Gs8?si=bPYUxMsLNIzTuyuG)
