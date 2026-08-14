# Installation Guide

This guide will help you install and set up Ren'PyPunzle on your system.

## System Requirements

### Windows
- Windows 10 or later
- Node.js 18 or higher
- Rust 1.70 or higher
- At least 4GB RAM
- 2GB free disk space

### macOS
- macOS 11 (Big Sur) or later
- Node.js 18 or higher
- Rust 1.70 or higher
- At least 4GB RAM
- 2GB free disk space

### Linux
- Any modern Linux distribution
- Node.js 18 or higher
- Rust 1.70 or higher
- At least 4GB RAM
- 2GB free disk space

## Prerequisites Installation

### Installing Node.js

Download and install Node.js from [nodejs.org](https://nodejs.org/):
- Select the LTS version (Long Term Support)
- Follow the installation wizard for your OS

Verify installation:
```bash
node --version
npm --version
```

### Installing Rust

Download and install Rust from [rustup.rs](https://rustup.rs/):
- Run the installation command
- Follow the prompts

Verify installation:
```bash
rustc --version
cargo --version
```

### Installing Ollama (Optional but Recommended)

For local AI model support, install Ollama:

1. Download from [ollama.ai](https://ollama.ai/)
2. Install and start the service:
   ```bash
   ollama serve
   ```
3. Pull a model:
   ```bash
   ollama pull llama3
   ```

## Installation Steps

### Option 1: Clone from Repository

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/renpy-punzle.git
   cd renpy-punzle
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

### Option 2: Download Release

1. Download the latest release from GitHub
2. Extract the archive
3. Run the executable:
   - Windows: `renpy-punzle.exe`
   - macOS: `Ren'PyPunzle.app`
   - Linux: `renpy-punzle`

## Building from Source

### Development Build

```bash
npm run tauri:dev
```

### Production Build

```bash
npm run tauri:build
```

The built application will be in `src-tauri/target/release/bundle/`

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:
```bash
# Windows
netstat -ano | findstr :5173
taskkill /F /PID <PID>

# macOS/Linux
lsof -ti:5173 | xargs kill -9
```

### Node.js Version Issues

Ensure you're using Node.js 18 or higher:
```bash
nvm install 18
nvm use 18
```

### Rust Installation Issues

If Rust installation fails, try:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

### Dependency Installation Errors

Clear npm cache and retry:
```bash
npm cache clean --force
npm install
```

## Next Steps

After installation:
1. Read the [User Guide](./USER_GUIDE.md)
2. Explore the [API Documentation](./API.md)
3. Check out the [Templates Guide](./TEMPLATES.md)
4. Review [Contributing Guidelines](../CONTRIBUTING.md)

## Support

If you encounter issues:
- Check the [FAQ](./FAQ.md)
- Search existing [GitHub Issues](https://github.com/yourusername/renpy-punzle/issues)
- Create a new issue with detailed information
