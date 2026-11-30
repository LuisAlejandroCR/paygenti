<!-- firmware/hello-buffer/README.md: la caja de voz como «wearable» de Queue Doctor: se enlaza con el teléfono, escucha «Say hello Qüi,
     …», manda el audio a Queue Doctor (Whisper local en el PC) y guarda lo dicho en Buffer como Idea o borrador; nunca publica.
     No es el firmware de cobro (firmware/voice-box: paygent, PayPal); de él solo toma el Wi-Fi de secrets.h y los pines, y se carga
     encima de él, así que aquí está cómo volver. El servidor vive en queue-doctor, rama feat/voice-box-draft. -->

# hello-buffer: Queue Doctor's voice box

Same box as `firmware/voice-box` (ESP32-S3 N16R8, 240×320 portrait screen, INMP441 mic, MAX98357A speaker, button on GPIO 7).

1. **Not linked:** the screen says "Sign in on your phone" and shows a 6-character code (10 minutes). In the Queue Doctor app, signed
   in to Buffer: Settings → **Link a voice box** → type the code → **Link this box**. The box turns green, "Linked! Press the button and
   talk", with a short chime. No greeting.
2. **Idle:** calm face, "Press, then say: hello Qüi + your idea, or: say hello to Buffer team". It never listens by itself.
3. **Press the button and talk** (push-to-talk). Recording ends ~0.8 s after you stop talking, on a second press, or at 10 s.
4. **Queue Doctor** transcribes it on the PC with local Whisper (faster-whisper `small.en`, free, offline) and decides the command on
   the live transcript, loosely:
   - **"(Say) hello Qüi, <idea>"** (Qüi, Kwee, Key, Q, Queue...): the box shows "I heard: ...", then "Saving to Buffer", and only when
     Buffer confirmed the write, green "Idea saved in Buffer ✓" with a chime and "ha ha!". Only the words after "hello Qüi" are saved,
     once, as an **Idea** (a TikTok text draft isn't possible in Buffer; with Ideas off it would be a `saveToDraft: true` draft).
   - **"Say hello to (the) Buffer team"** (also "hello Buffer team", "say hi to Buffer team"): no Buffer write. The box plays its
     greeting with subtitles, then green, happy face, "ha ha!". This is the only place the greeting plays.
   - **Anything else:** light orange, "I heard: ..." and "I didn't catch a command". Nothing saved.

## States

| State | Color | Sound | On screen |
|---|---|---|---|
| Not linked | white | — | small face, "Sign in on your phone", where to tap, the 6-character code |
| Linked | light green | short two-note chime | smiling face, "Linked! Press the button and talk" |
| Idle | white | — | calm face that blinks, the two commands |
| Listening | light cyan | short rising beep at the start | big eyes, small open mouth, an ear with ")))" arcs and level bars that follow the live mic, "Listening..." |
| Finished talking | light cyan | short falling beep | (end of the recording) |
| Processing | yellow | — | eyes looking up, "Processing" with moving dots (Whisper on the PC) |
| Heard | white | — | "I heard:" and the live transcript, 2.5 s |
| Saving | yellow | — | "Saving to Buffer" with moving dots |
| Idea saved | light green | rising chime + "ha ha!" | big laughing face, "Idea saved in Buffer ✓" and where; only after Buffer confirmed it with an id |
| Hello, Buffer team | white, then light green | the pre-recorded greeting, then "ha ha!" | talking face with subtitles, then "Hello, Buffer team! Good luck, builders!" |
| No command / no idea / no words | light orange | short low beep | "I heard: ..." and why nothing was saved |
| Not saved / error | light red | low beep | sad face and the real reason: Buffer's own message, no Wi-Fi, can't reach Queue Doctor, not linked any more |

Beeps are tones generated on the box. The ~0.13 s after the start beep is zeroed in the recording, so the beep is never input.

Honest limits:

- Only the greeting is canned audio. The transcript and the saved text always come from the mic.
- Voice wake (start on any voice) is still in the code behind `-DHB_VOICE_WAKE=1`, off: it started by itself in a real room.

Serial monitor (115200): `go` = a button press, `hello` plays the greeting only (nothing recorded or sent), `lvl` prints mic levels,
`gain N` sets the mic shift (default 11, lower is louder), `unlink` revokes this box's session on the server, forgets the link and shows
a new code. Send `unlink` once: while a code is on screen, serial lines are answered "still waiting" and dropped (a queued `unlink` used
to throw away the next link right after it succeeded). Boot prints the reset reason and whether a link token was found in flash. The
token and the transcript are never printed.
## What runs on the PC

From the queue-doctor worktree `queue_doctor/queue-doctor-voicebox` (branch `feat/voice-box-draft`, from origin/main d7bbb2b, not pushed):

One command starts all of it (Ctrl+C stops all): `node scripts/box-live.mjs`. The parts:

```sh
python scripts/box-stt.py      # local Whisper on 127.0.0.1:8790
node scripts/box-dev.mjs       # https://localhost:3000 with ../queue-doctor/.env.local; Ideas and drafts on
node scripts/box-proxy.mjs     # http://<PC LAN IP>:3003 -> :3000, box routes only (the ESP32 can't trust the self-signed cert)
node scripts/dev-proxy.mjs     # http://127.0.0.1:3002 -> :3000, for the phone app
adb reverse tcp:3000 tcp:3000 && adb reverse tcp:3002 tcp:3002
```

The PC's address is `QD_URL` in `hb_config.h`. Wi-Fi comes from `firmware/voice-box/secrets.h` through an include path, never copied.

## Build and flash

```sh
arduino-cli compile --fqbn "esp32:esp32:esp32s3:FlashSize=16M,PSRAM=opi,PartitionScheme=app3M_fat9M_16MB" \
  --build-property "compiler.cpp.extra_flags=-IC:/Users/UNKNOW~1/DOCUME~1/Projects/Claude/paygent/firmware/VOICE-~1" \
  --upload -p COM3 firmware/hello-buffer
```

The include path is the 8.3 short form of `firmware/voice-box` (arduino-cli splits paths with spaces). To change the spoken hello, edit
`LINES` in `make-clips.ts` and run `npx tsx firmware/hello-buffer/make-clips.ts`.

ESP-SR (on-device "hello queue" commands) was tried first: MultiNet7's command build crashed on core 3.3.12 (`build_fsts`,
StoreProhibited), and the live transcript does the job, so it is gone.

## Back to voice-box

Re-flash the payment firmware (needs `firmware/voice-box/secrets.h`):

```sh
arduino-cli compile --fqbn "esp32:esp32:esp32s3:FlashSize=16M,PSRAM=opi,PartitionScheme=app3M_fat9M_16MB" --upload -p COM3 firmware/voice-box
```

or write back the exact flash read on 2026-11-12 before any of this (`firmware/backups/flash-2026-11-12.bin`, 16 MB, gitignored because
it holds the Wi-Fi settings):

```sh
"%LOCALAPPDATA%\Arduino15\packages\esp32\tools\esptool_py\5.3.1\esptool.exe" --chip esp32s3 -p COM3 -b 921600 write-flash 0 firmware/backups/flash-2026-11-12.bin
```

The box's link token lives in its NVS (flash), so a reboot keeps the link. `unlink` revokes it on the server and removes it from the box;
writing the backup only removes it from the box. Sessions left by a box that lost its token: in the queue-doctor worktree,
`npx tsx scripts/box-revoke-orphans.ts --dry-run`, then without `--dry-run`; it revokes only this account's "Voice box" sessions.
