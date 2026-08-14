# User Guide

Welcome to Ren'PyPunzle! This guide will help you get started with creating AI-powered Ren'Py visual novel games.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Dashboard Overview](#dashboard-overview)
3. [Creating Your First Game](#creating-your-first-game)
4. [Using Templates](#using-templates)
5. [AI-Powered Generation](#ai-powered-generation)
6. [Script Editing](#script-editing)
7. [Asset Management](#asset-management)
8. [Game Preview](#game-preview)
9. [Advanced Features](#advanced-features)
10. [Troubleshooting](#troubleshooting)

## Getting Started

### First Launch

When you first launch Ren'PyPunzle, you'll see the **Atelier** (Dashboard) with:
- Featured story templates
- Quick action buttons
- Feature highlights
- Getting started guide

### Navigation

The sidebar provides access to all features:
- **Atelier**: Main dashboard
- **New Tale**: Create a new project
- **Weave Magic**: AI-powered game builder
- **Treasury**: Asset management
- **Scribe**: Script editor
- **Crystal Ball**: Game preview
- **Divination**: Debugging tools
- **Artifacts**: BYOK configuration
- **Enchantments**: Extension manager
- **Sanctuary**: Workspace management
- **Crown**: Settings

## Creating Your First Game

### Step 1: Choose a Template

1. Navigate to the **Story Templates** page
2. Browse the available templates
3. Select a template that matches your vision
4. Click "Select" to use it

### Step 2: Create a Project

1. Go to **New Tale**
2. Enter your project name
3. Choose a location for your project
4. Click "Create Project"

### Step 3: Generate Content

1. Navigate to **Weave Magic**
2. Describe your story in natural language
3. Select what to generate (characters, scenes, dialogue)
4. Click "Generate" and let AI work its magic

## Using Templates

### Built-in Templates

Ren'PyPunzle includes 5 pre-built templates:

1. **Fantasy Epic Adventure**
   - Grand magical adventures
   - Heroes, villains, prophecies
   - 3 acts, 15 chapters, 3 endings

2. **School Romance**
   - Heartwarming teen romance
   - Coming of age themes
   - 2 acts, 8 chapters, 2 endings

3. **Mystery Detective**
   - Suspenseful investigations
   - Clues and red herrings
   - 2 acts, 6 chapters, 2 endings

4. **Horror Survival**
   - Terrifying survival stories
   - Desperate choices
   - 1 act, 3 chapters, 4 endings

5. **Cyberpunk Adventure**
   - Futuristic tech tales
   - Humanity vs technology
   - 3 acts, 18 chapters, 4 endings

### Custom Templates

Create your own templates:
1. Go to **Story Templates**
2. Click "Create Template"
3. Define structure, prompts, and settings
4. Save for future use

## AI-Powered Generation

### Story Generation

Describe your story in plain English:
```
"A fantasy adventure where a young mage discovers they can control time. They must stop an ancient evil from destroying their kingdom."
```

### Character Generation

Generate characters with:
```
"Create a brave young mage named Alex with blue eyes and silver hair. They are curious but sometimes reckless."
```

### Scene Generation

Describe scenes:
```
"A magical forest with glowing mushrooms and ancient trees. The sun filters through the leaves, creating mystical patterns on the ground."
```

### Dialogue Generation

Generate dialogue:
```
"Alex confronts the dark sorcerer about their motives. The sorcerer reveals their tragic backstory."
```

## Script Editing

### Using the Scribe

The script editor (Scribe) provides:
- Syntax highlighting for Ren'Py scripts
- Code snippets for common patterns
- Macros for automated transformations
- Multi-cursor editing
- Real-time linting

### Code Snippets

Press `Ctrl+K` to access snippets:
- Character definitions
- Label definitions
- Scene statements
- Menu definitions
- Image declarations

### Macros

Press `Ctrl+M` to access macros:
- Wrap in label block
- Convert to menu
- Add character colors
- Format script
- Comment selection

## Asset Management

### Organizing Assets

The Treasury allows you to:
- Upload images (characters, backgrounds)
- Upload audio (music, sound effects)
- Organize by type and tags
- Search and filter assets

### Supported Formats

- **Images**: PNG, JPG, GIF, WEBP
- **Audio**: MP3, OGG, WAV
- **Music**: MP3, OGG

## Game Preview

### Using the Crystal Ball

Preview your game with:
- Play/pause controls
- Volume adjustment
- Subtitle toggle
- Fullscreen mode
- Console output

### Debugging

Use the Divination tools to:
- Set breakpoints
- Inspect variables
- Step through code
- View call stack

## Advanced Features

### BYOK (Bring Your Own Key)

Configure custom AI endpoints:
1. Go to **Artifacts**
2. Add your API keys
3. Configure custom endpoints
4. Track costs and usage

### Extensions

Extend functionality:
1. Go to **Enchantments**
2. Install extensions from manifest URLs
3. Configure extension settings
4. Enable/disable as needed

### Workspace Management

Organize your projects:
1. Go to **Sanctuary**
2. Create multiple workspaces
3. Customize settings per workspace
4. Switch between workspaces

### Batch Operations

Process multiple items:
1. Start a batch operation
2. Monitor progress
3. Cancel if needed
4. View completed operations

## Troubleshooting

### Common Issues

**AI generation fails**
- Check your API keys
- Verify Ollama is running (for local models)
- Check internet connection (for cloud models)

**Script errors**
- Use the linter to identify issues
- Check for syntax errors
- Verify Ren'Py syntax

**Preview not working**
- Ensure you have a project selected
- Check that game files exist
- Verify Ren'Py SDK is installed

### Getting Help

- Check the [FAQ](./FAQ.md)
- Review [GitHub Issues](https://github.com/yourusername/renpy-punzle/issues)
- Join community discussions

## Tips and Best Practices

1. **Start with templates**: Use built-in templates to learn the structure
2. **Iterate**: Generate, refine, and repeat
3. **Save often**: Auto-save is enabled, but manual saves are recommended
4. **Test frequently**: Use the Crystal Ball to test your game regularly
5. **Organize assets**: Use tags and folders to keep assets organized
6. **Use workspaces**: Separate different projects into workspaces
7. **Monitor costs**: Track AI usage with BYOK cost tracking

## Keyboard Shortcuts

- `Ctrl+Shift+P`: Open command palette
- `Ctrl+K`: Open snippets
- `Ctrl+M`: Open macros
- `Ctrl+S`: Save file
- `F5`: Start debugging
- `F10`: Step over
- `F11`: Step into
- `Shift+F11`: Step out

## Next Steps

- Explore the [API Documentation](./API.md)
- Learn about [Templates](./TEMPLATES.md)
- Contribute to the project (see [CONTRIBUTING.md](../CONTRIBUTING.md))
