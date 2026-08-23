import { useState } from "react";
import { Code } from "lucide-react";
import CodeBlock from "@/components/docs/CodeBlock";

interface ComponentDemoProps {
  children?: React.ReactNode;
  code: string;
  showCode?: boolean;
}

const ComponentDemo = ({ children, code }: ComponentDemoProps) => {
  const [isCodeVisible, setIsCodeVisible] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--muted)] px-4 py-2.5">
        <span className="text-sm font-medium text-[var(--text)]">Preview</span>
        <button
          type="button"
          onClick={() => setIsCodeVisible(!isCodeVisible)}
          className="flex items-center gap-1 rounded-md px-3 py-1 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
        >
          <Code size={14} />
          {isCodeVisible ? "Hide Code" : "View Code"}
        </button>
      </div>

      <div className="flex min-h-56 items-center justify-center overflow-x-auto bg-[var(--muted)]/60 px-4 py-12">{children}</div>

      {isCodeVisible && (
        <div className="border-t border-[var(--border)]">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  );
};

export default ComponentDemo;
