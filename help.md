# Video Generator Help

This project is a data-driven Remotion video generator. You create videos by
adding project/video data, not by creating a new composition for every video.

## Main Files

- `src/video/data/projects.ts`: Add projects, videos, themes, formats, and scenes.
- `src/video/types.ts`: Defines the allowed video and scene data shapes.
- `src/video/scenes/`: Reusable visual scene components.
- `src/video/scenes/SceneRenderer.tsx`: Connects each scene `type` to a component.
- `src/video/lib/timeline.ts`: Calculates total duration and scene start frames.
- `src/Root.tsx`: Registers every video as a Remotion composition.
- `src/Composition.tsx`: Renders the selected video from its scene data.

## How It Works

1. You define a `ProjectVideo` in `src/video/data/projects.ts`.
2. The video has an `id`, `projectId`, `format`, `theme`, and `scenes`.
3. `src/Root.tsx` automatically registers every video in the `videos` list.
4. Remotion uses the video `id` as the composition id.
5. The final duration is the sum of all `durationInFrames` values in the scenes.

Example:

```ts
const myVideo: ProjectVideo = {
  id: "my-project-feature-demo",
  projectId: "my-project",
  title: "Feature Demo",
  format: landscapeFormat,
  theme: langAgentTheme,
  scenes: [
    {
      id: "intro",
      type: "hero",
      durationInFrames: 90,
      eyebrow: "My Project",
      title: "Show the main product message",
      subtitle: "Explain the value in one short sentence.",
    },
  ],
};
```

## Create A New Video

Open `src/video/data/projects.ts`.

Create a new `ProjectVideo`:

```ts
const myNewVideo: ProjectVideo = {
  id: "my-new-video",
  projectId: "langagent",
  title: "My New Video",
  description: "Short internal description.",
  format: landscapeFormat,
  theme: langAgentTheme,
  scenes: [
    {
      id: "intro",
      type: "hero",
      durationInFrames: 90,
      eyebrow: "LangAgent",
      title: "Main message for this video",
      subtitle: "Supporting message for the viewer.",
    },
    {
      id: "features",
      type: "feature-list",
      durationInFrames: 150,
      title: "Important features",
      features: [
        {
          label: "First feature",
          description: "What this feature does.",
        },
        {
          label: "Second feature",
          description: "Why it matters.",
        },
      ],
    },
    {
      id: "outro",
      type: "outro",
      durationInFrames: 75,
      title: "Final message",
      cta: "Call to action",
    },
  ],
};
```

Add it to the project videos array:

```ts
export const projects: readonly Project[] = [
  {
    id: "langagent",
    name: "LangAgent",
    videos: [langAgentOverview, myNewVideo],
  },
];
```

Now the composition id is:

```txt
my-new-video
```

## Available Scene Types

### Hero

Use for the opening message or a strong single idea.

```ts
{
  id: "intro",
  type: "hero",
  durationInFrames: 90,
  eyebrow: "Product name",
  title: "Main message",
  subtitle: "Optional supporting copy",
}
```

### Feature List

Use for two or three features. Avoid putting too many features in one scene.

```ts
{
  id: "features",
  type: "feature-list",
  durationInFrames: 150,
  title: "What the product can do",
  features: [
    {
      label: "Feature name",
      description: "Short explanation.",
    },
  ],
}
```

### Split Message

Use to compare two concepts, such as old vs new, problem vs solution, or data vs
renderer.

```ts
{
  id: "comparison",
  type: "split-message",
  durationInFrames: 120,
  title: "Main comparison",
  leftTitle: "Before",
  leftBody: "Old workflow.",
  rightTitle: "After",
  rightBody: "New workflow.",
}
```

### Outro

Use for a final message or call to action.

```ts
{
  id: "outro",
  type: "outro",
  durationInFrames: 75,
  title: "Final message",
  cta: "Optional call to action",
}
```

### Tutorial Cards

Use for beginner lessons where each card has a concept and one example.

```ts
{
  id: "uses",
  type: "tutorial-cards",
  durationInFrames: 540,
  title: "When do we use it?",
  cards: [
    {
      label: "Habits",
      example: "I drink coffee every morning.",
    },
  ],
}
```

