interface Prop {
  name?: string;
  prop?: string;
  type: string;
  default?: string;
  description?: string;
}

interface PropsTableProps {
  props: Prop[];
}

const PropsTable = ({ props }: PropsTableProps) => (
  <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
    <table className="min-w-[42rem] w-full text-sm">
      <thead>
        <tr className="bg-[var(--bg-secondary)] border-b border-[var(--border)]">
          <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Prop</th>
          <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Type</th>
          <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Default</th>
          <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Description</th>
        </tr>
      </thead>
      <tbody>
        {props.map((prop, i) => (
          <tr key={i} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-secondary)] transition-colors">
            <td className="py-3 px-4 font-mono text-xs text-[var(--primary)]">{prop.name || prop.prop}</td>
            <td className="py-3 px-4"><code className="rounded bg-[var(--muted)] px-1.5 py-1 font-mono text-xs text-[var(--text-secondary)]">{prop.type}</code></td>
            <td className="py-3 px-4 font-mono text-xs text-[var(--text-muted)]">{prop.default || "—"}</td>
            <td className="py-3 px-4 text-[var(--text-secondary)]">{prop.description || "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default PropsTable;
