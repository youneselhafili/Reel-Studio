<p align="center">
  <img src="docs/images/readme/banner.png" alt="Younes Studio: vertical video, edited by a team of AI agents on your own PC" width="100%">
</p>

<p align="center">
  <b>Record your talk or describe an idea. Get back a captioned, animated 9:16 reel you can still edit by hand.</b>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#what-it-does">Features</a> ·
  <a href="#styles">Styles</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#troubleshooting">Troubleshooting</a> ·
  <a href="README.ar.md">العربية</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache_2.0-F4EFE6?labelColor=121214" alt="License: Apache 2.0"></a>
  <img src="https://img.shields.io/badge/platform-Windows_64--bit-F4EFE6?labelColor=121214" alt="Platform: Windows 64-bit">
  <img src="https://img.shields.io/badge/works_with-Claude_Code_·_Codex-FF4D2E?labelColor=121214" alt="Works with Claude Code and Codex">
</p>

Younes Studio is a local video studio that you operate by talking to an AI assistant (Claude Code or Codex). It transcribes your recording, cuts the long pauses, plans and animates scenes that explain what you say, adds Arabic-first captions and sound, and opens a live editor so you can review everything before export.

Editing, transcription and rendering run on your PC. The studio sends no usage statistics and does not upload or publish your videos. Your assistant is a separate service with its own privacy terms.

