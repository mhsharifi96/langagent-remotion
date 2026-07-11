import { mkdir, readFile, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { execFile } from "node:child_process";
import path from "node:path";
import { promisify } from "node:util";
import vm from "node:vm";
import ts from "typescript";

const execFileAsync = promisify(execFile);

const loadDotEnv = async () => {
  const envPath = path.join(process.cwd(), ".env");

  try {
    const env = await readFile(envPath, "utf8");

    for (const line of env.split(/\r?\n/)) {
      const trimmed = line.trim();

      if (!trimmed || trimmed.startsWith("#")) {
        continue;
      }

      const separatorIndex = trimmed.indexOf("=");

      if (separatorIndex === -1) {
        continue;
      }

      const key = trimmed.slice(0, separatorIndex).trim();
      const value = trimmed
        .slice(separatorIndex + 1)
        .trim()
        .replace(/^["']|["']$/g, "");

      process.env[key] ??= value;
    }
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
};

const loadTsModule = (entryPath, cache = new Map()) => {
  const modulePath = entryPath.endsWith(".ts") ? entryPath : `${entryPath}.ts`;
  const filename = path.resolve(modulePath);

  if (cache.has(filename)) {
    return cache.get(filename).exports;
  }

  const source = readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  const module = { exports: {} };
  cache.set(filename, module);

  const localRequire = (request) => {
    if (!request.startsWith(".")) {
      return {};
    }

    return loadTsModule(path.resolve(path.dirname(filename), request), cache);
  };

  const context = {
    exports: module.exports,
    module,
    require: localRequire,
  };

  vm.runInNewContext(output, context, {
    filename,
  });

  return module.exports;
};

const loadProjects = async () => {
  const projectsPath = path.join(
    process.cwd(),
    "src",
    "video",
    "data",
    "projects.ts",
  );

  return loadTsModule(projectsPath).projects;
};

const loadGeneratedAudioDurations = async () => {
  const durationsPath = path.join(
    process.cwd(),
    "src",
    "video",
    "data",
    "generatedAudioDurations.ts",
  );

  try {
    return loadTsModule(durationsPath).generatedAudioDurations ?? {};
  } catch (error) {
    if (error.code === "ENOENT") {
      return {};
    }

    throw error;
  }
};

await loadDotEnv();

const apiKey = process.env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID ?? "Xb7hH8MSUJpSbSDYk0k2";
const modelId = process.env.ELEVENLABS_MODEL_ID ?? "eleven_multilingual_v2";
const videoId =
  process.argv[2] ?? process.env.VIDEO_ID ?? "simple-present-tense";
const sceneId = process.argv[3] ?? process.env.SCENE_ID;

if (!apiKey) {
  throw new Error("Missing ELEVENLABS_API_KEY environment variable.");
}

const projects = await loadProjects();
const video = projects
  .flatMap((project) => project.videos)
  .find((candidate) => candidate.id === videoId);

if (!video) {
  throw new Error(`Could not find video: ${videoId}`);
}

const voiceovers = video.scenes
  .filter(
    (scene) =>
      (!sceneId || scene.id === sceneId) && scene.voiceover && scene.audioSrc,
  )
  .map((scene) => ({
    audioSrc: scene.audioSrc,
    text: scene.voiceover,
  }));

if (voiceovers.length === 0) {
  throw new Error(
    sceneId
      ? `No scene with id "${sceneId}" and both voiceover and audioSrc was found.`
      : "No scenes with both voiceover and audioSrc were found.",
  );
}

const getAudioDuration = async (audioSrc) => {
  const audioPath = path.join(process.cwd(), "public", audioSrc);
  const { stdout } = await execFileAsync("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    audioPath,
  ]);
  const duration = Number.parseFloat(stdout.trim());

  if (!Number.isFinite(duration)) {
    throw new Error(`Could not read audio duration for ${audioSrc}`);
  }

  return duration;
};

const writeGeneratedDurations = async (durations) => {
  const outputPath = path.join(
    process.cwd(),
    "src",
    "video",
    "data",
    "generatedAudioDurations.ts",
  );
  const rows = Object.entries(durations)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(
      ([audioSrc, duration]) => `  ${JSON.stringify(audioSrc)}: ${duration},`,
    )
    .join("\n");

  await writeFile(
    outputPath,
    `export const generatedAudioDurations: Record<string, number> = {\n${rows}\n};\n`,
  );
};

const durations = {};
console.log(
  `Generating ${voiceovers.length} voiceovers for ${video.id}${
    sceneId ? ` scene ${sceneId}` : ""
  }`,
);

for (const item of voiceovers) {
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": apiKey,
      },
      body: JSON.stringify({
        text: item.text,
        model_id: modelId,
        voice_settings: {
          stability: 0.52,
          similarity_boost: 0.78,
          style: 0.18,
          use_speaker_boost: true,
        },
      }),
    },
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(
      `ElevenLabs failed for ${item.audioSrc}: ${response.status} ${error}`,
    );
  }

  const audio = Buffer.from(await response.arrayBuffer());
  const outputPath = path.join(process.cwd(), "public", item.audioSrc);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, audio);
  durations[item.audioSrc] = await getAudioDuration(item.audioSrc);
  console.log(`Generated ${item.audioSrc}`);
}

const existingDurations = await loadGeneratedAudioDurations();
await writeGeneratedDurations({
  ...existingDurations,
  ...durations,
});
console.log("Updated src/video/data/generatedAudioDurations.ts");
