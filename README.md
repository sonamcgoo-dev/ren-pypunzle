# ren-pypunzle

**Ren'PyPunzle** is a fantasy-themed, AI-powered SDK and desktop application for building [Ren'Py](https://www.renpy.org/) visual novels. It combines a rich storybook UI, an integrated script editor, asset management, and AI-assisted content generation (via [Ollama](https://ollama.com/) or compatible APIs) into a single cross-platform desktop app built with [Tauri](https://tauri.app/) + React.

## Features

- 🪄 **AI script generation** – turn a one-line story idea into a full Ren'Py script
- 🎭 **Character generator** – describe a character and get a fully-defined `Character` object
- 🖼️ **Asset manager** – manage images and audio with a searchable registry
- ✏️ **Script editor** – Monaco-based editor with Ren'Py syntax awareness
- 🔍 **Linter** – detects missing labels, undefined characters, style issues
- 🐛 **Debugger** – breakpoints, step controls, variable inspection
- 📦 **Export** – package the game directory for distribution
- 🧩 **Extensions** – plug in external tools and AI providers

## Getting started

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | 20+ |
| Rust | stable (via [rustup](https://rustup.rs/)) |
| [Ollama](https://ollama.com/) | any (for AI features) |

### Development

```bash
cd renpy-punzle
npm install
npm run tauri:dev
```

### Production build

```bash
cd renpy-punzle
npm run tauri:build
```

Packaged installers are placed in `renpy-punzle/src-tauri/target/release/bundle/`.

## Releases

Pre-built installers for Windows, macOS (Intel + Apple Silicon), and Linux are published automatically on the [Releases](../../releases) page whenever a `v*` tag is pushed.

```bash
git tag v0.1.0
git push origin v0.1.0
```

## License

See [LICENSE](renpy-punzle/LICENSE).
