<p align="center"><a href="https://thaariqnst.github.io/takarir/"><img src="screenshots/header.png" alt="Takarir" width="100%"></a></p>

[Bahasa Indonesia](README.id.md)

A video player for local MP4 and MKV movies. It shows separate SRT subtitles and the ones inside MKV files. It runs in your browser, with nothing to install.

**[Open Takarir](https://thaariqnst.github.io/takarir/)**

*Takarir* is the Indonesian word for subtitles.

![A movie playing with the Sync panel open](screenshots/sync.png)

## Get started

1. Open [thaariqnst.github.io/takarir](https://thaariqnst.github.io/takarir/) in Chrome on a computer.
2. Drop in a movie and its subtitles, or a whole folder.

### Install it as an app

Open the [install page](https://thaariqnst.github.io/takarir/install.html) in Chrome and choose **Install**. Takarir gets its own window and icon, works without internet, and updates itself when you are online.

### Use the file only

1. Download **Source code (zip)** from the [latest release](../../releases/latest) and unzip it.
2. Open `takarir.html`. The whole player is in that one file.

The website and the downloaded file save your progress separately.

## Features

- **One-click sync.** Click the line you hear, and the delay is set for you.
- **Drift correction.** Fixes subtitles that slip further out of sync, with two points or a frame rate preset.
- **Automatic pairing.** Matches subtitles to movies by name, and recognizes the language from names like `Movie.en.srt` or `2_English.srt`.
- **Subtitles inside MKV files.** Switch between all languages in the file, handy for anime. Titles and signs keep their place in the picture.
- **Picks up where you left off.** Remembers the position, subtitle, and delay of each movie.
- **Subtitles in the black bar.** Keeps text off the picture, with adjustable font, size, colors, and position.
- **Dialogue tools.** Repeat the last line, search all lines, or make voices clearer.
- **Cleaner subtitles.** Optionally hides sound descriptions and ads.
- **English and Indonesian interface.**

![The movie list](screenshots/movies.png)

## Privacy

Your movies and subtitles stay on your computer and are never uploaded, on the website too. Takarir has no accounts or tracking, and the player's own security policy blocks network requests. The website is hosted by GitHub Pages, so GitHub may log visits to it.

## Keyboard shortcuts

| Key | Action |
|---|---|
| Space | Play or pause |
| ← / → | Back or forward 5 seconds |
| ↑ / ↓ | Volume |
| R | Repeat the last line |
| G / H | Subtitles 50 ms earlier or later |
| C | Subtitles on or off |
| / | Search lines |
| B | Dialogue boost |
| F | Fullscreen |
| M | Mute |
| S | Settings |
| ? | List of shortcuts |

## Good to know

- Chrome is recommended. Takarir has been tested in Chrome on macOS. Edge should work too, but it has not been tested yet, and neither have other browsers and systems.
- Works best with H.264 video and AAC audio. Other formats, such as HEVC, depend on your browser and computer.
- MKV files with Dolby Digital (AC-3, E-AC-3), TrueHD, or DTS audio play without sound in Chrome. Takarir tells you when that happens.
- Subtitles inside MKV files work in the ASS, SSA, SRT, and WebVTT formats. Animation and fonts packed in the file are not used. Picture subtitles (PGS, VobSub) are not supported.
- After you close the page, Chrome asks for access to your folders again. On the website and in the installed app, choose **Allow on every visit** when Chrome offers it. The downloaded file can't keep that access, because Chrome only remembers it for websites.
- Progress and settings are saved in the browser. Clearing its site data removes them.

## Add a language

All interface text is in the `LOCALES` object in `takarir.html`. Copy the `en` block, change its language code and `languageName`, and translate the rest. The new language appears in the menu by itself, and any missing text falls back to English.

The install page has its own texts, in the `TEXTS` object in `install.html`. Add a block with the same language code there and translate all of it, because missing texts on that page don't fall back to English.

## License

[MIT](LICENSE)
