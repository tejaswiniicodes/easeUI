import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useNavigate } from "react-router";
import { Search, ArrowRight } from "lucide-react";
import { cn } from "@/libs/utils";

const allItems = [
  { name: "Introduction", path: "/docs", category: "Getting Started" },
  { name: "Installation", path: "/docs/installation", category: "Getting Started" },
  { name: "Button", path: "/components/button", category: "Core" },
  { name: "Card", path: "/components/card", category: "Core" },
  { name: "Input", path: "/components/input", category: "Core" },
  { name: "Modal", path: "/components/modal", category: "Core" },
  { name: "Navbar", path: "/components/navbar", category: "Core" },
  { name: "Badge", path: "/components/badge", category: "Feedback" },
  { name: "Alert", path: "/components/alert", category: "Feedback" },
  { name: "Toast", path: "/components/toast", category: "Feedback" },
  { name: "Progress", path: "/components/progress", category: "Feedback" },
  { name: "Skeleton", path: "/components/skeleton", category: "Feedback" },
  { name: "Tooltip", path: "/components/tooltip", category: "Feedback" },
  { name: "Avatar", path: "/components/avatar", category: "Application" },
  { name: "Drawer", path: "/components/drawer", category: "Application" },
  { name: "Table", path: "/components/table", category: "Application" },
  { name: "Empty State", path: "/components/empty-state", category: "Application" },
  { name: "Stat Card", path: "/components/stat-card", category: "Application" },
  { name: "Select", path: "/components/select", category: "Forms" },
  { name: "Checkbox", path: "/components/checkbox", category: "Forms" },
  { name: "Radio", path: "/components/radio", category: "Forms" },
  { name: "Switch", path: "/components/switch", category: "Forms" },
  { name: "Tabs", path: "/components/tabs", category: "Navigation" },
  { name: "Accordion", path: "/components/accordion", category: "Navigation" },
  { name: "Dropdown", path: "/components/dropdown", category: "Navigation" },
  { name: "Pagination", path: "/components/pagination", category: "Navigation" },
  { name: "Breadcrumb", path: "/components/breadcrumb", category: "Navigation" },
  { name: "Basic Form", path: "/forms/basic", category: "Forms" },
  { name: "Login Form", path: "/forms/login", category: "Forms" },
  { name: "Registration Form", path: "/forms/registration", category: "Forms" },
  { name: "Contact Form", path: "/forms/contact", category: "Forms" },
  { name: "Settings Form", path: "/forms/settings", category: "Forms" },
  { name: "Multi-Step Form", path: "/forms/multi-step", category: "Forms" },
  { name: "Animations", path: "/animations", category: "Motion" },
  { name: "Dashboard", path: "/showcase/dashboard", category: "Showcase" },
  { name: "Login", path: "/showcase/login", category: "Showcase" },
  { name: "Pricing", path: "/showcase/pricing", category: "Showcase" },
  { name: "Profile", path: "/showcase/profile", category: "Showcase" },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => allItems.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  ), [query]);

  const handleSelect = useCallback(
    (path: string) => {
      navigate(path);
      onClose();
      setQuery("");
    },
    [navigate, onClose]
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        handleSelect(filtered[selectedIndex].path);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, filtered, selectedIndex, handleSelect]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]" role="presentation">
      <button type="button" aria-label="Close search" className="fixed inset-0 cursor-default bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Search documentation" className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl animate-slideUp">
        <div className="flex items-center border-b border-[var(--border)] px-4">
          <Search size={20} className="text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search components, forms, animations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            ref={inputRef}
            className="flex-1 bg-transparent px-3 py-4 text-sm text-[var(--text)] outline-none placeholder-[var(--text-muted)]"
            aria-label="Search documentation"
            aria-activedescendant={filtered[selectedIndex] ? `search-result-${selectedIndex}` : undefined}
          />
          <kbd className="hidden sm:inline-block px-2 py-1 text-xs font-medium text-[var(--text-muted)] bg-[var(--bg-secondary)] border border-[var(--border)] rounded">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-[var(--text-muted)] text-sm">
              No results found for "{query}"
            </div>
          ) : (
            <ul>
              {filtered.map((item, i) => (
                <li key={item.path}>
                  <button
                    type="button"
                    id={`search-result-${i}`}
                    key={item.path}
                    onClick={() => handleSelect(item.path)}
                    className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                    i === selectedIndex
                      ? "bg-[var(--bg-secondary)] text-[var(--text)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                  )}
                  >
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs text-[var(--text-muted)] bg-[var(--bg-tertiary)] px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                  </div>
                  <ArrowRight size={14} className="text-[var(--text-muted)]" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
