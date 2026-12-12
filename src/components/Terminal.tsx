import { useState, useEffect, useRef, useCallback } from 'react';
import { X } from 'lucide-react';
import { projects } from '../data/projects';
import { skills, experience, education } from '../data/skills';

interface TerminalLine {
  text: string;
  type: 'system' | 'command' | 'output' | 'error' | 'header' | 'instruction' | 'divider';
}

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BOOT_LINES: TerminalLine[] = [
  { text: 'Shariar Hasan / Software engineer', type: 'header' },
  { text: 'Try /projects, /experience or /skills.', type: 'output' },
  { text: 'Type /help for every command.', type: 'instruction' },
];

// ──────────── Command Handlers ────────────

function getHelpOutput(): TerminalLine[] {
  return [
    { text: '', type: 'system' },
    { text: '  Available Commands:', type: 'header' },
    { text: '', type: 'divider' },
    { text: '  /help       — Show this help message', type: 'output' },
    { text: '  /about      — Learn about me', type: 'output' },
    { text: '  /skills     — View my technical skills', type: 'output' },
    { text: '  /projects   — Browse my projects', type: 'output' },
    { text: '  /experience — View my work experience', type: 'output' },
    { text: '  /education  — View my education', type: 'output' },
    { text: '  /contact    — Get my contact info', type: 'output' },
    { text: '  /clear      — Clear the terminal', type: 'output' },
    { text: '  /ask <q>    — Ask AI about Shariar (RAG)', type: 'output' },
    { text: '', type: 'system' },
  ];
}

function getAboutOutput(): TerminalLine[] {
  return [
    { text: '', type: 'system' },
    { text: 'About — Shariar Hasan', type: 'header' },
    { text: '', type: 'system' },
    { text: '  I’m a software engineer in Dhaka. I’ve worked on ISP billing software and machine learning tools for document processing.', type: 'output' },
    { text: '', type: 'system' },
    { text: '  1000+ Problems Solved across platforms', type: 'output' },
    { text: '  2x ICPC Asia Dhaka Regional (Honorable Mention)', type: 'output' },
    { text: '  Software Engineer @ Softifybd (Nov 2025 – Sep 2026)', type: 'output' },
    { text: '', type: 'system' },
    { text: '  Interested in backend development, DevOps and AI/ML', type: 'instruction' },
    { text: '', type: 'system' },
  ];
}

function getSkillsOutput(): TerminalLine[] {
  const lines: TerminalLine[] = [
    { text: '', type: 'system' },
    { text: 'Technical Skills', type: 'header' },
    { text: '', type: 'system' },
  ];

  for (const { label, items } of skills) {
    lines.push({ text: label, type: 'instruction' });
    const skillList = items.map((s) => s.name).join(', ');
    lines.push({ text: `    ${skillList}`, type: 'output' });
    lines.push({ text: '', type: 'system' });
  }

  return lines;
}

function getProjectsOutput(): TerminalLine[] {
  const lines: TerminalLine[] = [
    { text: '', type: 'system' },
    { text: 'Projects', type: 'header' },
    { text: '', type: 'system' },
  ];

  for (let i = 0; i < projects.length; i++) {
    const project = projects[i];
    lines.push({ text: `  [${i + 1}] ${project.title}`, type: 'instruction' });
    lines.push({ text: `      ${project.description}`, type: 'output' });
    lines.push({ text: `      Tech: ${project.technologies.join(', ')}`, type: 'output' });
    lines.push({ text: `      GitHub: ${project.github}`, type: 'output' });
    lines.push({ text: '', type: 'system' });
  }

  return lines;
}

function getExperienceOutput(): TerminalLine[] {
  const lines: TerminalLine[] = [
    { text: '', type: 'system' },
    { text: 'Work Experience', type: 'header' },
    { text: '', type: 'system' },
  ];

  for (const exp of [...experience].reverse()) {
    lines.push({ text: `  ${exp.position} @ ${exp.company}`, type: 'instruction' });
    lines.push({ text: `     ${exp.duration}`, type: 'output' });
    lines.push({ text: `     ${exp.description}`, type: 'output' });
    lines.push({ text: `     Tech: ${exp.technologies.join(', ')}`, type: 'output' });
    lines.push({ text: '', type: 'system' });
  }

  return lines;
}

function getEducationOutput(): TerminalLine[] {
  const lines: TerminalLine[] = [
    { text: '', type: 'system' },
    { text: 'Education', type: 'header' },
    { text: '', type: 'system' },
  ];

  for (const edu of education) {
    lines.push({ text: `  ${edu.degree}`, type: 'instruction' });
    lines.push({ text: `     ${edu.institution}`, type: 'output' });
    lines.push({ text: `     ${edu.duration}`, type: 'output' });
    if (edu.grade) {
      lines.push({ text: `     CGPA: ${edu.grade}`, type: 'output' });
    }
    lines.push({ text: '', type: 'system' });
  }

  return lines;
}

function getContactOutput(): TerminalLine[] {
  return [
    { text: '', type: 'system' },
    { text: 'Contact Info', type: 'header' },
    { text: '', type: 'system' },
    { text: '  Email:    shariarhasan872@gmail.com', type: 'output' },
    { text: '  Alt:      utchash2001@gmail.com', type: 'output' },
    { text: '  GitHub:   github.com/Utchash007', type: 'output' },
    { text: '  LinkedIn: linkedin.com/in/shariarhasan', type: 'output' },
    { text: '  Location: Dhaka, Bangladesh', type: 'output' },
    { text: '', type: 'system' },
    { text: "  Feel free to reach out — I'd love to connect!", type: 'instruction' },
    { text: '', type: 'system' },
  ];
}

