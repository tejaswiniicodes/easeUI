import { ArrowLeft, SearchX } from "lucide-react";
import { useNavigate } from "react-router";

const ComponentNotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-80 max-w-xl flex-col items-start justify-center">
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-light)] text-[var(--primary)]"><SearchX size={23} aria-hidden="true" /></span>
      <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Component not found</h1>
      <p className="mt-3 text-[var(--muted-foreground)]">This component does not have a documentation page yet. Browse the component index to find an available primitive.</p>
      <button type="button" onClick={() => navigate("/components")} className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--muted)]"><ArrowLeft size={16} aria-hidden="true" /> Back to Components</button>
    </div>
  );
};

export default ComponentNotFoundPage;
