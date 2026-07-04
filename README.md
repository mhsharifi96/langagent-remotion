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

## Notes

- Video compositions are registered automatically from `src/video/data/projects.ts`.
- The final render length is driven by scene durations and generated audio timings.
- For grammar lessons, keep the text large and the scene layout simple.


# sample Vedio 

[LangAgent.ir Grammar](https://youtu.be/nBGw3-e8Gs8?si=bPYUxMsLNIzTuyuG)