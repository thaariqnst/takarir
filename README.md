# Takarir

[Bahasa Indonesia](README.id.md)

A video player for local MP4 movies with separate SRT subtitles. It is a single HTML file that opens in your browser, with nothing to install.

*Takarir* is the Indonesian word for subtitles.

![A movie playing with the Sync panel open](screenshots/sync.png)

## Get started

1. Download `takarir.html` from the [latest release](../../releases/latest).
2. Open it in Chrome or Edge on a computer.
3. Drop in a movie and its subtitles, or a whole folder.

## Features

- **One-click sync.** Click the line you hear, and the delay is set for you.
- **Drift correction.** Fixes subtitles that slip further out of sync, with two points or a frame rate preset.
- **Automatic pairing.** Matches subtitles to movies by name, and recognizes the language from names like `Movie.en.srt` or `2_English.srt`.
- **Picks up where you left off.** Remembers the position, subtitle, and delay of each movie.
- **Subtitles in the black bar.** Keeps text off the picture, with adjustable font, size, colors, and position.
- **Dialogue tools.** Repeat the last line, search all lines, or make voices clearer.
- **Cleaner subtitles.** Optionally hides sound descriptions and ads.
- **English and Indonesian interface.**

![The movie list](screenshots/movies.png)

## Privacy

Your files stay on your computer. Takarir has no server, account, or tracking, and works without internet. The page's own security policy blocks network requests.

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

- Tested in Chrome on macOS. Other browsers and systems have not been tested yet.
- Works best with H.264 video and AAC audio. Other formats, such as HEVC, depend on your browser and computer. MKV is not supported.
- Chrome may ask for access to your folders again after you close the page.
- Progress and settings are saved in the browser. Clearing its site data removes them.

## Add a language

All interface text is in the `LOCALES` object in `takarir.html`. Copy the `en` block, change its language code and `languageName`, and translate the rest. The new language appears in the menu by itself, and any missing text falls back to English.

## License

[MIT](LICENSE)
