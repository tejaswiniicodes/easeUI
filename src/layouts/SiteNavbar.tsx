import { useState, useEffect } from "react";
import { toggleTheme } from "@/features/ThemeSlice";
import { Moon, Sun, Search, Github, Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router";
import SearchModal from "@/components/SearchModal";

const navLinks = [
  { label: "Docs", path: "/docs" },
  { label: "Components", path: "/components" },
  { label: "Forms", path: "/forms" },
  { label: "Motion", path: "/animations" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { mode } = useSelector(
    (state: { theme: { mode: string } }) => state.theme
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <>
      <nav className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-[var(--border)] bg-[var(--navbar-background)] px-4 backdrop-blur-xl sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4 lg:gap-8">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex shrink-0 items-center gap-2 rounded-lg font-bold text-lg text-[var(--text)] sm:text-xl"
            aria-label="EaseUI home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-sm font-bold text-[var(--primary-foreground)] shadow-sm">
              E
            </span>
            EaseUI
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.path}>
                <button
                  type="button"
                  onClick={() => navigate(link.path)}
                  aria-current={isActive(link.path) ? "page" : undefined}
                  className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                    isActive(link.path)
                      ? "bg-[var(--primary-light)] font-medium text-[var(--primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)] sm:flex"
            aria-label="Search documentation"
          >
            <Search size={16} aria-hidden="true" />
            <span>Search</span>
            <kbd className="ml-1 rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>
          <div className="hidden items-center gap-1 border-l border-[var(--border)] pl-2 md:flex">
            <a
              href="https://github.com/tejaswiniicodes/EaseUI"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--text)]"
              aria-label="Open EaseUI on GitHub"
            >
              <Github size={19} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => dispatch(toggleTheme())}
              className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--text)]"
              aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
            >
              {mode === "dark" ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
            </button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--muted)] md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-30 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-xl md:hidden">
          <div className="p-4">
            <button
              type="button"
              onClick={() => { setSearchOpen(true); setMobileOpen(false); }}
              className="mb-4 flex w-full items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-2.5 text-sm text-[var(--text-secondary)]"
            >
              <Search size={16} aria-hidden="true" />
              Search...
            </button>
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.path}
                onClick={() => { navigate(link.path); setMobileOpen(false); }}
                aria-current={isActive(link.path) ? "page" : undefined}
                className={`block w-full rounded-lg px-4 py-3 text-left text-sm ${
                  isActive(link.path)
                    ? "text-[var(--primary)] bg-[var(--primary-light)] font-medium"
                    : "text-[var(--text-secondary)] hover:bg-[var(--muted)]"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="mt-4 flex items-center gap-3 border-t border-[var(--border)] pt-4">
              <button
                type="button"
                onClick={() => dispatch(toggleTheme())}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--muted)]"
              >
                {mode === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                {mode === "dark" ? "Light mode" : "Dark mode"}
              </button>
            </div>
          </div>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Navbar;