> Younes Studio is an independent modified version of [Reel Studio](https://github.com/mohamedabdou-ai/reel-studio) by Mohamed Abdou, used under Apache 2.0. See [License and attribution](#license-and-attribution).

<p align="center">
  <img src="docs/media/demo.gif" alt="A motion reel rendered by the studio from the bundled example" width="300"><br>
  <sub>Rendered by this repository from <a href="instructions/examples/grid-glide-demo.json">a bundled example</a>. The copy in it is illustrative.</sub>
</p>

## Quick start

You need **Windows 64-bit**, [Claude Code](https://claude.com/claude-code) or Codex with permission to read files and run commands, an internet connection for setup, and several gigabytes of free disk space.

1. Open an **empty folder** in your assistant. Use a short path with no `package.json` in any parent folder, such as `D:\YounesStudio`.
2. Send this message:

   ```text
   Download Younes Studio into this folder from https://github.com/youneselhafili/Reel-Studio and follow its AGENTS.md to set it up.
   ```

3. Choose your name, style, captions and colours on the settings screen, then press **احفظ وابدأ** (Save and start). The assistant downloads the tools into the same folder and checks the system.

The first setup takes about 15 to 30 minutes, mostly for a 1.5 GB transcription model.

<details>
<summary><b>Install by hand instead</b></summary>

With Git and Node.js 22.20.0 or newer installed:

```powershell
git clone https://github.com/youneselhafili/Reel-Studio.git D:\YounesStudio
cd D:\YounesStudio
node scripts/studio.mjs setup            # downloads tools in the background
node scripts/studio.mjs status           # repeat until it reports "done"
node scripts/studio.mjs settings         # opens a local settings page; creates PROFILE.json
node scripts/studio.mjs doctor           # renders and checks a test reel
```

Every download is pinned in [`versions.lock.json`](versions.lock.json) and checked against its SHA-256.

</details>

### Your first reel

Put a video in the `Raw` folder, open a new assistant session in the studio folder, and say:

```text
Edit Raw/my-video.mp4 as a reel for Instagram and TikTok.
Show me the transcript, ask before removing any words, and open the editor so I can review with you.
```

You receive a vertical MP4 in `Outputs`, an SRT subtitle file for recorded videos, an optional cover frame, and separate post descriptions for each platform.

## What it does

| | |
| --- | --- |
| **Edits recordings** | Local transcription you can correct word by word, pause trimming that never removes a word, and cut suggestions that wait for your approval. Handles iPhone HDR and variable frame rate footage. |
| **Animates ideas** | Scenes chosen by meaning: counters, charts, chats, maps, rebuilt screens, flows and comparisons. When no ready scene fits, the assistant writes one for your project with fields you can edit. |
| **Writes Arabic properly** | Eleven headline animations that keep letters joined, live kashida stretching, 15 font choices, and a check that stops delivery on missing glyphs or broken joining. |
| **Learns from a reference** | Breaks down a reel you name into cuts, on-screen text, music and effects, then drafts a style recipe for your own video. |
| **Splits long talks** | Suggests stand-alone clips from a podcast or interview, then prepares and exports the ones you pick in order. |
| **Designs sound** | Synthesised effects plus 28 recorded CC0 sounds, placed on real changes in the picture and mixed under your voice. |
| **Checks before delivery** | Instagram Reels safe areas, distance from your face, loudness and encoding. A failed check stops the export. |
| **Resumes and revises** | Continues an interrupted render, replaces only the audio, or re-renders only the changed part of the picture. |

### Pick a starting point

| | Edit a recording | Motion without a recording | Batch from a podcast |
| --- | --- | --- | --- |
| **You provide** | One video | An idea and its text | One long video |
| **Transcript** | Yes, you review it | Not needed | Yes, you review it |
| **You appear on screen** | Yes, or use the Cartoon style | No | Yes |
| **SRT file** | Yes | No | Yes, per clip |
| **Result** | One reel | One reel | A set of clips, up to 10 minutes each |
| **Guide** | [Editing](instructions/EDITING.md) | [Graphics](instructions/GRAPHICS.md) | [Podcast](instructions/PODCAST.md) |

### The live editor

The editor opens with the first draft and stays open while the assistant works. Change caption text and timing, scenes, cuts, effects, camera moves, font and digits. Every change can be undone, and earlier versions stay in the history.

<p align="center"><img src="docs/images/readme/shot-editor.png" alt="The live review editor with preview, caption and scene panels, and a timeline" width="100%"></p>
<p align="center"><sub>Real screenshot of the editor with a bundled example project. The interface is in Arabic.</sub></p>

## Styles

Eleven styles, each with its own type, motion and sound. Name one, fix one in your settings, or let the assistant choose and tell you why.

<table>
  <tr>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/section-deck.md"><img src="docs/images/style-section-deck.jpg" alt="Section Deck style" width="100%"></a><br><b>Section Deck</b><br><sub>Bold headings and numbered steps</sub></td>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/kinetic-paper.md"><img src="docs/images/style-kinetic-paper.jpg" alt="Kinetic Paper style" width="100%"></a><br><b>Kinetic Paper</b><br><sub>Poster type and ink strips</sub></td>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/magazine-interview.md"><img src="docs/images/style-magazine-interview.jpg" alt="Magazine Interview style" width="100%"></a><br><b>Magazine Interview</b><br><sub>Chapters, quotes and turning pages</sub></td>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/liquid-glass.md"><img src="docs/images/style-liquid-glass.jpg" alt="Liquid Glass style" width="100%"></a><br><b>Liquid Glass</b><br><sub>Glass panels over coloured light</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/calligraphic-receipts.md"><img src="docs/images/style-calligraphic-receipts.jpg" alt="Calligraphic Receipts style" width="100%"></a><br><b>Calligraphic Receipts</b><br><sub>Ruqaa headline beside a receipt</sub></td>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/paper-collage.md"><img src="docs/images/style-paper-collage.jpg" alt="Paper Collage style" width="100%"></a><br><b>Paper Collage</b><br><sub>Cut paper and tape</sub></td>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/grid-glide.md"><img src="docs/images/style-grid-glide.jpg" alt="Grid Glide style" width="100%"></a><br><b>Grid Glide</b><br><sub>Words glide in beside real screens</sub></td>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/one-shot.md"><img src="docs/images/style-one-shot.jpg" alt="One Shot style" width="100%"></a><br><b>One Shot</b><br><sub>One unbroken take, no cuts</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/cartoon.md"><img src="docs/images/style-cartoon.jpg" alt="Cartoon style" width="100%"></a><br><b>Cartoon</b><br><sub>A drawn narrator explains for you</sub></td>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/documentary.md"><img src="docs/images/style-documentary.jpg" alt="Documentary style" width="100%"></a><br><b>Documentary</b><br><sub>Paper maps with a red route</sub></td>
    <td align="center" width="25%" valign="top"><a href="instructions/styles/layered-speaker.md"><img src="docs/images/style-layered-speaker.jpg" alt="Layered Speaker style" width="100%"></a><br><b>Layered Speaker</b><br><sub>Big words behind and around you</sub></td>
  </tr>
</table>

These are frames rendered by the studio itself with sample text. Section Deck takes your brand colours; the others keep their own. Full guide: [Styles](instructions/STYLES.md).

## How it works

<p align="center"><img src="docs/images/readme/workflow.png" alt="Workflow: your recording goes through transcript, cut, scenes, sound, review and delivery" width="100%"></p>

A production manager plans the edit and hands bounded jobs to specialist agents. Only the manager writes to your project and talks to you.

<p align="center"><img src="docs/images/readme/team.png" alt="The production manager and its eight specialist agents" width="100%"></p>

### Architecture

<p align="center"><img src="docs/images/readme/architecture.png" alt="Architecture: assistant guides drive local scripts, which drive the Remotion engine and media tools and write to your workspace" width="100%"></p>

| Path | What is in it |
| --- | --- |
| [`AGENTS.md`](AGENTS.md), `.claude/`, `.agents/` | Entry point, agents and skills for Claude Code and Codex |
| [`instructions/`](instructions) | Guides the assistant follows: editing, styles, sound, review, delivery |
| [`scripts/`](scripts) | Setup, settings, editing, rendering and checks (Node.js, some Python) |
| [`engine/`](engine) | Remotion and React scenes, styles, motion library and the live editor |
| [`Sound-Kits/`](Sound-Kits) | Sound recipes and CC0 recordings with a source ledger |
| [`tests/`](tests) | Automated tests |
| `Raw/`, `Projects/`, `Outputs/`, `Tools/`, `state/` | Your files and downloaded tools; ignored by Git and untouched by updates |

## Configuration

Say **«افتح إعداداتي»** or run `node scripts/studio.mjs settings`. Each choice can be fixed or left automatic, and you can override it for a single video.

<p align="center"><img src="docs/images/readme/shot-settings.png" alt="The settings screen on the style step" width="100%"></p>
<p align="center"><sub>Real screenshot of the settings screen.</sub></p>

The screen saves `PROFILE.json`, which stays on your PC:

```json
{
  "schemaVersion": 3,
  "name": "Your name or brand",
  "handle": null,
  "language": "ar-EG",
  "ending": {"followCard": false, "ctaDefault": null, "signOff": null},
  "brand": {"primary": "#121214", "accent": "#FF4D2E", "background": null, "text": null},
  "platforms": ["instagram", "tiktok"],
  "preferences": {
    "style": {"mode": "fixed", "value": "kinetic-paper"},
    "captionsGrouping": {"mode": "auto", "value": null},
    "captionsPresentation": {"mode": "auto", "value": null},
    "font": {"mode": "fixed", "value": "Cairo"},
    "writingStyle": {"mode": "auto", "value": null},
    "palette": {"mode": "auto", "value": null}
  }
}
```

Check it with `node scripts/profile.mjs check`. All fields are described in [Settings](instructions/SETTINGS.md).

| Command | Purpose |
| --- | --- |
| `node scripts/studio.mjs setup` | Install or resume the installation |
| `node scripts/studio.mjs status` | Show setup progress |
| `node scripts/studio.mjs settings` | Open the settings screen |
| `node scripts/studio.mjs doctor --quick` | Check the installation without rendering |
| `node scripts/studio.mjs doctor` | Render and check a test reel |
| `node scripts/studio.mjs check` | Look for a new release |
| `node scripts/studio.mjs update` | Install the newest release |

### What leaves your PC

- **Setup and updates** download tools from their official sources and check this repository for releases.
- **Extra listening** is optional. It sends one reel you name to Google Gemini, with your own key and your consent each time.
- **Usage statistics** are off. The code inherited from Reel Studio has no destination configured here, so it records and sends nothing.

## Troubleshooting

Tell the assistant **«افحص النظام»**, or run `node scripts/studio.mjs status` and look at `reason`.

| Reason | What to do |
| --- | --- |
| `path` | Move the studio to a short local path with no `package.json` in any folder above it. |
| `network`, `timeout` | Run setup again. It resumes where it stopped. Check your VPN or proxy if it repeats. |
| `disk-full` | Free the space named in the message, or move the folder to another drive. |
| `file-locked` | Exclude the folder from antivirus scanning and OneDrive sync, then run setup again. |
| `hash` | A proxy or security tool may have changed the download. Run setup again. |
| `missing-runtime` | Install Microsoft's [x64 Visual C++ Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe), then run setup again. |
| `unknown` | Read `state/setup.log`. |

**macOS, Linux or mobile?** Not supported. Setup stops before downloading anything.

Still stuck? [Open an issue](https://github.com/youneselhafili/Reel-Studio/issues/new) with your version, the step that stopped and the error text. Remove personal details from logs and screenshots first.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing the studio. To add a style, follow the [style checklist](instructions/STYLE-AUTHORING.md). Release notes are in [CHANGELOG.md](CHANGELOG.md).

## License and attribution

Younes Studio is maintained by [Younes El Hafili](https://github.com/youneselhafili) and released under the [Apache License 2.0](LICENSE).

It is based on **Reel Studio 4.1.2**, Copyright 2026 Mohamed Abdou. The editing engine, styles and tooling come from that project. This version changes the name, visual identity, documentation, support links and usage statistics; [MODIFICATIONS.md](MODIFICATIONS.md) lists the changed files. Younes Studio is not affiliated with or endorsed by the original author.

Third-party tools keep their own licenses, listed in [NOTICE.md](NOTICE.md). Check two before commercial use:

- **Remotion** is free for individuals, non-profits and companies with up to 3 employees. Larger companies need a [company license](https://www.remotion.dev/license).
- **FFmpeg** is downloaded during setup as a GPL-3.0 build and is not redistributed here.
