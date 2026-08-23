import { StatCard } from "@/components/StatCard";
import { Users, DollarSign, ShoppingCart, Activity } from "lucide-react";

export default function StatCardPage() {
  return (
    <div className="max-w-4xl space-y-12 py-3 sm:py-6">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-[var(--text)]">Stat Card</h1>
        <p className="text-[var(--text-secondary)]">A card for displaying key metrics with trend indicators.</p>
      </div>
      <div className="space-y-12">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Installation</h2>
          <div className="rounded-lg bg-[var(--code-background)] p-4 font-mono text-sm text-[var(--code-foreground)]">
            <pre>{`import { StatCard } from "@easeui/components";`}</pre>
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Usage</h2>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Total Users" value="2,350" change={12} changeLabel="from last month" icon={<Users className="h-5 w-5" />} />
              <StatCard title="Revenue" value="$45,231" change={8.2} changeLabel="from last month" icon={<DollarSign className="h-5 w-5" />} />
              <StatCard title="Orders" value="1,200" change={-3.1} changeLabel="from last month" icon={<ShoppingCart className="h-5 w-5" />} />
              <StatCard title="Active Now" value="573" icon={<Activity className="h-5 w-5" />} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
