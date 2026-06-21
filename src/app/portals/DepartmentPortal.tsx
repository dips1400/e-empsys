import { useState } from "react";
import {
  LayoutDashboard, Users, CheckSquare, Calendar, BarChart3,
  LogOut, Bell, Search, ChevronRight, Plus, Check, X, Eye,
  Edit2, Menu, Briefcase, TrendingUp, Clock, AlertCircle,
  Download, Filter, Star, Send, FileText, UserCheck
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area
} from "recharts";

// ─── Data ─────────────────────────────────────────────────────────────
const teamMembers = [
  { id: "EMP-001", name: "Rajesh Kumar", designation: "Deputy Director", attendance: 96, status: "Present", tasks: 8, perf: 88 },
  { id: "EMP-002", name: "Priya Sharma", designation: "Accounts Officer", attendance: 94, status: "Present", tasks: 6, perf: 84 },
  { id: "EMP-003", name: "Mohammed Iqbal", designation: "System Analyst", attendance: 91, status: "Present", tasks: 11, perf: 91 },
  { id: "EMP-004", name: "Sunita Patel", designation: "Junior Engineer", attendance: 88, status: "On Leave", tasks: 4, perf: 79 },
  { id: "EMP-005", name: "Deepak Singh", designation: "Section Officer", attendance: 97, status: "Present", tasks: 7, perf: 86 },
  { id: "EMP-006", name: "Anita Gupta", designation: "Budget Analyst", attendance: 93, status: "Remote", tasks: 5, perf: 82 },
  { id: "EMP-007", name: "Suresh Reddy", designation: "Executive Engineer", attendance: 99, status: "Present", tasks: 9, perf: 93 },
];

const leaveRequests = [
  { id: "LV-003", name: "Sunita Patel", type: "Earned Leave", from: "Jun 20", to: "Jun 25", days: 6, reason: "Annual family vacation", status: "Pending" },
  { id: "LV-008", name: "Deepak Singh", type: "Casual Leave", from: "Jun 18", to: "Jun 18", days: 1, reason: "Personal work", status: "Pending" },
  { id: "LV-009", name: "Anita Gupta", type: "Sick Leave", from: "Jun 15", to: "Jun 16", days: 2, reason: "Medical treatment", status: "Pending" },
  { id: "LV-010", name: "Mohammed Iqbal", type: "Compensatory", from: "Jun 22", to: "Jun 22", days: 1, reason: "OT compensation", status: "Approved" },
  { id: "LV-011", name: "Priya Sharma", type: "Casual Leave", from: "Jun 28", to: "Jun 28", days: 1, reason: "Personal", status: "Rejected" },
];

const productivityTrend = [
  { week: "W1 May", score: 78 }, { week: "W2 May", score: 82 }, { week: "W3 May", score: 79 },
  { week: "W4 May", score: 85 }, { week: "W1 Jun", score: 88 }, { week: "W2 Jun", score: 86 },
];

const attendanceTrend = [
  { day: "Mon", present: 6, absent: 1 }, { day: "Tue", present: 7, absent: 0 },
  { day: "Wed", present: 5, absent: 2 }, { day: "Thu", present: 7, absent: 0 }, { day: "Fri", present: 6, absent: 1 },
];

const tasksByStatus = [
  { name: "Completed", value: 34, color: "#2E7D32" },
  { name: "In Progress", value: 18, color: "#1976D2" },
  { name: "Pending", value: 11, color: "#ED6C02" },
  { name: "Blocked", value: 4, color: "#D32F2F" },
];

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={17} /> },
  { id: "team", label: "Team Members", icon: <Users size={17} /> },
  { id: "tasks", label: "Task Management", icon: <CheckSquare size={17} /> },
  { id: "leave-approval", label: "Leave Approvals", icon: <Calendar size={17} /> },
  { id: "performance", label: "Team Performance", icon: <TrendingUp size={17} /> },
  { id: "reports", label: "Reports", icon: <BarChart3 size={17} /> },
];