// ──────────── Terminal Component ────────────

const Terminal: React.FC<TerminalProps> = ({ isOpen, onClose }) => {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (contentRef.current) {
        contentRef.current.scrollTop = contentRef.current.scrollHeight;
      }
    });
  }, []);

  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = dialog.current;
    if (!isOpen || !modal) return;
    setLines(BOOT_LINES);
    setInputValue('');
    setCommandHistory([]);
    setHistoryIndex(-1);
    modal.showModal();
    inputRef.current?.focus();
    return () => modal.close();
  }, [isOpen]);

  // Scroll on new lines
  useEffect(() => {
    scrollToBottom();
  }, [lines, scrollToBottom]);

  useEffect(() => {
    if (isOpen && !isLoading) inputRef.current?.focus();
  }, [isLoading, isOpen]);

  // Process commands
  const processCommand = useCallback((cmd: string) => {
    const raw = cmd.trim().toLowerCase();
    // Strip leading '/' if present
    const trimmed = raw.startsWith('/') ? raw.slice(1) : raw;

    const commandLine: TerminalLine = { text: `$ ${cmd}`, type: 'command' };

    if (trimmed === 'clear') {
      setLines([]);
      return;
    }

    // Handle /ask command (async)
    if (trimmed.startsWith('ask')) {
      const question = cmd.trim().replace(/^\/?ask\s*/i, '');

      if (!question) {
        setLines(prev => [...prev, commandLine,
          { text: '', type: 'system' },
          { text: '  Usage: /ask <your question>', type: 'error' },
          { text: "  Example: /ask What is Shariar's Python experience?", type: 'instruction' },
          { text: '', type: 'system' },
        ]);
        return;
      }

      // Show command + loading
      const loadingLine: TerminalLine = { text: '  Thinking...', type: 'instruction' };
      setLines(prev => [...prev, commandLine,
        { text: '', type: 'system' },
        loadingLine,
      ]);
      setIsLoading(true);

      const apiUrl = import.meta.env.VITE_RAG_API_URL;

      fetch(`${apiUrl}/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      })
        .then(res => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then(data => {
          setLines(prev => {
            const updated = prev.filter(l => l !== loadingLine);
            return [...updated,
              { text: `  /answer ${data.answer}`, type: 'output' },
              { text: '', type: 'system' },
            ];
          });
        })
        .catch(err => {
          setLines(prev => {
            const updated = prev.filter(l => l !== loadingLine);
            return [...updated,
              { text: `  Error: ${err.message}`, type: 'error' },
              { text: '  The AI service may be warming up. Try again in a moment.', type: 'instruction' },
              { text: '', type: 'system' },
            ];
          });
        })
        .finally(() => setIsLoading(false));

      return;
    }

    let output: TerminalLine[];

    switch (trimmed) {
      case 'help':
        output = getHelpOutput();
        break;
      case 'about':
        output = getAboutOutput();
        break;
      case 'skills':
        output = getSkillsOutput();
        break;
      case 'projects':
        output = getProjectsOutput();
        break;
      case 'experience':
        output = getExperienceOutput();
        break;
      case 'education':
        output = getEducationOutput();
        break;
      case 'contact':
        output = getContactOutput();
        break;
      default:
        output = [
          { text: '', type: 'system' },
          { text: `  Command not found: ${raw}`, type: 'error' },
          { text: "  Type '/help' to see available commands.", type: 'instruction' },
          { text: '', type: 'system' },
        ];
    }

    setLines(prev => [...prev, commandLine, ...output]);
  }, []);

  const handleSubmit = useCallback(() => {
    if (inputValue.trim()) {
      const cmd = inputValue;
      processCommand(cmd);
      setCommandHistory(prev => [cmd, ...prev]);
      setHistoryIndex(-1);
      setInputValue('');
    }
  }, [inputValue, processCommand]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = Math.min(historyIndex + 1, commandHistory.length - 1);
        setHistoryIndex(newIndex);
        setInputValue(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInputValue(commandHistory[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInputValue('');
      }
    }
  }, [handleSubmit, commandHistory, historyIndex]);

  // Render a single terminal line
  const renderLine = useCallback((line: TerminalLine, index: number) => {
    if (line.type === 'divider') {
      return <div key={index} className="terminal-divider" />;
    }

    const classMap: Record<string, string> = {
      system: 'terminal-line-system',
      command: 'terminal-line-command',
      output: 'terminal-line-output',
      error: 'terminal-line-error',
      header: 'terminal-line-header',
      instruction: 'terminal-line-instruction',
    };

    return (
      <div key={index} className={`terminal-line ${classMap[line.type] || ''}`}>
        {line.text || '\u00A0'}
      </div>
    );
  }, []);

  return (
    <dialog ref={dialog} className="terminal-window" aria-label="Portfolio terminal"
      onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="terminal-shell">
        <div className="terminal-controls">
          <span>shariar@portfolio</span>
          <button aria-label="Close terminal" type="button" onClick={onClose}>
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <div className="terminal-content" ref={contentRef} role="log" aria-label="Command output" tabIndex={0}>
          {lines.map(renderLine)}
        </div>
        <label className="terminal-input-line">
          <span aria-hidden="true">$</span>
          <input ref={inputRef} type="text" className="terminal-input" aria-label="Terminal command"
            value={inputValue} onChange={event => setInputValue(event.target.value)}
            onKeyDown={handleKeyDown} placeholder="/help, /about, /ask …"
            disabled={isLoading} autoComplete="off" spellCheck={false} />
        </label>
      </div>
    </dialog>
  );
};

export default Terminal;
