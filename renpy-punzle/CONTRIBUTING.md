# Contributing to Ren'PyPunzle

Thank you for your interest in contributing to Ren'PyPunzle! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites

- Node.js 18 or higher
- Rust 1.70 or higher
- Git
- A code editor (VS Code recommended)

### Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/yourusername/renpy-punzle.git
   cd renpy-punzle
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Development Workflow

### Branching

- Create a new branch for your feature or bugfix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
- Or for bugfixes:
   ```bash
   git checkout -b fix/your-bugfix-name
   ```

### Coding Standards

- Follow the existing code style
- Use TypeScript for type safety
- Write clean, readable code
- Add comments for complex logic
- Run linter before committing:
  ```bash
   npm run lint
   npm run format
   ```

### Commit Messages

Follow conventional commits format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for code style changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

Example:
```
feat: add template gallery for story templates
fix: resolve parsing error in AdvancedEditor
docs: update installation instructions
```

### Pull Requests

1. Update your branch with the latest main:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. Push your changes:
   ```bash
   git push origin feature/your-feature-name
   ```

3. Create a pull request on GitHub
4. Fill in the PR template
5. Wait for review and address feedback

## Project Structure

```
renpy-punzle/
├── src/                    # React frontend
│   ├── components/         # Reusable UI components
│   ├── pages/             # Application pages
│   ├── store/             # State management (Zustand)
│   └── utils/             # Utility functions
├── src-tauri/             # Rust backend
│   └── src/               # Rust source code
├── docs/                  # Documentation
├── public/                # Static assets
└── tests/                 # Test files
```

## Adding Features

1. Create an issue to discuss the feature first
2. Implement the feature in a separate branch
3. Add tests if applicable
4. Update documentation
5. Submit a pull request

## Reporting Bugs

1. Check existing issues first
2. Create a new issue with:
   - Clear title
   - Detailed description
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Environment details (OS, Node version, etc.)
   - Screenshots if applicable

## Documentation

- Keep documentation up to date
- Use clear and concise language
- Include code examples where helpful
- Update the CHANGELOG for significant changes

## Questions?

- Open an issue for questions
- Join our discussions
- Check existing documentation

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
