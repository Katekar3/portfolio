// Makes one MP3 per story line. Run again whenever data/story.ts changes.
import { mkdir, writeFile } from "node:fs/promises";
import { story } from "../data/story.ts";

const key = process.env.ELEVEN_KEY;
const voice = process.env.ELEVEN_VOICE;
if (!key || !voice) throw new Error("Set ELEVEN_KEY and ELEVEN_VOICE first");

await mkdir("public/audio", { recursive: true });

for (const [i, beat] of story.entries()) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({ text: beat.text, model_id: "eleven_multilingual_v2" }),
  });
  if (!res.ok) throw new Error(`Line ${i}: ${res.status} ${await res.text()}`);
  await writeFile(`public/audio/story-${i}.mp3`, Buffer.from(await res.arrayBuffer()));
  console.log(`saved story-${i}.mp3`);
}
