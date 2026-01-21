import { useState } from 'react';
import { 
  LayoutDashboard, Users, ShoppingCart, BarChart3, 
  Settings, Menu, X, ArrowUpRight, DollarSign 
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';

// Mock Data for the Chart
const data = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
];

const Dashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} hidden md:flex flex-col border-r border-slate-800 transition-all duration-300 p-4`}>
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard size={20} />
          </div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight">Nexus</span>}
        </div>
        
        <nav className="space-y-2">
          <NavItem icon={<LayoutDashboard size={20}/>} label="Overview" active={true} open={isSidebarOpen} />
          <NavItem icon={<Users size={20}/>} label="Customers" open={isSidebarOpen} />
          <NavItem icon={<ShoppingCart size={20}/>} label="Orders" open={isSidebarOpen} />
          <NavItem icon={<BarChart3 size={20}/>} label="Analytics" open={isSidebarOpen} />
          <NavItem icon={<Settings size={20}/>} label="Settings" open={isSidebarOpen} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-slate-400 text-sm">Welcome back, check your latest stats.</p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-sm transition">
            Export Report
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard title="Total Revenue" value="$45,231.89" trend="+20.1%" />
          <StatCard title="Subscriptions" value="+2,350" trend="+180.1%" />
          <StatCard title="Sales" value="+12,234" trend="+19%" />
          <StatCard title="Active Now" value="+573" trend="+201" />
        </div>

        {/* Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="font-semibold mb-4 text-slate-300">Revenue Forecast</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#6366f1" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Activity/Recent Sales */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="font-semibold mb-4 text-slate-300">Recent Sales</h3>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((_, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-800" />
                    <div>
                      <p className="text-sm font-medium">User {i + 1}</p>
                      <p className="text-xs text-slate-500">user{i}@example.com</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold">+$1,999.00</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Sub-components for cleaner code
const NavItem = ({ icon, label, active = false, open }: any) => (
  <div className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${active ? 'bg-indigo-600/10 text-indigo-400' : 'hover:bg-slate-900 text-slate-400'}`}>
    {icon}
    {open && <span className="font-medium text-sm">{label}</span>}
  </div>
);

const StatCard = ({ title, value, trend }: any) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition">
    <div className="flex justify-between items-start mb-4">
      <p className="text-sm text-slate-400 uppercase tracking-wider">{title}</p>
      <DollarSign size={16} className="text-slate-500" />
    </div>
    <div className="flex items-baseline gap-2">
      <h2 className="text-2xl font-bold">{value}</h2>
      <span className="text-xs text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">{trend}</span>
    </div>
  </div>
);

export default Dashboard;