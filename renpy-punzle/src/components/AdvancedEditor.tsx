import React, { useState, useRef, useEffect } from 'react'
import Editor from '@monaco-editor/react'
import { 
  CodeIcon, 
  PlayIcon, 
  BugIcon, 
  CheckCircleIcon, 
  XCircleIcon,
  ZapIcon,
  BookIcon,
  LayersIcon,
  TerminalIcon
} from 'lucide-react'

interface AdvancedEditorProps {
  content: string
  onChange: (content: string) => void
  language?: string
  onRun?: () => void
  onDebug?: () => void
  onLint?: () => void
}

const AdvancedEditor: React.FC<AdvancedEditorProps> = ({
  content,
  onChange,
  language = 'python',
  onRun,
  onDebug,
  onLint
}) => {
  const editorRef = useRef<any>(null)
  const [showSnippets, setShowSnippets] = useState(false)
  const [showMacros, setShowMacros] = useState(false)
  const [lintResults, setLintResults] = useState<any[]>([])
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 })
  const [selectionCount, setSelectionCount] = useState(0)

  const snippets = [
    { name: 'Character Definition', trigger: 'char', template: 'define ${1:name} = Character("${1:name}", color="${2:#ffffff}")' },
    { name: 'Label Definition', trigger: 'label', template: 'label ${1:name}:\n    ${0}' },
    { name: 'Scene Statement', trigger: 'scene', template: 'scene ${1:bg_name}' },
    { name: 'Show Statement', trigger: 'show', template: 'show ${1:image_name} ${2:at center}' },
    { name: 'Hide Statement', trigger: 'hide', template: 'hide ${1:image_name}' },
    { name: 'Jump Statement', trigger: 'jump', template: 'jump ${1:label_name}' },
    { name: 'Call Statement', trigger: 'call', template: 'call ${1:label_name}' },
    { name: 'Menu Definition', trigger: 'menu', template: 'menu:\n    "${1:Option 1}":\n        jump ${2:label1}\n    "${3:Option 2}":\n        jump ${4:label2}' },
    { name: 'Image Declaration', trigger: 'image', template: 'image ${1:name} = "${2:file.png}"' },
    { name: 'Init Block', trigger: 'init', template: 'init:\n    ${0}' },
    { name: 'Python Statement', trigger: 'python', template: '$ ${1:python_code}' },
    { name: 'If Statement', trigger: 'if', template: 'if ${1:condition}:\n    ${2:action}\n${3:else:}\n    ${4:else_action}' },
  ]

  const macros = [
    { name: 'Wrap in Label', description: 'Wrap selection in a label block' },
    { name: 'Convert to Menu', description: 'Convert dialog to menu choices' },
    { name: 'Add Character Colors', description: 'Auto-assign colors to characters' },
    { name: 'Format Script', description: 'Auto-format Ren\'Py script' },
    { name: 'Extract to Function', description: 'Extract selection to Python function' },
    { name: 'Comment Selection', description: 'Comment out selected lines' },
    { name: 'Uncomment Selection', description: 'Uncomment selected lines' },
  ]

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor
    
    // Add custom keyboard shortcuts
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      // Save shortcut handled by parent
    })
    
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyK, () => {
      setShowSnippets(!showSnippets)
    })
    
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyM, () => {
      setShowMacros(!showMacros)
    })

    // Track cursor position
    editor.onDidChangeCursorPosition((e: any) => {
      setCursorPosition({ line: e.position.lineNumber, column: e.position.column })
    })

    // Track selections
    editor.onDidChangeCursorSelection((e: any) => {
      setSelectionCount(e.selections.length)
    })
  }

  const insertSnippet = (snippet: any) => {
    const editor = editorRef.current
    if (!editor) return

    const position = editor.getPosition()
    const selection = editor.getSelection()
    
    if (selection && !selection.isEmpty()) {
      editor.executeEdits('', [{
        range: selection,
        text: snippet.template,
        forceMoveMarkers: true
      }])
    } else {
      const Monaco = (window as any).monaco
      editor.executeEdits('', [{
        range: new Monaco.Range(position.lineNumber, position.column, position.lineNumber, position.column),
        text: snippet.template,
        forceMoveMarkers: true
      }])
    }
    
    setShowSnippets(false)
  }

  const runMacro = (macroName: string) => {
    const editor = editorRef.current
    if (!editor) return

    const selection = editor.getSelection()
    const selectedText = selection ? editor.getModel().getValueInRange(selection) : ''

    switch (macroName) {
      case 'Wrap in Label':
        if (selectedText) {
          const labelName = `label_${Date.now()}`
          editor.executeEdits('', [{
            range: selection,
            text: `label ${labelName}:\n    ${selectedText.split('\n').map(line => '    ' + line).join('\n')}`,
            forceMoveMarkers: true
          }])
        }
        break
      case 'Comment Selection':
        if (selectedText) {
          const commented = selectedText.split('\n').map(line => '# ' + line).join('\n')
          editor.executeEdits('', [{
            range: selection,
            text: commented,
            forceMoveMarkers: true
          }])
        }
        break
      case 'Uncomment Selection':
        if (selectedText) {
          const uncommented = selectedText.split('\n').map(line => 
            line.startsWith('# ') ? line.substring(2) : line
          ).join('\n')
          editor.executeEdits('', [{
            range: selection,
            text: uncommented,
            forceMoveMarkers: true
          }])
        }
        break
      // Add more macro implementations
    }
    
    setShowMacros(false)
  }

  const handleLint = async () => {
    if (onLint) {
      onLint()
    }
    
    // Simulate linting
    const results = [
      { line: 5, column: 10, message: 'Unused variable', severity: 'warning' },
      { line: 12, column: 5, message: 'Missing semicolon', severity: 'error' },
    ]
    setLintResults(results)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Editor Toolbar */}
      <div className="bg-gray-800 border-b border-gray-700 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Snippets Button */}
          <button
            onClick={() => setShowSnippets(!showSnippets)}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors"
          >
            <BookIcon className="w-4 h-4" />
            Snippets
          </button>

          {/* Macros Button */}
          <button
            onClick={() => setShowMacros(!showMacros)}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors"
          >
            <ZapIcon className="w-4 h-4" />
            Macros
          </button>

          {/* Actions */}
          <div className="h-6 w-px bg-gray-600 mx-2" />

          {onRun && (
            <button
              onClick={onRun}
              className="flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors"
            >
              <PlayIcon className="w-4 h-4" />
              Run
            </button>
          )}

          {onDebug && (
            <button
              onClick={onDebug}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
            >
              <BugIcon className="w-4 h-4" />
              Debug
            </button>
          )}

          <button
            onClick={handleLint}
            className="flex items-center gap-1 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded transition-colors"
          >
            <CheckCircleIcon className="w-4 h-4" />
            Lint
          </button>
        </div>

        {/* Status Bar */}
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span>Ln {cursorPosition.line}, Col {cursorPosition.column}</span>
          {selectionCount > 1 && (
            <span>{selectionCount} selections</span>
          )}
          <span>Python</span>
        </div>
      </div>

      {/* Editor Container */}
      <div className="flex-1 relative">
        <Editor
          height="100%"
          defaultLanguage={language}
          value={content}
          onChange={(value) => onChange(value || '')}
          onMount={handleEditorDidMount}
          theme="vs-dark"
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            wordWrap: 'on',
            multiCursorModifier: 'ctrlCmd',
            quickSuggestions: true,
            suggestOnTriggerCharacters: true,
            formatOnPaste: true,
            formatOnType: true,
          }}
        />

        {/* Snippets Panel */}
        {showSnippets && (
          <div className="absolute top-0 right-0 w-80 bg-gray-800 border-l border-gray-700 h-full overflow-auto shadow-xl">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-sm font-semibold text-white">Snippets</h3>
              <p className="text-xs text-gray-400 mt-1">Press Ctrl+K to toggle</p>
            </div>
            <div className="p-2">
              {snippets.map((snippet, index) => (
                <button
                  key={index}
                  onClick={() => insertSnippet(snippet)}
                  className="w-full text-left px-3 py-2 hover:bg-gray-700 rounded transition-colors"
                >
                  <div className="text-sm text-white font-medium">{snippet.name}</div>
                  <div className="text-xs text-gray-400">{snippet.trigger}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Macros Panel */}
        {showMacros && (
          <div className="absolute top-0 right-0 w-80 bg-gray-800 border-l border-gray-700 h-full overflow-auto shadow-xl">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-sm font-semibold text-white">Macros</h3>
              <p className="text-xs text-gray-400 mt-1">Press Ctrl+M to toggle</p>
            </div>
            <div className="p-2">
              {macros.map((macro, index) => (
                <button
                  key={index}
                  onClick={() => runMacro(macro.name)}
                  className="w-full text-left px-3 py-2 hover:bg-gray-700 rounded transition-colors"
                >
                  <div className="text-sm text-white font-medium">{macro.name}</div>
                  <div className="text-xs text-gray-400">{macro.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Lint Results Panel */}
        {lintResults.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 max-h-48 overflow-auto">
            <div className="p-3 border-b border-gray-700 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Lint Results</h3>
              <button
                onClick={() => setLintResults([])}
                className="text-gray-400 hover:text-white"
              >
                <XCircleIcon className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2">
              {lintResults.map((result, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-2 px-3 py-2 rounded ${
                    result.severity === 'error' ? 'bg-red-900/30' : 'bg-yellow-900/30'
                  }`}
                >
                  {result.severity === 'error' ? (
                    <XCircleIcon className="w-4 h-4 text-red-400 mt-0.5" />
                  ) : (
                    <CheckCircleIcon className="w-4 h-4 text-yellow-400 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="text-sm text-white">{result.message}</div>
                    <div className="text-xs text-gray-400">Line {result.line}, Column {result.column}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdvancedEditor
