import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/Button/Button";
import { Mail, FileX } from "lucide-react";

export default function EmptyStatePage() {
  return (
    <div className="max-w-4xl space-y-12 py-3 sm:py-6">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-[var(--text)]">Empty State</h1>
        <p className="text-[var(--text-secondary)]">A placeholder for when there is no data to display.</p>
      </div>
      <div className="space-y-12">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Installation</h2>
          <div className="rounded-lg bg-[var(--code-background)] p-4 font-mono text-sm text-[var(--code-foreground)]">
            <pre>{`import { EmptyState } from "@easeui/components";`}</pre>
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Usage</h2>
          <div className="space-y-6 rounded-xl border border-[var(--border)] bg-[var(--muted)] p-5 sm:p-6">
            <EmptyState
              title="No messages"
              description="You don't have any messages yet. Start a conversation!"
              action={<Button size="sm">Compose</Button>}
            />
            <EmptyState
              icon={<FileX className="h-12 w-12" />}
              title="No files found"
              description="Upload your first file to get started."
            />
            <EmptyState
              icon={<Mail className="h-12 w-12" />}
              title="Your inbox is empty"
              description="No new notifications at this time."
            />
          </div>
        </section>
      </div>
    </div>
  );
}
