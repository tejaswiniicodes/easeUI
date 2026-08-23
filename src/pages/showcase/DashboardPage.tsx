import { Users, DollarSign, ShoppingCart, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";

const stats = [
  { label: "Total Revenue", value: "$45,231.89", change: "+20.1%", up: true, icon: <DollarSign size={20} /> },
  { label: "Subscriptions", value: "+2,350", change: "+180.1%", up: true, icon: <Users size={20} /> },
  { label: "Sales", value: "+12,234", change: "+19%", up: true, icon: <ShoppingCart size={20} /> },
  { label: "Active Users", value: "+573", change: "-2.5%", up: false, icon: <TrendingUp size={20} /> },
];

const recentOrders = [
  { id: "ORD-7892", customer: "Olivia Martin", email: "olivia@email.com", amount: "$1,999.00", status: "Completed" },
  { id: "ORD-7891", customer: "Jackson Lee", email: "jackson@email.com", amount: "$39.00", status: "Processing" },
  { id: "ORD-7890", customer: "Isabella Nguyen", email: "isabella@email.com", amount: "$299.00", status: "Completed" },
  { id: "ORD-7889", customer: "William Kim", email: "will@email.com", amount: "$99.00", status: "Pending" },
  { id: "ORD-7888", customer: "Sofia Davis", email: "sofia@email.com", amount: "$2,499.00", status: "Completed" },
];

const statusColors: Record<string, string> = {
  Completed: "bg-green-100 text-green-700",
  Processing: "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
};

const DashboardPage = () => {
  return (
    <div className="max-w-6xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-[var(--text-secondary)]">Welcome back. Here's an overview of your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[var(--text-secondary)] text-sm">{stat.label}</span>
              <span className="w-10 h-10 rounded-lg bg-[var(--primary-light)] text-[var(--primary)] flex items-center justify-center">
                {stat.icon}
              </span>
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className={`flex items-center gap-1 mt-1 text-sm ${stat.up ? "text-green-600" : "text-red-500"}`}>
              {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {stat.change} from last month
            </div>
          </div>
        ))}
      </div>

      {/* Chart Placeholder + Recent Sales */}
      <div className="grid lg:grid-cols-7 gap-6">
        <div className="lg:col-span-4 p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
          <h3 className="font-semibold mb-4">Overview</h3>
          <div className="h-64 flex items-end gap-2">
            {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-[var(--primary)] rounded-t-md transition-all hover:opacity-80"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-[var(--text-secondary)]">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
            <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
          </div>
        </div>

        <div className="lg:col-span-3 p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
          <h3 className="font-semibold mb-4">Recent Sales</h3>
          <p className="text-sm text-[var(--text-secondary)] mb-4">You made 265 sales this month.</p>
          <div className="space-y-4">
            {recentOrders.slice(0, 4).map((order) => (
              <div key={order.id} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center text-sm font-medium text-[var(--text-secondary)]">
                  {order.customer.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{order.customer}</p>
                  <p className="text-xs text-[var(--text-secondary)] truncate">{order.email}</p>
                </div>
                <span className="text-sm font-medium">{order.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
        <div className="p-5 border-b border-[var(--border)]">
          <h3 className="font-semibold">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-secondary)]">
                <th className="text-left py-3 px-5 font-medium text-[var(--text-secondary)]">Order</th>
                <th className="text-left py-3 px-5 font-medium text-[var(--text-secondary)]">Customer</th>
                <th className="text-left py-3 px-5 font-medium text-[var(--text-secondary)]">Amount</th>
                <th className="text-left py-3 px-5 font-medium text-[var(--text-secondary)]">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3 px-5 font-mono text-xs">{order.id}</td>
                  <td className="py-3 px-5">{order.customer}</td>
                  <td className="py-3 px-5 font-medium">{order.amount}</td>
                  <td className="py-3 px-5">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status] || ""}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