const statusColor: Record<string, string> = {
  Present: "text-emerald-700 bg-emerald-100",
  "On Leave": "text-amber-700 bg-amber-100",
  Remote: "text-purple-700 bg-purple-100",
  Absent: "text-red-700 bg-red-100",
  Pending: "text-amber-700 bg-amber-100",
  Approved: "text-emerald-700 bg-emerald-100",
  Rejected: "text-red-700 bg-red-100",
};

// ─── Sidebar ──────────────────────────────────────────────────────────
function DeptSidebar({ active, onNav, onLogout, userName }: any) {
  const [open, setOpen] = useState(false);
  const initials = userName.split(" ").map((n: string) => n[0]).join("").slice(0, 2);
  const content = (
    <div className="flex flex-col h-full bg-[#0d1b2e]">
      <div className="px-5 py-5 border-b border-white/10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#2E7D32] flex items-center justify-center"><Briefcase size={15} className="text-white" /></div>
        <div><div className="text-white font-semibold text-sm">Gov. EMS</div><div className="text-[11px] text-emerald-400">Department Portal</div></div>
      </div>
      <div className="px-4 py-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-white text-xs font-bold">{initials}</div>
        <div><div className="text-white text-sm font-medium">{userName}</div><div className="text-emerald-400 text-[11px]">Department Head · Administration</div></div>
      </div>
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(item => (
          <button key={item.id} onClick={() => { onNav(item.id); setOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active === item.id ? "bg-[#2E7D32] text-white" : "text-emerald-300 hover:bg-white/8 hover:text-white"}`}>
            {item.icon}<span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 text-emerald-400 hover:text-red-400 text-sm rounded-lg hover:bg-white/5 transition-all"><LogOut size={16} /><span>Sign Out</span></button>
      </div>
    </div>
  );
  return (
    <>
      <button onClick={() => setOpen(!open)} className="lg:hidden fixed top-4 left-4 z-50 w-9 h-9 bg-[#0d1b2e] text-white rounded-lg flex items-center justify-center">{open ? <X size={17} /> : <Menu size={17} />}</button>
      {open && <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setOpen(false)} />}
      <aside className={`fixed top-0 left-0 h-full w-60 z-40 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>{content}</aside>
    </>
  );
}

function DeptTopBar({ section }: { section: string }) {
  const crumb = navItems.find(n => n.id === section)?.label || "Dashboard";
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#e8ecf0] px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm text-[#6b7a8d] pl-8 lg:pl-0">
        <span>Department Portal</span><ChevronRight size={12} /><span className="text-[#1a2332] font-medium">{crumb}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-[#F5F7FA] border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] w-48"><Search size={13} /><span>Search team...</span></div>
        <button className="relative w-9 h-9 rounded-lg border border-[#e8ecf0] flex items-center justify-center text-[#6b7a8d] hover:bg-[#F5F7FA]"><Bell size={16} /><span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D32F2F] text-white text-[10px] rounded-full flex items-center justify-center">3</span></button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2E7D32] to-emerald-800 text-white text-sm font-bold flex items-center justify-center">SM</div>
      </div>
    </header>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────
function DeptDashboard({ onNav }: { onNav: (s: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] rounded-2xl p-6 text-white flex items-center justify-between">
        <div>
          <div className="text-emerald-200 text-sm">Monday, 15 June 2026 · Dept. of Administration</div>
          <h2 className="text-2xl font-bold mt-1">Good Morning, S.K. Mehta</h2>
          <p className="text-emerald-200 text-sm mt-1">Director · 7 team members · 3 pending approvals</p>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          {[{ v: "7", l: "Team Size" }, { v: "3", l: "Approvals" }, { v: "92%", l: "Dept. Perf." }].map((x, i) => (
            <div key={i} className="text-center"><div className="text-3xl font-bold">{x.v}</div><div className="text-emerald-200 text-xs">{x.l}</div></div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Employees", value: "7", icon: <Users size={18} />, color: "text-[#2E7D32]", bg: "bg-emerald-50", sub: "Active team" },
          { label: "Active Today", value: "5", icon: <UserCheck size={18} />, color: "text-[#1976D2]", bg: "bg-blue-50", sub: "2 on leave/remote" },
          { label: "Open Tasks", value: "29", icon: <CheckSquare size={18} />, color: "text-[#ED6C02]", bg: "bg-orange-50", sub: "18 in progress" },
          { label: "Dept. Performance", value: "92%", icon: <TrendingUp size={18} />, color: "text-purple-600", bg: "bg-purple-50", sub: "+3% vs last month" },
        ].map((k, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-4">
            <div className={`w-9 h-9 rounded-lg ${k.bg} ${k.color} flex items-center justify-center mb-3`}>{k.icon}</div>
            <div className="text-2xl font-bold text-[#1a2332]">{k.value}</div>
            <div className="text-xs font-medium text-[#1a2332]">{k.label}</div>
            <div className="text-[10px] text-[#6b7a8d]">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4 flex items-center gap-2"><TrendingUp size={15} className="text-[#2E7D32]" />Team Productivity Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={productivityTrend}>
              <defs><linearGradient id="gProd" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2E7D32" stopOpacity={0.3} /><stop offset="95%" stopColor="#2E7D32" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" />
              <XAxis dataKey="week" tick={{ fontSize: 10 }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10 }} />
              <Tooltip formatter={(v: number) => [`${v}%`, "Score"]} />
              <Area type="monotone" dataKey="score" stroke="#2E7D32" fill="url(#gProd)" strokeWidth={2.5} dot={{ r: 4, fill: "#2E7D32" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4 flex items-center gap-2"><BarChart3 size={15} className="text-[#1976D2]" />Task Distribution</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={180}>
              <PieChart>
                <Pie data={tasksByStatus} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value">
                  {tasksByStatus.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 flex-1">
              {tasksByStatus.map((d, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-xs mb-1"><span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: d.color }} />{d.name}</span><span className="font-medium text-[#1a2332]">{d.value}</span></div>
                  <div className="h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${(d.value / 67) * 100}%`, background: d.color }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-[#1a2332] text-sm flex items-center gap-2"><Users size={15} className="text-[#2E7D32]" />Team Overview</h3>
          <button onClick={() => onNav("team")} className="text-xs text-[#2E7D32] hover:underline">View all</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-[#e8ecf0]">{["Name", "Designation", "Attendance", "Tasks", "Performance", "Status"].map(h => <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
            <tbody>{teamMembers.slice(0, 5).map((m, i) => (
              <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-white text-xs font-bold">{m.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</div><span className="text-sm font-medium text-[#1a2332]">{m.name}</span></div>
                </td>
                <td className="px-3 py-3 text-sm text-[#6b7a8d]">{m.designation}</td>
                <td className="px-3 py-3"><span className={`text-xs font-medium ${m.attendance >= 95 ? "text-[#2E7D32]" : m.attendance >= 90 ? "text-[#ED6C02]" : "text-[#D32F2F]"}`}>{m.attendance}%</span></td>
                <td className="px-3 py-3 text-sm text-[#1a2332]">{m.tasks}</td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2"><div className="w-16 h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full bg-[#2E7D32] rounded-full" style={{ width: `${m.perf}%` }} /></div><span className="text-xs text-[#1a2332]">{m.perf}</span></div>
                </td>
                <td className="px-3 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[m.status]}`}>{m.status}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Team Members ─────────────────────────────────────────────────────
function DeptTeam({ onAssignTask }: { onAssignTask: (name: string) => void }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const filtered = teamMembers.filter(m => {
    const matchS = m.name.toLowerCase().includes(search.toLowerCase()) || m.designation.toLowerCase().includes(search.toLowerCase());
    const matchF = filter === "All" || m.status === filter;
    return matchS && matchF;
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Team Members</h2><p className="text-xs text-[#6b7a8d]">{filtered.length} employees in your department</p></div>
        <button onClick={() => onAssignTask("")} className="flex items-center gap-2 px-4 py-2 bg-[#2E7D32] text-white rounded-lg text-sm hover:bg-green-800 transition-colors"><Plus size={14} />Assign Task</button>
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] p-4 flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7a8d]" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or designation..." className="w-full pl-9 pr-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20" /></div>
        {["All", "Present", "On Leave", "Remote", "Absent"].map(f => <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 rounded-lg text-xs transition-all ${filter === f ? "bg-[#2E7D32] text-white" : "border border-[#e8ecf0] text-[#6b7a8d] hover:text-[#2E7D32]"}`}>{f}</button>)}
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
        <table className="w-full">
          <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">{["Employee", "Designation", "Attendance %", "Tasks", "Performance", "Status", "Actions"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
          <tbody>{filtered.map((m, i) => (
            <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-white text-xs font-bold">{m.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</div><div><div className="text-sm font-medium text-[#1a2332]">{m.name}</div><div className="text-xs text-[#6b7a8d]">{m.id}</div></div></div>
              </td>
              <td className="px-4 py-3 text-sm text-[#6b7a8d]">{m.designation}</td>
              <td className="px-4 py-3"><span className={`text-sm font-semibold ${m.attendance >= 95 ? "text-[#2E7D32]" : m.attendance >= 90 ? "text-[#ED6C02]" : "text-[#D32F2F]"}`}>{m.attendance}%</span></td>
              <td className="px-4 py-3 text-sm text-[#1a2332]">{m.tasks} tasks</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2"><div className="w-20 h-2 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full bg-[#2E7D32] rounded-full" style={{ width: `${m.perf}%` }} /></div><span className="text-xs font-medium text-[#1a2332]">{m.perf}/100</span></div>
              </td>
              <td className="px-4 py-3"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[m.status]}`}>{m.status}</span></td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1">
                  <button className="p-1.5 text-[#6b7a8d] hover:text-[#1976D2] hover:bg-blue-50 rounded-lg transition-colors" title="View"><Eye size={14} /></button>
                  <button className="p-1.5 text-[#6b7a8d] hover:text-[#2E7D32] hover:bg-emerald-50 rounded-lg transition-colors" title="Edit"><Edit2 size={14} /></button>
                  <button onClick={() => onAssignTask(m.name)} className="p-1.5 text-[#6b7a8d] hover:text-[#ED6C02] hover:bg-orange-50 rounded-lg transition-colors" title="Assign Task"><CheckSquare size={14} /></button>
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Task Assignment ───────────────────────────────────────────────────
function DeptTasks({ prefillEmployee }: { prefillEmployee?: string }) {
  const [showForm, setShowForm] = useState(!!prefillEmployee);
  const [form, setForm] = useState({ employee: prefillEmployee || "", title: "", desc: "", priority: "Medium", deadline: "", category: "Administrative" });
  const [tasks, setTasks] = useState([
    { id: 1, employee: "Rajesh Kumar", title: "Review Policy Amendments", priority: "High", deadline: "Jun 18", status: "In Progress", progress: 65 },
    { id: 2, employee: "Priya Sharma", title: "Prepare Q2 Budget Report", priority: "High", deadline: "Jun 20", status: "In Progress", progress: 40 },
    { id: 3, employee: "Mohammed Iqbal", title: "System Upgrade Documentation", priority: "Medium", deadline: "Jun 25", status: "To Do", progress: 0 },
    { id: 4, employee: "Deepak Singh", title: "Citizen Grievance Processing", priority: "High", deadline: "Jun 16", status: "Done", progress: 100 },
    { id: 5, employee: "Anita Gupta", title: "Monthly Expense Reconciliation", priority: "Medium", deadline: "Jun 30", status: "In Progress", progress: 30 },
    { id: 6, employee: "Suresh Reddy", title: "Infrastructure Inspection Report", priority: "Low", deadline: "Jul 05", status: "To Do", progress: 0 },
  ]);

  const submit = () => {
    if (!form.employee || !form.title || !form.deadline) return;
    setTasks(prev => [...prev, { id: Date.now(), employee: form.employee, title: form.title, priority: form.priority, deadline: form.deadline, status: "To Do", progress: 0 }]);
    setForm({ employee: "", title: "", desc: "", priority: "Medium", deadline: "", category: "Administrative" });
    setShowForm(false);
  };

  const prioColor: Record<string, string> = { High: "text-red-600 bg-red-50", Medium: "text-amber-600 bg-amber-50", Low: "text-gray-500 bg-gray-100" };
  const stColor: Record<string, string> = { "To Do": "text-gray-600 bg-gray-100", "In Progress": "text-blue-700 bg-blue-100", Done: "text-emerald-700 bg-emerald-100" };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Task Management</h2><p className="text-xs text-[#6b7a8d]">{tasks.length} total tasks assigned</p></div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-[#2E7D32] text-white rounded-lg text-sm hover:bg-green-800 transition-colors"><Plus size={14} />Assign New Task</button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border-2 border-[#2E7D32]/30 shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">Assign Task</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Assign To *</label>
              <select value={form.employee} onChange={e => setForm(p => ({ ...p, employee: e.target.value }))} className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20">
                <option value="">Select employee</option>{teamMembers.map(m => <option key={m.id}>{m.name}</option>)}
              </select></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Task Title *</label><input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="e.g. Prepare Monthly Report" className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20" /></div>
            <div className="lg:col-span-2"><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Description</label><textarea rows={2} value={form.desc} onChange={e => setForm(p => ({ ...p, desc: e.target.value }))} placeholder="Task details..." className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20 resize-none" /></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Priority</label>
              <select value={form.priority} onChange={e => setForm(p => ({ ...p, priority: e.target.value }))} className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20">
                {["High", "Medium", "Low"].map(p => <option key={p}>{p}</option>)}
              </select></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Deadline *</label><input type="date" value={form.deadline} onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))} className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20" /></div>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm hover:bg-[#F5F7FA] transition-colors">Cancel</button>
            <button onClick={submit} className="px-4 py-2 bg-[#2E7D32] text-white rounded-lg text-sm hover:bg-green-800 transition-colors flex items-center gap-1.5"><Send size={13} />Assign Task</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
        <table className="w-full">
          <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">{["Employee", "Task", "Priority", "Deadline", "Progress", "Status"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
          <tbody>{tasks.map((t, i) => (
            <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
              <td className="px-4 py-3 text-sm font-medium text-[#1a2332]">{t.employee}</td>
              <td className="px-4 py-3 text-sm text-[#1a2332]">{t.title}</td>
              <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded font-medium ${prioColor[t.priority]}`}>{t.priority}</span></td>
              <td className="px-4 py-3 text-sm text-[#6b7a8d]">{t.deadline}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2"><div className="w-16 h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden"><div className={`h-full rounded-full ${t.progress === 100 ? "bg-[#2E7D32]" : "bg-[#1976D2]"}`} style={{ width: `${t.progress}%` }} /></div><span className="text-xs text-[#6b7a8d]">{t.progress}%</span></div>
              </td>
              <td className="px-4 py-3"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${stColor[t.status]}`}>{t.status}</span></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Leave Approvals ──────────────────────────────────────────────────
function DeptLeaveApproval() {
  const [items, setItems] = useState(leaveRequests);
  const [comment, setComment] = useState<Record<string, string>>({});

  const act = (id: string, action: "Approved" | "Rejected") => {
    setItems(prev => prev.map(r => r.id === id ? { ...r, status: action } : r));
  };

  return (
    <div className="space-y-5">
      <div><h2 className="font-semibold text-[#1a2332]">Leave Approval Queue</h2><p className="text-xs text-[#6b7a8d]">{items.filter(i => i.status === "Pending").length} requests pending your approval</p></div>
      <div className="grid grid-cols-3 gap-4">
        {[{ l: "Pending", v: items.filter(r => r.status === "Pending").length, c: "text-[#ED6C02]", bg: "bg-orange-50" }, { l: "Approved", v: items.filter(r => r.status === "Approved").length, c: "text-[#2E7D32]", bg: "bg-emerald-50" }, { l: "Rejected", v: items.filter(r => r.status === "Rejected").length, c: "text-[#D32F2F]", bg: "bg-red-50" }].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-xl p-4 text-center`}><div className={`text-2xl font-bold ${s.c}`}>{s.v}</div><div className="text-xs text-[#6b7a8d]">{s.l}</div></div>
        ))}
      </div>

      <div className="space-y-3">
        {items.map(req => (
          <div key={req.id} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-white text-xs font-bold">{req.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</div>
                <div>
                  <div className="font-medium text-[#1a2332]">{req.name}</div>
                  <div className="text-xs text-[#6b7a8d]">{req.type} · {req.days} day{req.days > 1 ? "s" : ""} · {req.from} to {req.to}</div>
                  <div className="text-xs text-[#6b7a8d] mt-0.5 italic">"{req.reason}"</div>
                </div>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[req.status]}`}>{req.status}</span>
            </div>
            {req.status === "Pending" && (
              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-[#EEF2F7]">
                <input value={comment[req.id] || ""} onChange={e => setComment(p => ({ ...p, [req.id]: e.target.value }))} placeholder="Add comment (optional)..." className="flex-1 px-3 py-2 border border-[#e8ecf0] rounded-lg text-xs bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20" />
                <button onClick={() => act(req.id, "Approved")} className="flex items-center gap-1.5 px-4 py-2 bg-[#2E7D32] text-white text-xs rounded-lg hover:bg-green-800 transition-colors"><Check size={13} />Approve</button>
                <button onClick={() => act(req.id, "Rejected")} className="flex items-center gap-1.5 px-4 py-2 bg-[#D32F2F] text-white text-xs rounded-lg hover:bg-red-800 transition-colors"><X size={13} />Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Performance ──────────────────────────────────────────────────────
function DeptPerformance() {
  const perfData = teamMembers.map(m => ({ name: m.name.split(" ")[0], score: m.perf, attendance: m.attendance }));
  const [selected, setSelected] = useState<null | typeof teamMembers[0]>(null);

  return (
    <div className="space-y-5">
      <div><h2 className="font-semibold text-[#1a2332]">Team Performance</h2><p className="text-xs text-[#6b7a8d]">June 2026 · Department of Administration</p></div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
        <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Performance vs Attendance</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={perfData} barSize={18}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis domain={[70, 100]} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend iconSize={10} />
            <Bar dataKey="score" name="Performance Score" fill="#2E7D32" radius={[3, 3, 0, 0]} />
            <Bar dataKey="attendance" name="Attendance %" fill="#1976D2" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Individual Ratings</h3>
          <div className="space-y-3">
            {[...teamMembers].sort((a, b) => b.perf - a.perf).map((m, i) => (
              <button key={i} onClick={() => setSelected(m === selected ? null : m)} className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#F5F7FA] transition-colors text-left">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-yellow-100 text-yellow-700" : i === 1 ? "bg-gray-200 text-gray-700" : i === 2 ? "bg-orange-100 text-orange-700" : "bg-[#F5F7FA] text-[#6b7a8d]"}`}>{i + 1}</div>
                <div className="flex-1"><div className="text-sm font-medium text-[#1a2332]">{m.name}</div><div className="text-xs text-[#6b7a8d]">{m.designation}</div></div>
                <div className="text-right"><div className="text-sm font-bold text-[#2E7D32]">{m.perf}/100</div>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={10} className={s <= Math.round(m.perf / 20) ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"} />)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Write Performance Review</h3>
          <div className="space-y-3">
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Employee</label>
              <select className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20">
                {teamMembers.map(m => <option key={m.id}>{m.name}</option>)}
              </select></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Review Period</label>
              <select className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20">
                <option>Q2 2026 (Apr–Jun)</option><option>Q1 2026 (Jan–Mar)</option><option>Annual 2025–26</option>
              </select></div>
            {[["Work Quality", 4], ["Punctuality", 5], ["Initiative", 3], ["Team Collaboration", 4]].map(([label, def], i) => (
              <div key={i}><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">{label}</label>
                <div className="flex gap-1">{[1, 2, 3, 4, 5].map(r => <button key={r} className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${r <= (def as number) ? "bg-[#2E7D32] text-white" : "bg-[#EEF2F7] text-[#6b7a8d] hover:bg-emerald-50"}`}>{r}</button>)}</div>
              </div>
            ))}
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Comments</label>
              <textarea rows={3} placeholder="Provide detailed feedback..." className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20 resize-none" /></div>
            <button className="w-full py-2.5 bg-[#2E7D32] text-white rounded-lg text-sm hover:bg-green-800 transition-colors">Submit Review</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Reports ──────────────────────────────────────────────────────────
function DeptReports() {
  const [reportType, setReportType] = useState("attendance");

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Department Reports</h2><p className="text-xs text-[#6b7a8d]">Generate and download official reports</p></div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] hover:text-[#2E7D32] hover:border-[#2E7D32] transition-colors"><Download size={14} />Export PDF</button>
      </div>

      <div className="flex gap-1 bg-white border border-[#e8ecf0] rounded-xl p-1 w-fit">
        {[["attendance", "Attendance"], ["performance", "Performance"], ["tasks", "Task Completion"]].map(([v, l]) => (
          <button key={v} onClick={() => setReportType(v)} className={`px-4 py-2 rounded-lg text-sm transition-all ${reportType === v ? "bg-[#2E7D32] text-white" : "text-[#6b7a8d] hover:text-[#1a2332]"}`}>{l}</button>
        ))}
      </div>

      {reportType === "attendance" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
            <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Weekly Attendance</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={attendanceTrend} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} />
                <Tooltip /><Legend iconSize={10} />
                <Bar dataKey="present" name="Present" fill="#2E7D32" radius={[3, 3, 0, 0]} />
                <Bar dataKey="absent" name="Absent" fill="#D32F2F" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
            <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Employee Attendance Summary</h3>
            <div className="space-y-3">
              {teamMembers.map((m, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-sm text-[#1a2332] w-32 truncate">{m.name.split(" ")[0]}</span>
                  <div className="flex-1 h-2 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full bg-[#2E7D32] rounded-full" style={{ width: `${m.attendance}%` }} /></div>
                  <span className={`text-xs font-medium w-10 text-right ${m.attendance >= 95 ? "text-[#2E7D32]" : "text-[#ED6C02]"}`}>{m.attendance}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {reportType === "performance" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Performance Score Report</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={teamMembers.map(m => ({ name: m.name.split(" ")[0], score: m.perf }))} layout="vertical" barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} /><YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={70} />
              <Tooltip /><Bar dataKey="score" name="Score" fill="#2E7D32" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {reportType === "tasks" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Task Completion by Employee</h3>
          <div className="space-y-4">
            {teamMembers.map((m, i) => {
              const comp = Math.floor(Math.random() * m.tasks);
              return (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1.5"><span className="text-[#1a2332] font-medium">{m.name}</span><span className="text-[#6b7a8d]">{comp}/{m.tasks} tasks</span></div>
                  <div className="h-2 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full bg-[#2E7D32] rounded-full" style={{ width: `${m.tasks ? (comp / m.tasks) * 100 : 0}%` }} /></div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────
export function DepartmentPortal({ userName, onLogout }: { userName: string; onLogout: () => void }) {
  const [section, setSection] = useState("dashboard");
  const [assignTo, setAssignTo] = useState("");

  const handleAssignTask = (name: string) => { setAssignTo(name); setSection("tasks"); };

  const renderSection = () => {
    switch (section) {
      case "dashboard": return <DeptDashboard onNav={setSection} />;
      case "team": return <DeptTeam onAssignTask={handleAssignTask} />;
      case "tasks": return <DeptTasks prefillEmployee={assignTo} />;
      case "leave-approval": return <DeptLeaveApproval />;
      case "performance": return <DeptPerformance />;
      case "reports": return <DeptReports />;
      default: return <DeptDashboard onNav={setSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      <DeptSidebar active={section} onNav={setSection} onLogout={onLogout} userName={userName} />
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        <DeptTopBar section={section} />
        <main className="flex-1 p-6">{renderSection()}</main>
      </div>
    </div>
  );
}
