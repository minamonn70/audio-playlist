# Audio Playlist

A small PHP and JavaScript audio playlist that plays and downloads audio files stored in this repository. It does not require an external API, account, API key, or database.

## Features

- HTML5 audio playback
- Local MP3, WAV, OGG, M4A, AAC, and FLAC downloads
- Responsive playlist layout
- Server-side download validation that prevents path traversal
- No authentication or credentials by default

## Requirements

- PHP 7.4 or newer
- A browser

## Run locally

1. Open a terminal in the project directory.
2. Copy licensed `.mp3`, `.wav`, `.ogg`, `.m4a`, `.aac`, or `.flac` files into `audio/`.
3. Add matching entries to `data/tracks.json`:

```json
[
  {
    "name": "Endless Summer",
    "artist": "Oceana",
    "file": "endless-summer.mp3"
  },
  {
    "name": "Thunder",
    "artist": "Imagine Dragons",
    "file": "thunder.mp3"
  }
]
```

4. Start PHP's built-in server:

```powershell
php -S localhost:8000
```

5. Visit `http://localhost:8000` in a browser.

The `file` value must contain only the file name; nested paths and query paths are not used. Use audio that you own or that you have permission to distribute.

## Download endpoint

The optional download endpoint is `download.php?file=your-track.mp3`. It only serves files that exist directly inside `audio/` and only accepts the supported extensions listed above.

## Project structure

```text
audio/             Local audio files
data/tracks.json   Playlist metadata
css/style.css      Compiled site styles
scss/style.scss    Source styles
images/            Interface and background images
app.js             Playlist loading and rendering
index.php          Main page
download.php       Validated local download endpoint
```
