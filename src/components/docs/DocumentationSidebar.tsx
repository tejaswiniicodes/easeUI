import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export type DocumentationNavSection = {
  title: string;
  items: Array<{ label: string; path: string }>;
};

interface DocumentationSidebarProps {
  sections: DocumentationNavSection[];
  activePath: string;
  onNavigate: (path: string) => void;
  mobileLabel: string;
}

const DocumentationSidebar = ({
  sections,
  activePath,
  onNavigate,
  mobileLabel,
}: DocumentationSidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const navigate = (path: string) => {
    onNavigate(path);
    setIsOpen(false);
  };

  const navigation = (
    <nav aria-label={mobileLabel} className="space-y-6">
      {sections.map((section) => (
        <div key={section.title}>
          <h2 className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {section.title}
          </h2>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const isActive = activePath === item.path;
              return (
                <li key={item.path}>
                  <button
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => navigate(item.path)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      isActive
                        ? "bg-[var(--primary-light)] font-medium text-[var(--primary)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-[var(--border)] bg-[var(--sidebar-background)] px-4 py-6 md:block">
        {navigation}
      </aside>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text)] shadow-sm md:hidden"
        aria-label={`Open ${mobileLabel.toLowerCase()}`}
        aria-expanded={isOpen}
      >
        <Menu size={18} aria-hidden="true" />
        {mobileLabel}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="presentation">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={mobileLabel}
            className="relative h-full w-[min(19rem,85vw)] overflow-y-auto border-r border-[var(--border)] bg-[var(--sidebar-background)] p-5 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm font-semibold text-[var(--text)]">{mobileLabel}</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--muted)] hover:text-[var(--text)]"
                aria-label="Close navigation"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            {navigation}
          </aside>
        </div>
      )}
    </>
  );
};

export default DocumentationSidebar;
