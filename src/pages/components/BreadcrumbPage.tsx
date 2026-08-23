import { Breadcrumb, BreadcrumbItem, BreadcrumbSeparator } from "@/components/Breadcrumb";

export default function BreadcrumbPage() {
  return (
    <div className="max-w-4xl space-y-12 py-3 sm:py-6">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-[var(--text)]">Breadcrumb</h1>
        <p className="text-[var(--text-secondary)]">A breadcrumb navigation component.</p>
      </div>
      <div className="space-y-12">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Installation</h2>
          <div className="rounded-lg bg-[var(--code-background)] p-4 font-mono text-sm text-[var(--code-foreground)]">
            <pre>{`import { Breadcrumb, BreadcrumbItem, BreadcrumbSeparator } from "@easeui/components";`}</pre>
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Usage</h2>
          <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--muted)] p-5 sm:p-6">
            <Breadcrumb>
              <BreadcrumbItem href="#">Home</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem href="#">Components</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem isCurrent>Breadcrumb</BreadcrumbItem>
            </Breadcrumb>
            <Breadcrumb>
              <BreadcrumbItem href="#">Dashboard</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem href="#">Settings</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem href="#">Profile</BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem isCurrent>Edit</BreadcrumbItem>
            </Breadcrumb>
          </div>
        </section>
      </div>
    </div>
  );
}
