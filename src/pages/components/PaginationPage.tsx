import { useState } from "react";
import { Pagination } from "@/components/Pagination";

export default function PaginationPage() {
  const [page, setPage] = useState(1);
  return (
    <div className="max-w-4xl space-y-12 py-3 sm:py-6">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-[var(--text)]">Pagination</h1>
        <p className="text-[var(--text-secondary)]">A pagination component with smart page number display.</p>
      </div>
      <div className="space-y-12">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Installation</h2>
          <div className="rounded-lg bg-[var(--code-background)] p-4 font-mono text-sm text-[var(--code-foreground)]">
            <pre>{`import { Pagination } from "@easeui/components";`}</pre>
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Usage</h2>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-5 sm:p-6">
            <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />
            <p className="mt-3 text-sm text-[var(--text-muted)]">Page {page} of 10</p>
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">API</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b"><th className="text-left py-2">Prop</th><th className="text-left py-2">Type</th><th className="text-left py-2">Description</th></tr></thead>
              <tbody>
                <tr className="border-b"><td className="py-2 font-mono">currentPage</td><td className="py-2">number</td><td className="py-2">Currently active page</td></tr>
                <tr className="border-b"><td className="py-2 font-mono">totalPages</td><td className="py-2">number</td><td className="py-2">Total number of pages</td></tr>
                <tr className="border-b"><td className="py-2 font-mono">onPageChange</td><td className="py-2">(page: number) =&gt; void</td><td className="py-2">Callback when page changes</td></tr>
                <tr className="border-b"><td className="py-2 font-mono">siblingCount</td><td className="py-2">number</td><td className="py-2">Number of pages shown on each side</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
