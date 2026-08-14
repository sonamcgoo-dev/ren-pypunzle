# Frequently Asked Questions

## General

### What is Ren'PyPunzle?

Ren'PyPunzle is a fantasy-themed AI-powered Windows SDK for creating Ren'Py visual novel games. It combines natural language processing with the Ren'Py engine to help you create games through a beautiful, storybook-inspired interface.

### Is Ren'PyPunzle free?

Yes! Ren'PyPunzle is open-source and free to use. However, some AI providers (OpenAI, Anthropic) may require paid API keys.

### What platforms does Ren'PyPunzle support?

Currently, Ren'PyPunzle is designed for Windows. macOS and Linux support is planned for future releases.

## Installation

### Do I need to install Ren'Py?

Yes, you need the Ren'Py SDK to build and export your games. You can download it from [renpy.org](https://www.renpy.org/).

### Do I need to install Ollama?

Ollama is optional but recommended for local AI model support. Without it, you'll need to use cloud AI providers (OpenAI, Anthropic, etc.).

### Can I use Ren'PyPunzle without internet?

Yes, if you have Ollama installed with local models, you can use Ren'PyPunzle entirely offline.

## AI and Generation

### Which AI models are supported?

- **Local (via Ollama)**: LLaMA 3, Mistral, and others
- **Cloud**: OpenAI (GPT-4), Anthropic (Claude), Hugging Face models

### Do I need to pay for AI generation?

- Local models (Ollama): Free
- Cloud models: Depends on the provider (OpenAI, Anthropic, etc.)

### Can I use my own AI API keys?

Yes! Use the BYOK (Bring Your Own Key) feature in the Artifacts settings to configure your own API keys and endpoints.

### How accurate is the AI generation?

AI generation is quite good for creating initial drafts and inspiration. However, you should always review and refine the generated content to ensure it meets your quality standards.

## Features

### What are story templates?

Story templates are pre-defined structures for different genres (fantasy, romance, mystery, etc.) that help you get started quickly. You can also create custom templates.

### Can I create custom templates?

Yes! Go to the Story Templates page and click "Create Template" to define your own templates with custom structure and prompts.

### What is the workspace feature?

Workspaces allow you to organize multiple projects with different settings. You can have separate workspaces for different game projects or genres.

### What are batch operations?

Batch operations allow you to process multiple files or tasks simultaneously, such as generating images for multiple characters or converting multiple files.

### Can I extend Ren'PyPunzle?

Yes! Ren'PyPunzle has an extension system that allows you to add custom functionality through manifest-based extensions.

## Script Editing

### What editor does Ren'PyPunzle use?

Ren'PyPunzle uses Monaco Editor (the same editor used in VS Code) with custom Ren'Py syntax highlighting.

### Does the editor support code completion?

Yes, the editor includes code snippets for common Ren'Py patterns and basic auto-completion.

### Can I debug my Ren'Py scripts?

Yes! Use the Divination (Debug) tools to set breakpoints, inspect variables, and step through your code.

## Export and Distribution

### Can I export my game?

Yes! Ren'PyPunzle integrates with the Ren'Py SDK to build and export your games.

### What formats can I export to?

You can export to Windows, macOS, Linux, Android, and iOS (depending on your Ren'Py SDK configuration).

### Can I distribute my games commercially?

Yes! Games created with Ren'PyPunzle are yours to distribute as you wish. Note that some AI-generated content may have licensing restrictions.

## Troubleshooting

### The development server won't start

If port 5173 is already in use:
```bash
# Windows
netstat -ano | findstr :5173
taskkill /F /PID <PID>

# macOS/Linux
lsof -ti:5173 | xargs kill -9
```

### AI generation is slow

- Try using local models (Ollama) for faster generation
- Check your internet connection for cloud models
- Reduce the complexity of your prompts

### The editor shows syntax errors

- Use the built-in linter to identify issues
- Check that your Ren'Py syntax is correct
- Review the Ren'Py documentation for proper syntax

### Preview is not working

- Ensure you have a project selected
- Check that game files exist in your project
- Verify the Ren'Py SDK is properly installed

## Security and Privacy

### Is my data safe?

Ren'PyPunzle runs locally on your machine. Your projects and data are stored on your computer unless you choose to use cloud AI providers.

### What data is sent to AI providers?

Only the prompts you submit and the generated responses are sent to AI providers. Your project files and personal data remain on your computer.

### Can I use Ren'PyPunzle in a corporate environment?

Yes, but check with your IT department about using external AI services. You can use local models (Ollama) to avoid sending data to external providers.

## Performance

### What are the system requirements?

- Windows 10 or later
- Node.js 18 or higher
- Rust 1.70 or higher
- 4GB RAM minimum (8GB recommended)
- 2GB free disk space

### Why is the initial download large?

The initial download includes development tools and dependencies. The actual application bundle is much smaller (~2MB initial load).

### Can I run Ren'PyPunzle on older computers?

Ren'PyPunzle requires a relatively modern computer due to the Rust backend and React frontend. Computers from the last 5-7 years should work well.

## Community and Support

### Where can I get help?

- Check this FAQ
- Read the [User Guide](./USER_GUIDE.md)
- Search [GitHub Issues](https://github.com/yourusername/renpy-punzle/issues)
- Join community discussions

### How can I contribute?

See the [Contributing Guide](../CONTRIBUTING.md) for information on how to contribute to Ren'PyPunzle.

### Is there a community forum?

Community discussions are hosted on GitHub Discussions. Join us to share your projects, ask questions, and connect with other users!

## Future Plans

### What features are planned?

- macOS and Linux support
- More story templates
- Enhanced AI capabilities
- Collaboration features
- Cloud sync for projects
- Mobile app for on-the-go editing

### When will the next release be?

We don't have a fixed release schedule. Follow the project on GitHub to stay updated on new releases.

## License

### What license is Ren'PyPunzle under?

Ren'PyPunzle is released under the MIT License. See the LICENSE file for details.

### Can I use Ren'PyPunzle in commercial projects?

Yes! The MIT License allows commercial use. However, AI-generated content may have its own licensing restrictions depending on the provider.

## Still Have Questions?

If your question isn't answered here, please:
1. Search existing GitHub issues
2. Create a new issue with your question
3. Join community discussions
4. Contact the maintainers

We're happy to help!
