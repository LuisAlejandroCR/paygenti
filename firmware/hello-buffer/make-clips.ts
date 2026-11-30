// make-clips.ts: records hello-buffer's speech offline with Windows SAPI (Microsoft Zira, en-US) and
// writes firmware/hello-buffer/hello_clips.h — 16 kHz µ-law, the same format and decoder as voice-box's
// clips.h. Run from the repo root: `npx tsx firmware/hello-buffer/make-clips.ts` (Windows only, free).
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const RATE = 16000;
const OUT = resolve("firmware/hello-buffer/hello_clips.h");
const VOICE = process.env.VOICE_EN ?? "Microsoft Zira Desktop";

/** The greeting, one clip per subtitle line so the screen follows the voice; then the laugh. */
const LINES = [
  { key: "l1", text: "Hello Buffer team!" },
  { key: "l2", text: "This is Queue Doctor's little helper." },
  { key: "l3", text: "We want to say hello," },
  { key: "l4", text: "and wish the best of luck to all participants and builders!" },
  { key: "ha", text: "Ha ha!" },
];

const SYNTH_PS1 = `
param([string]$List, [string]$Out, [string]$Voice)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voices = $s.GetInstalledVoices() | ForEach-Object { $_.VoiceInfo }
$pick = $voices | Where-Object { $_.Name -eq $Voice } | Select-Object -First 1
if (-not $pick) { $pick = $voices | Where-Object { $_.Culture.Name -like 'en-*' } | Select-Object -First 1 }
if (-not $pick) { throw 'no en voice installed' }
$s.SelectVoice($pick.Name)
$s.Rate = 0
Write-Output ('voice: ' + $pick.Name)
$fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(${RATE}, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
$i = 0
foreach ($text in (Get-Content -Raw -Encoding utf8 $List | ConvertFrom-Json)) {
  $s.SetOutputToWaveFile((Join-Path $Out "$i.wav"), $fmt)
  $s.Speak([string]$text)
  $i++
}
$s.SetOutputToNull()
$s.Dispose()
`;

function readWav(buf: Buffer): Int16Array {
  let off = 12;
  while (off + 8 <= buf.length) {
    const id = buf.toString("ascii", off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    if (id === "data") {
      const end = size > 0 ? Math.min(buf.length, off + 8 + size) : buf.length;
      const out = new Int16Array(Math.floor((end - off - 8) / 2));
      for (let i = 0; i < out.length; i++) out[i] = buf.readInt16LE(off + 8 + 2 * i);
      return out;
    }
    off += 8 + size + (size & 1);
  }
  throw new Error("WAV without a data chunk");
}

/** Same compressor as scripts/voice-clips.ts (louder on the small speaker without clipping). */
function compress(pcm: Int16Array, peak: number): Float64Array {
  const w = Math.round(RATE * 0.005);
  const t = peak * 0.15;
  const n = pcm.length;
  const gain = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let env = 0;
    for (let j = Math.max(0, i - w); j <= Math.min(n - 1, i + w); j++)
      env = Math.max(env, Math.abs(pcm[j] ?? 0));
    gain[i] = env > t ? (t / env) ** (1 - 1 / 3) : 1;
  }
  const sum = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) sum[i + 1] = (sum[i] ?? 0) + (gain[i] ?? 1);
  return Float64Array.from(pcm, (s, i) => {
    const lo = Math.max(0, i - w);
    const hi = Math.min(n, i + w + 1);
    return (s * ((sum[hi] ?? 0) - (sum[lo] ?? 0))) / (hi - lo);
  });
}

function trimAndNormalize(pcm: Int16Array): Int16Array {
  let peak = 0;
  for (const s of pcm) peak = Math.max(peak, Math.abs(s));
  if (peak === 0) throw new Error("silent clip");
  const th = peak * 0.03;
  let start = pcm.findIndex((s) => Math.abs(s) > th);
  let end = pcm.length - 1;
  while (end > start && Math.abs(pcm[end] ?? 0) <= th) end--;
  start = Math.max(0, start - RATE * 0.01);
  end = Math.min(pcm.length - 1, end + RATE * 0.03);
  const squeezed = compress(pcm.subarray(start, end + 1), peak);
  let top = 0;
  for (const s of squeezed) top = Math.max(top, Math.abs(s));
  return Int16Array.from(squeezed, (s) => Math.round((s * 32767 * 0.95) / top));
}

function mulaw(sample: number): number {
  const sign = sample < 0 ? 0x80 : 0;
  const s = Math.min(Math.abs(sample), 32635) + 0x84;
  let exponent = 7;
  for (let mask = 0x4000; (s & mask) === 0 && exponent > 0; mask >>= 1) exponent--;
  const mantissa = (s >> (exponent + 3)) & 0x0f;
  return ~(sign | (exponent << 4) | mantissa) & 0xff;
}

function literal(data: number[]): string {
  const rows: string[] = [];
  for (let r = 0; r < data.length; r += 48)
    rows.push(`  "${data.slice(r, r + 48).map((b) => `\\x${b.toString(16).padStart(2, "0")}`).join("")}"`);
  return rows.join("\n");
}

const dir = mkdtempSync(join(tmpdir(), "hello-clips-"));
try {
  writeFileSync(join(dir, "synth.ps1"), SYNTH_PS1);
  writeFileSync(join(dir, "list.json"), JSON.stringify(LINES.map((l) => l.text)));
  const run = spawnSync(
    "pwsh",
    ["-NoProfile", "-File", join(dir, "synth.ps1"), "-List", join(dir, "list.json"), "-Out", dir, "-Voice", VOICE],
    { encoding: "utf8" },
  );
  if (run.status !== 0) throw new Error(`synthesis failed: ${run.stderr || run.stdout}`);
  const voice = run.stdout.trim();
  let total = 0;
  const parts = LINES.map((l, i) => {
    const data = Array.from(trimAndNormalize(readWav(readFileSync(join(dir, `${i}.wav`)))), mulaw);
    total += data.length;
    return `// ${JSON.stringify(l.key)}: ${l.text}\nstatic const uint8_t HB_${l.key.toUpperCase()}[] =\n${literal(data)};`;
  });
  const table = LINES.map(
    (l) => `  {${JSON.stringify(l.key)}, ${JSON.stringify(l.text)}, HB_${l.key.toUpperCase()}, sizeof(HB_${l.key.toUpperCase()}) - 1},`,
  );
  writeFileSync(
    OUT,
    `// hello_clips.h: hello-buffer's recorded speech — generated by make-clips.ts, do not edit.
// ${LINES.length} clips, ${(total / RATE).toFixed(1)} s, ${Math.round(total / 1024)} KB; 16 kHz µ-law; ${voice}.
#pragma once
#include <stddef.h>
#include <stdint.h>

constexpr uint32_t HB_RATE = ${RATE};
struct HbClip {
  const char *key;
  const char *text;     // subtitle shown while it plays
  const uint8_t *data;  // µ-law, mono
  uint32_t len;
};

${parts.join("\n")}

static const HbClip HB_CLIPS[] = {
${table.join("\n")}
};
constexpr size_t HB_CLIP_COUNT = sizeof(HB_CLIPS) / sizeof(HB_CLIPS[0]);
`,
  );
  console.log(`wrote ${OUT}: ${LINES.length} clips, ${(total / RATE).toFixed(1)} s, ${Math.round(total / 1024)} KB (${voice})`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
