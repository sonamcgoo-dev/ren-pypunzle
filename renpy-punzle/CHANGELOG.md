# Changelog

All notable changes to Ren'PyPunzle will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-08-30

### Added
- Fantasy storybook-themed UI with magical embellishments
- Story template system with 5 built-in templates
- Template gallery with search and filtering
- Workspace management with custom settings
- Batch operations with progress tracking
- Advanced editor with snippets and macros
- BYOK (Bring Your Own Key) configuration with cost tracking
- Extension system for external app integration
- Ren'Py script linter and syntax checker with auto-fix
- Debugging tools with breakpoints and variable tracking
- Command palette with keyboard shortcuts (Ctrl+Shift+P)
- Custom color palette (parchment, gold, midnight, crystal, forest, ruby)
- Fantasy typography (Cinzel, Cormorant Garamond, Crimson Text, Uncial Antiqua)
- CSS animations replacing framer-motion
- Build optimization with code splitting and minification
- AI-powered script, character, image, and audio generation via Ollama
- Project scaffolding with starter script.rpy
- Asset management with persistent JSON manifests
- File-system commands (read, write, list directory)
- Game export to a target directory

### Changed
- Rebranded from "Ren'Py AI Builder" to "Ren'PyPunzle"
- Moved Monaco Editor to dev dependencies (lazy-loaded)
- Removed framer-motion dependency
- Optimized bundle size from ~25MB to ~2MB initial load
- Enhanced TypeScript configuration with strict mode
- Added ESLint and Prettier for code quality
- Optimized Rust build with LTO and stripping
- Replaced unsafe `static mut DEBUGGER` with safe Tauri managed state (`Mutex<Debugger>`)

### Fixed
- Ren'Py apostrophe parsing error in AdvancedEditor
- Missing Rust backend modules (ai, renpy, project, assets, file_system)
- Missing TypeScript configuration files
- Port conflicts in development server
