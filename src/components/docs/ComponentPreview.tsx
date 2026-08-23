import { useEffect, useRef, useState } from "react";
import { Code, Copy, Check } from "lucide-react";
import { Highlight, themes } from "prism-react-renderer";

interface ComponentPreviewProps {
  children: React.ReactNode;
  code: string;
  title?: string;
  description?: string;
  language?: string;
}

export const ComponentPreview = ({
  children,
  code,
  title,
  description,
  language = "tsx",
}: ComponentPreviewProps) => {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const copiedTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copiedTimeout.current) clearTimeout(copiedTimeout.current);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (copiedTimeout.current) clearTimeout(copiedTimeout.current);
      copiedTimeout.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      {/* Header */}
      {(title || description) && (
        <div className="px-5 py-4 border-b border-[var(--border)]">
          {title && <h3 className="text-sm font-semibold text-[var(--text)]">{title}</h3>}
          {description && <p className="text-xs text-[var(--text-muted)] mt-0.5">{description}</p>}
        </div>
      )}

      {/* Preview */}
      <div className="min-h-32 overflow-x-auto bg-[var(--bg-secondary)] p-5 sm:p-6">
        {children}
      </div>

      {/* Toggle Code Button */}
      <div className="border-t border-[var(--border)]">
        <button
          type="button"
          onClick={() => setShowCode(!showCode)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--bg-secondary)] transition-colors"
        >
          <Code size={16} />
          {showCode ? "Hide Code" : "Show Code"}
        </button>
      </div>

      {/* Syntax-highlighted Code Block */}
      {showCode && (
        <div className="border-t border-[var(--border)] animate-fadeIn">
          <div className="flex items-center justify-between px-4 py-2 bg-[var(--bg-tertiary)]">
            <span className="text-xs font-mono text-[var(--text-muted)]">{language}</span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy code"
              className="flex items-center gap-1.5 px-2 py-1 text-xs text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-secondary)] rounded-md transition-colors"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
            {({ style, tokens, getLineProps, getTokenProps }) => (
              <pre
                className="overflow-x-auto p-4 text-sm font-mono leading-relaxed"
                style={{ ...style, background: "transparent", margin: 0 }}
              >
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })}>
                    <span className="inline-block w-8 select-none text-right pr-4 text-[var(--text-muted)]/40 text-xs">
                      {i + 1}
                    </span>
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </div>
      )}
    </div>
  );
};

export default ComponentPreview;
