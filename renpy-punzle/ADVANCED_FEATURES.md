# Advanced Features for Power Users

This document outlines the advanced features added to the Ren'Py AI Builder for power users, including enhanced editing tools, BYOK capabilities, extension system, debugging tools, and workspace management.

## 🚀 Advanced Editing Tools

### Enhanced Script Editor
The script editor now includes advanced features for power users:

- **Code Snippets**: Pre-built templates for common Ren'Py patterns
  - Character definitions
  - Label definitions
  - Scene/show/hide statements
  - Menu definitions
  - Image declarations
  - Init blocks
  - Conditional statements

- **Macros**: Automated code transformations
  - Wrap selection in label blocks
  - Convert dialog to menu choices
  - Auto-assign character colors
  - Format scripts automatically
  - Extract to Python functions
  - Comment/uncomment selections

- **Multi-cursor Editing**: Edit multiple locations simultaneously
- **Keyboard Shortcuts**: 
  - `Ctrl+K` - Toggle snippets panel
  - `Ctrl+M` - Toggle macros panel
  - `Ctrl+S` - Save file
  - Custom shortcuts for all common operations

### Command Palette
- **Access**: `Ctrl+Shift+P`
- **Features**:
  - Quick navigation to any page
  - Execute editing commands
  - Trigger AI operations
  - Control debugging
  - Access settings
  - Search through all available commands

## 🔐 Enhanced BYOK (Bring Your Own Key)

### Custom API Endpoints
Configure custom AI endpoints beyond the built-in options:

- **Endpoint Configuration**:
  - Custom URLs for any AI service
  - Support for GET, POST, PUT, DELETE methods
  - Custom headers and authentication
  - Multiple auth types: Bearer, Basic, API Key, None

- **Cost Tracking**:
  - Track total costs across all endpoints
  - Monitor requests made and tokens used
  - Per-endpoint cost breakdown
  - Configure cost per request and per 1K tokens
  - Reset cost tracking functionality

- **Endpoint Management**:
  - Test endpoint connectivity
  - Enable/disable endpoints
  - Rate limiting configuration
  - Usage statistics per endpoint

## 🧩 Extension System

### Plugin Architecture
Extend the application's functionality through extensions:

- **Extension Capabilities**:
  - Script generation
  - Image generation
  - Audio generation
  - Linting
  - Debugging
  - Custom capabilities

- **Extension Management**:
  - Install extensions from manifest URLs
  - Enable/disable extensions
  - Configure extension settings
  - Permission management
  - Update and remove extensions

- **Task System**:
  - Track extension task execution
  - Monitor task status and progress
  - View task history and results
  - Error handling and reporting

### Creating Extensions
Extensions are defined via JSON manifests:

```json
{
  "name": "My Custom Extension",
  "version": "1.0.0",
  "author": "Your Name",
  "description": "Extension description",
  "capabilities": [
    {
      "type": "script_generation",
      "name": "custom_script_gen",
      "endpoint": "https://api.example.com/generate",
      "method": "POST"
    }
  ],
  "permissions": ["network", "file_system"],
  "config": {
    "api_key": "",
    "model": "custom-model"
  }
}
```

## 🐛 Debugging Tools

### Breakpoint System
- **Breakpoint Management**:
  - Set breakpoints on any line
  - Conditional breakpoints
  - Enable/disable breakpoints
  - Hit count tracking
  - Breakpoint persistence

### Debug Controls
- **Execution Control**:
  - Start/Stop debug sessions
  - Continue execution
  - Step over (F10)
  - Step into (F11)
  - Step out (Shift+F11)
  - Pause execution

### Variable Inspection
- **Variable Watch**:
  - View local, global, and store variables
  - Real-time variable updates
  - Variable type information
  - Modify variable values during debugging

### Expression Evaluator
- **Live Evaluation**:
  - Execute Python expressions
  - Evaluate Ren'Py store variables
  - Test conditions and expressions
  - View results immediately

### Console Output
- **Debug Console**:
  - Real-time logging
  - Error messages
  - Execution tracking
  - Custom logging

## 🏢 Workspace Management

### Workspace Organization
- **Multiple Workspaces**:
  - Create separate workspaces for different projects
  - Switch between workspaces
  - Workspace-specific settings
  - Project organization per workspace

