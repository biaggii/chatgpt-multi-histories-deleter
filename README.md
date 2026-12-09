# ChatGPT Multi Histories Deleter

Bulk delete and archive multiple ChatGPT conversations at once — sidebar checkboxes, a selection card, and a queue that keeps running in the background. **100% offline**: no account, no paywall, no telemetry, no server calls.

| Select chats | Selection card |
|---|---|
| ![Chats selected with checkboxes](docs/selected.png) | ![Selection card with 0 selected](docs/empty.png) |

## Features

- **Bulk select** chats straight from the ChatGPT sidebar — checkboxes, *Select all* / *Deselect all*
- **Bulk delete & archive** with an inline confirm step (no accidental wipes)
- **Background-continue**: the run queue is persisted — close the tab mid-run and it resumes when you open ChatGPT again
- **Rate-limit aware**: slows down automatically when ChatGPT throttles requests, then carries on
- **19 UI languages** — follows the ChatGPT page language
- **Offline-first**: zero external requests; everything lives in the extension
- **Settings dialog** with one-tap support-email copy

## Install

### From source (Chrome)

1. `git clone　https://github.com/biaggii/chatgpt-multi-histories-deleter.git` this repo
2. open Ｃhrome->settings->Extensions -> right top Enable Developer mode <img width="190" height="37" alt="image" src="https://github.com/user-attachments/assets/f045fa52-2954-4f36-b49e-986eb9eb4139" />
`chrome://extensions`
3. Enabled **Developer mode** → **Load unpacked** → pick this folder(path to git clone folder)

### Packaged builds

```sh
make chrome    # dist/chatgpt-multi-histories-deleter-<version>-chrome.crx
make firefox   # dist/chatgpt-multi-histories-deleter-<version>.xpi
make clean     # remove build/ and dist/
```

`make chrome` signs the `.crx` with `key.pem` (generated on first build if missing),
so rebuilds on one machine keep the same extension identity. Firefox builds carry a
`gecko.id` in the manifest and upload straight to AMO.

## Project layout

| Path | What it is |
|---|---|
| `src/content.js` | The entire extension UI (Vue 3 + Pinia, bundled inline) and the bulk-queue engine |
| `src/pageBridge.js` | MAIN-world bridge that reads ChatGPT's `/api/auth/session` for diagnostics |
| `src/background.js` | Service worker — error reporting only |
| `chatgpt-multi-histories-deleter.css` | Injected styles, themed for ChatGPT light & dark |
| `_locales/` | 52 locale files (`appName` / `shortDesc`); the 19 full UI translations are inlined in `content.js` |
| `Makefile` | `chrome` / `firefox` / `clean` packaging targets |

## Support

costa.biaggi@gmail.com
