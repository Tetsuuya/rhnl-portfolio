import { useState, useRef, useEffect, type ReactNode } from 'react';
import portrait from '../assets/bars/portrait.svg';
import { chatbotService } from '../services/chatbotService';
import { SITE } from '../config/site';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

const SUGGESTIONS = [
  'What are Rhenel’s strongest projects?',
  'What’s the tech stack?',
  'Tell me about the work experience',
  'Is Rhenel open to work?',
];

// Inline Markdown: **bold**, URLs and emails become links
const renderInline = (text: string): ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    }
    if (/^https?:\/\//.test(part)) {
      const href = part.replace(/[.,]$/, '');
      return (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-bar-4 underline underline-offset-4 break-all">
          {href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
        </a>
      );
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className="text-bar-4 underline underline-offset-4 wrap-anywhere">
          {part}
        </a>
      );
    }
    return part;
  });

// Block Markdown: paragraphs and "- " bullet lists
const renderMarkdown = (content: string): ReactNode[] => {
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];

  const flushBullets = () => {
    if (bullets.length === 0) return;
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="space-y-1.5 my-1">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2.5">
            <span aria-hidden className="mt-[9px] w-3.5 h-[5px] rounded-full bg-bar-3 shrink-0" />
            <span>{renderInline(b)}</span>
          </li>
        ))}
      </ul>
    );
    bullets = [];
  };

  content.split('\n').forEach((line) => {
    const trimmed = line.trim();
    const bullet = trimmed.match(/^[-*•]\s+(.*)/);
    if (bullet) {
      bullets.push(bullet[1]);
    } else {
      flushBullets();
      if (trimmed) blocks.push(<p key={`p-${blocks.length}`}>{renderInline(trimmed)}</p>);
    }
  });
  flushBullets();

  return blocks;
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Auto-grow the textarea up to a few lines
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [input]);

  const sendMessage = async (text: string) => {
    const userText = text.trim();
    if (!userText || isLoading) return;

    setMessages((prev) => [...prev, { role: 'user', content: userText }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatbotService.sendMessage(userText);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      // Keep technical details in the console; visitors get a helpful fallback
      console.error('Chatbot error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          isError: true,
          content:
            "Sorry, I can't answer right now. You can reach Rhenel directly at sajol.rhenel123@gmail.com or through the Contacts page.",
        },
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const canSend = input.trim().length > 0 && !isLoading;

  return (
    <>
      {/* Floating Trigger */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 px-4 py-3 sm:px-5 rounded-full bg-bar-2 hover:bg-bar-1 text-paper text-[15px] sm:text-base leading-tight font-semibold cursor-pointer"
          aria-label="Ask about me: open the chat assistant"
        >
          Ask about me
        </button>
      )}

      {/* Chat Window: full screen on mobile, floating panel on larger screens */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Chat assistant"
          className="fixed inset-0 sm:inset-auto sm:bottom-8 sm:right-8 sm:w-[420px] sm:h-[620px] sm:max-h-[calc(100vh-4rem)] z-[60] flex flex-col overflow-hidden bg-ground text-base leading-normal sm:border sm:border-field sm:rounded-2xl"
        >
          {/* Header */}
          <div className="pl-5 pr-3 py-3 border-b border-line flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold truncate">Ask about Rhenel</h2>
            <div className="flex items-center shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  disabled={isLoading}
                  className="nav-link px-3 py-2 font-medium cursor-pointer disabled:opacity-40"
                >
                  New chat
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="nav-link p-2 cursor-pointer"
                aria-label="Close chat"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 min-h-0 no-scrollbar">
            {messages.length === 0 ? (
              <div className="min-h-full flex flex-col justify-end">
                <img src={portrait} alt="" width={1400} height={1200} className="block w-[180px] h-auto" draggable={false} />
                <div className="border-t border-line pt-4 pb-3">
                  <p>I can answer questions about Rhenel’s projects, skills and experience. Try one of these:</p>
                </div>
                <div className="flex flex-col items-start">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => sendMessage(s)} className="link py-2 text-left">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, i) =>
                msg.role === 'user' ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[85%] px-4 py-2.5 rounded-[22px] bg-bar-2 whitespace-pre-wrap break-words">
                      {msg.content}
                    </div>
                  </div>
                ) : (
                  <div key={i} className={`space-y-2 break-words ${msg.isError ? 'text-amber-200' : ''}`}>
                    {renderMarkdown(msg.content)}
                  </div>
                )
              )
            )}

            {isLoading && (
              <p role="status" className="text-muted">
                Thinking…
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Composer */}
          <form onSubmit={handleSubmit} className="px-5 pt-4 pb-4 border-t border-line">
            <div className="flex items-end gap-2 rounded-[26px] border border-field focus-within:border-bar-4 pl-5 pr-1.5 py-1.5">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Your question"
                placeholder="Ask anything about Rhenel…"
                disabled={isLoading}
                className="flex-1 min-w-0 resize-none bg-transparent py-2 placeholder-muted/70 outline-none! disabled:opacity-50 no-scrollbar"
              />
              <button
                type="submit"
                disabled={!canSend}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  canSend ? 'bg-paper text-ground hover:bg-bar-4 cursor-pointer' : 'bg-line text-muted cursor-not-allowed'
                }`}
                aria-label="Send message"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-muted mt-2.5">
              Need something specific?{' '}
              <a href={`mailto:${SITE.email}`} className="text-paper underline underline-offset-4">
                Email Rhenel directly
              </a>
            </p>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