### Workspace Settings
- **Customization Options**:
  - Theme selection (dark/light)
  - Font size and family
  - Tab size configuration
  - Auto-save settings
  - Word wrap preferences
  - Minimap toggle
  - Line numbers toggle

### Recent Projects
- **Quick Access**:
  - Track recently opened projects
  - Quick reopen functionality
  - Clear recent history
  - Per-workspace recent projects

## 🔄 Batch Operations

### Batch Processing
- **Operation Types**:
  - Generate content for multiple items
  - Process multiple files
  - Convert formats in bulk
  - Export multiple projects

- **Progress Tracking**:
  - Real-time progress updates
  - Item completion tracking
  - Error reporting
  - Cancellation support

### Operation Management
- **Queue System**:
  - Queue multiple operations
  - Monitor running operations
  - View completed operations
  - Clear completed operations

## 🔍 Ren'Py Script Linter

### Linting Rules
- **Syntax Checking**:
  - Required elements (start label, init blocks)
  - Quote matching
  - Indentation validation
  - Line length limits

- **Semantic Analysis**:
  - Undefined label detection
  - Undefined character usage
  - Undefined image references
  - Missing return statements

- **Style Guidelines**:
  - Trailing whitespace
  - Comment requirements
  - Naming conventions
  - Code organization

### Lint Actions
- **Automatic Fixes**:
  - Remove trailing whitespace
  - Fix indentation
  - Format code
  - Apply style corrections

- **Issue Management**:
  - Severity levels (error, warning, info, hint)
  - Line and column information
  - Suggestions for fixes
  - Suppression capabilities

## ⌨️ Keyboard Shortcuts

### Global Shortcuts
- `Ctrl+Shift+P` - Command Palette
- `Ctrl+Shift+D` - Go to Dashboard
- `Ctrl+Shift+B` - Go to Game Builder
- `Ctrl+Shift+E` - Go to Script Editor
- `Ctrl+Shift+P` - Go to Preview
- `Ctrl+,` - Go to Settings

### Editor Shortcuts
- `Ctrl+S` - Save file
- `Ctrl+K` - Toggle snippets
- `Ctrl+M` - Toggle macros
- `Shift+Alt+F` - Format document
- `Ctrl+Shift+L` - Run linter

### Debug Shortcuts
- `F5` - Start debugging / Continue
- `F10` - Step over
- `F11` - Step into
- `Shift+F11` - Step out
- `Ctrl+Shift+F5` - Stop debugging

## 🎯 Power User Workflow

### Recommended Workflow
1. **Set up Workspace**: Create a dedicated workspace for your project
2. **Configure BYOK**: Add your custom API endpoints with cost tracking
3. **Install Extensions**: Add extensions for specialized functionality
4. **Use Advanced Editor**: Leverage snippets and macros for faster coding
5. **Lint Regularly**: Use the integrated linter to catch issues early
6. **Debug Effectively**: Use breakpoints and variable inspection
7. **Batch Operations**: Process multiple items efficiently
8. **Customize Settings**: Configure the environment to your preferences

### Tips for Maximum Productivity
- Use the command palette for quick access to all features
- Create custom snippets for your frequently used patterns
- Set up conditional breakpoints for complex debugging
- Use batch operations for repetitive tasks
- Organize projects into logical workspaces
- Monitor costs with BYOK tracking
- Extend functionality with custom extensions

## 🔧 Technical Implementation

### Architecture
- **Frontend**: React with TypeScript
- **State Management**: Zustand stores for each feature area
- **Backend**: Rust with Tauri for performance
- **Editor**: Monaco Editor with custom extensions
- **Linting**: Custom Ren'Py linter in Rust
- **Debugging**: Custom debugger implementation

### Extension Points
- Custom editor extensions via Monaco API
- Backend command handlers in Rust
- AI model integration layer
- File system abstraction
- UI component composition

## 📚 Additional Resources

### Documentation
- [Main README](./README.md) - Basic usage and setup
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System architecture
- [API Documentation](./docs/api.md) - Backend API reference
- [Extension Guide](./docs/extensions.md) - Creating extensions

### Community
- Report issues and feature requests
- Share custom extensions
- Contribute to the project
- Join discussions

---

These advanced features provide power users with the tools needed for efficient game development, from AI integration to debugging and everything in between.
