import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from "@/components/Table";

const invoices = [
  { invoice: "INV001", status: "Paid", method: "Credit Card", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", method: "Bank Transfer", amount: "$350.00" },
  { invoice: "INV004", status: "Paid", method: "Credit Card", amount: "$450.00" },
  { invoice: "INV005", status: "Paid", method: "PayPal", amount: "$550.00" },
];

export default function TablePage() {
  return (
    <div className="max-w-4xl space-y-12 py-3 sm:py-6">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-[var(--text)]">Table</h1>
        <p className="text-[var(--text-secondary)]">A styled HTML table with hover effects.</p>
      </div>
      <div className="space-y-12">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Installation</h2>
          <div className="rounded-lg bg-[var(--code-background)] p-4 font-mono text-sm text-[var(--code-foreground)]">
            <pre>{`import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@easeui/components";`}</pre>
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-xl font-semibold text-[var(--text)]">Usage</h2>
          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--muted)] p-5 sm:p-6">
            <Table>
              <TableCaption>A list of your recent invoices.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((inv) => (
                  <TableRow key={inv.invoice}>
                    <TableCell className="font-medium">{inv.invoice}</TableCell>
                    <TableCell>{inv.status}</TableCell>
                    <TableCell>{inv.method}</TableCell>
                    <TableCell className="text-right">{inv.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      </div>
    </div>
  );
}