### Formula Examples

Use for grammar formulas and example sentences.

```ts
{
  id: "structure",
  type: "formula-examples",
  durationInFrames: 480,
  title: "Sentence structure",
  formula: "Subject + Verb + Object",
  note: "Use the base verb.",
  examples: ["I play football.", "You study English."],
}
```

### Negative Or Question Formulas

Use `negative-formulas` for negative grammar rules and `question-formulas` for
question grammar rules.

```ts
{
  id: "questions",
  type: "question-formulas",
  durationInFrames: 540,
  title: "Questions",
  formulas: ["Do + I / you / we / they + verb?"],
  examples: ["Do you speak English?"],
}
```

### Practice

Use for a multiple-choice question with a delayed answer reveal.

```ts
{
  id: "quick-practice",
  type: "practice",
  durationInFrames: 300,
  title: "Quick practice",
  question: "Choose the correct sentence:",
  revealAtFrame: 60,
  choices: [
    { label: "A", text: "She play football." },
    { label: "B", text: "She plays football.", correct: true },
  ],
}
```

### Summary

Use for the final review points.

```ts
{
  id: "summary",
  type: "summary",
  durationInFrames: 420,
  title: "Simple Present Summary",
  points: ["I / You / We / They -> base verb"],
}
```

## Preview Videos

Start Remotion Studio:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

Choose the composition id you created, for example:

```txt
my-new-video
```

## Render A Video

Render by composition id:

```bash
npx remotion render my-new-video
```

Render the sample video:

```bash
npx remotion render langagent-overview
```

Render the Simple Present tutorial:

```bash
npx remotion render simple-present-tense
```

## Generate ElevenLabs Voiceover

The Simple Present lesson has `voiceover` text for every scene and `audioSrc`
paths pointing to files under `public/audio/simple-present/`.

Set your ElevenLabs API key, then generate the MP3 files:

```bash
export ELEVENLABS_API_KEY="your_api_key"
npm run voice:simple-present
```

Optional settings:

```bash
export ELEVENLABS_VOICE_ID="your_voice_id"
export ELEVENLABS_MODEL_ID="eleven_v3"
```

After generation, render again:

```bash
npx remotion render simple-present-tense
```

The voiceover command also measures the generated MP3 files and updates
`src/video/data/generatedAudioDurations.ts`. During rendering, each scene uses
the larger value between its manual `durationInFrames` and its voice clip length.

## Render A Test Frame

Use this to quickly check layout before rendering the full video:

```bash
npx remotion still my-new-video --scale=0.25 --frame=60
```

The output will be written to the `out/` folder.

## Change Size Or FPS

Edit or create a `VideoFormat`:

```ts
export const squareFormat: VideoFormat = {
  width: 1080,
  height: 1080,
  fps: 30,
};
```

Then use it in a video:

```ts
format: squareFormat,
```

## Create A New Theme

Add a new `Theme`:

```ts
export const myTheme: Theme = {
  background: "#10131a",
  surface: "#f4f1e8",
  primary: "#4cc9a7",
  secondary: "#f0b35a",
  accent: "#e85d75",
  text: "#ffffff",
  mutedText: "#c7ced8",
};
```

Then use it in a video:

```ts
theme: myTheme,
```

## Add A New Scene Type

Use this only when the existing scene types cannot tell the story.

1. Add a new type in `src/video/types.ts`.
2. Add it to the `VideoScene` union.
3. Create a matching component in `src/video/scenes/`.
4. Add a new case in `src/video/scenes/SceneRenderer.tsx`.
5. Use the new scene type in `src/video/data/projects.ts`.

Keep scene components layout-based. Use `flex`, `grid`, `gap`, and normal text
flow for readable content. Use Remotion frame-based animation with
`useCurrentFrame()` and `interpolate()`.

## Good Rules For New Videos

- Give every video a unique `id`.
- Give every scene a unique `id` inside the video.
- Keep one main message per scene.
- Use more scenes instead of making one crowded scene.
- Use `durationInFrames`; at 30 fps, 90 frames is 3 seconds.
- Keep text short because videos must be understood quickly.
- Run `npm run lint` after editing video data or scene components.
