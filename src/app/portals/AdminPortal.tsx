import { useState } from "react";
import {
  LayoutDashboard, Users, Building2, Shield, Clock, DollarSign,
  Bell, BarChart3, Settings, LogOut, Search, ChevronRight, Plus,
  Check, X, Edit2, Trash2, Menu, Download, Eye, AlertCircle,
  FileText, TrendingUp, UserCheck, Lock, Database, Mail, Globe,
  ToggleLeft, ToggleRight, Save, RefreshCw, Activity
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area
} from "recharts";

const navItems = [
  { id: "dashboard", label: "Admin Dashboard", icon: <LayoutDashboard size={17} /> },
  { id: "employees", label: "Employee Management", icon: <Users size={17} /> },
  { id: "departments", label: "Departments", icon: <Building2 size={17} /> },
  { id: "roles", label: "User Roles & Permissions", icon: <Shield size={17} /> },
  { id: "attendance", label: "Attendance Mgmt.", icon: <Clock size={17} /> },
  { id: "payroll", label: "Payroll Administration", icon: <DollarSign size={17} /> },
  { id: "announcements", label: "Announcements", icon: <Bell size={17} /> },
  { id: "audit", label: "Audit Logs", icon: <Activity size={17} /> },
  { id: "reports", label: "Analytics", icon: <BarChart3 size={17} /> },
  { id: "settings", label: "System Settings", icon: <Settings size={17} /> },
];

const departments = [
  { id: "D001", name: "Department of Administration", head: "S.K. Mehta", count: 320, budget: "₹45 Cr", status: "Active" },
  { id: "D002", name: "Department of Finance", head: "Kamla Rao", count: 248, budget: "₹82 Cr", status: "Active" },
  { id: "D003", name: "Dept. of Information Technology", head: "Vinod Gupta", count: 185, budget: "₹28 Cr", status: "Active" },
  { id: "D004", name: "Department of Public Health", head: "Dr. Sunita Agarwal", count: 412, budget: "₹124 Cr", status: "Active" },
  { id: "D005", name: "Department of Public Works", head: "Rajan Pillai", count: 290, budget: "₹95 Cr", status: "Active" },
  { id: "D006", name: "Department of Education", head: "Meena Joshi", count: 445, budget: "₹145 Cr", status: "Active" },
];

const roles = [
  { role: "Super Admin", users: 2, color: "text-red-600 bg-red-50" },
  { role: "HR Officer", users: 12, color: "text-purple-600 bg-purple-50" },
  { role: "Department Head", users: 28, color: "text-emerald-600 bg-emerald-50" },
  { role: "Manager", users: 156, color: "text-blue-600 bg-blue-50" },
  { role: "Employee", users: 12252, color: "text-gray-600 bg-gray-100" },
];

const permissions = ["View Employees", "Edit Employees", "Delete Employees", "Manage Leave", "Approve Leave", "Manage Payroll", "View Reports", "System Settings", "Audit Logs", "User Roles"];
const rolePerms: Record<string, boolean[]> = {
  "Super Admin": Array(10).fill(true),
  "HR Officer": [true, true, false, true, true, true, true, false, true, false],
  "Department Head": [true, false, false, true, true, false, true, false, false, false],
  "Manager": [true, false, false, true, false, false, false, false, false, false],
  "Employee": [false, false, false, false, false, false, false, false, false, false],
};

const auditLogs = [
  { ts: "2026-06-15 09:34:12", user: "Sarah Williams", role: "HR Officer", action: "Employee record updated", module: "Employee Mgmt.", ip: "10.1.2.45", severity: "Info" },
  { ts: "2026-06-15 09:12:02", user: "Rajesh Kumar", role: "Dept. Head", action: "Leave application approved", module: "Leave Mgmt.", ip: "10.1.2.12", severity: "Info" },
  { ts: "2026-06-15 08:55:30", user: "System", role: "System", action: "Attendance sync completed", module: "Attendance", ip: "10.1.5.1", severity: "Info" },
  { ts: "2026-06-14 17:45:10", user: "Priya Sharma", role: "HR Officer", action: "Payroll report downloaded", module: "Payroll", ip: "10.1.2.98", severity: "Warning" },
  { ts: "2026-06-14 16:22:00", user: "Admin", role: "Super Admin", action: "User role modified – EMP-010", module: "User Roles", ip: "10.1.1.1", severity: "Critical" },
  { ts: "2026-06-14 15:10:30", user: "Vinod Gupta", role: "Dept. Head", action: "New task assigned to team", module: "Task Mgmt.", ip: "10.1.3.22", severity: "Info" },
  { ts: "2026-06-14 14:05:55", user: "System", role: "System", action: "Automated payroll processing", module: "Payroll", ip: "10.1.5.1", severity: "Info" },
];

const announcements = [
  { id: 1, title: "Independence Day Holiday – Office Closed", target: "All Employees", date: "Aug 15, 2026", status: "Scheduled", priority: "High" },
  { id: 2, title: "Annual Performance Review Cycle Opens", target: "All Departments", date: "Jul 01, 2026", status: "Scheduled", priority: "High" },
  { id: 3, title: "New HRMS Portal Live – User Guide", target: "All Employees", date: "Jun 20, 2026", status: "Published", priority: "Medium" },
  { id: 4, title: "7th Pay Commission Revised Arrears – FAQ", target: "Finance Dept.", date: "Jun 15, 2026", status: "Published", priority: "Medium" },
];

const empGrowth = [{ m: "Jan", total: 12180 }, { m: "Feb", total: 12210 }, { m: "Mar", total: 12240 }, { m: "Apr", total: 12290 }, { m: "May", total: 12380 }, { m: "Jun", total: 12450 }];
const deptDist = [{ name: "Education", value: 445 }, { name: "Health", value: 412 }, { name: "Admin", value: 320 }, { name: "Public Works", value: 290 }, { name: "Finance", value: 248 }, { name: "IT", value: 185 }];
const COLORS = ["#1976D2", "#7B1FA2", "#2E7D32", "#ED6C02", "#D32F2F", "#0288D1"];
const attnTrend = [{ m: "Jan", r: 94.2 }, { m: "Feb", r: 95.8 }, { m: "Mar", r: 93.1 }, { m: "Apr", r: 96.4 }, { m: "May", r: 97.2 }, { m: "Jun", r: 95.1 }];

// ─── Sidebar ──────────────────────────────────────────────────────────
function AdminSidebar({ active, onNav, onLogout, userName }: any) {
  const [open, setOpen] = useState(false);
  const initials = userName.split(" ").map((n: string) => n[0]).join("").slice(0, 2).toUpperCase();
  const content = (
    <div className="flex flex-col h-full bg-[#0d1b2e]">
      <div className="px-5 py-5 border-b border-white/10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#D32F2F] flex items-center justify-center"><Shield size={15} className="text-white" /></div>
        <div><div className="text-white font-semibold text-sm">Gov. EMS</div><div className="text-[11px] text-red-400">Admin Portal</div></div>
      </div>
      <div className="px-4 py-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-400 to-red-700 flex items-center justify-center text-white text-xs font-bold">{initials}</div>
        <div><div className="text-white text-sm font-medium">{userName}</div><div className="text-red-400 text-[11px]">System Administrator</div></div>
      </div>
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(item => (
          <button key={item.id} onClick={() => { onNav(item.id); setOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active === item.id ? "bg-[#D32F2F] text-white" : "text-red-300 hover:bg-white/8 hover:text-white"}`}>
            {item.icon}<span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 text-red-400 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-all"><LogOut size={16} /><span>Sign Out</span></button>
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

function AdminTopBar({ section }: { section: string }) {
  const crumb = navItems.find(n => n.id === section)?.label || "Admin Dashboard";
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#e8ecf0] px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm text-[#6b7a8d] pl-8 lg:pl-0">
        <span>Admin Portal</span><ChevronRight size={12} /><span className="text-[#1a2332] font-medium">{crumb}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-[#F5F7FA] border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] w-48"><Search size={13} /><span>System search...</span></div>
        <button className="relative w-9 h-9 rounded-lg border border-[#e8ecf0] flex items-center justify-center text-[#6b7a8d] hover:bg-[#F5F7FA]"><Bell size={16} /><span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D32F2F] text-white text-[10px] rounded-full flex items-center justify-center">7</span></button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D32F2F] to-red-800 text-white text-sm font-bold flex items-center justify-center">AD</div>
      </div>
    </header>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────
function AdminDashboard({ onNav }: { onNav: (s: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#D32F2F] to-[#B71C1C] rounded-2xl p-6 text-white flex items-center justify-between">
        <div>
          <div className="text-red-200 text-sm">Monday, 15 June 2026 · System Administrator</div>
          <h2 className="text-2xl font-bold mt-1">System Overview</h2>
          <p className="text-red-200 text-sm mt-1">All systems operational · Last sync: 2 min ago</p>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          {[{ v: "12,450", l: "Total Employees" }, { v: "6", l: "Departments" }, { v: "99.8%", l: "System Uptime" }].map((x, i) => (
            <div key={i} className="text-center"><div className="text-3xl font-bold">{x.v}</div><div className="text-red-200 text-xs">{x.l}</div></div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { label: "Total Employees", value: "12,450", icon: <Users size={18} />, color: "text-[#1976D2]", bg: "bg-blue-50" },
          { label: "Departments", value: "6", icon: <Building2 size={18} />, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Active Users", value: "11,832", icon: <UserCheck size={18} />, color: "text-[#7B1FA2]", bg: "bg-purple-50" },
          { label: "Pending Approvals", value: "23", icon: <AlertCircle size={18} />, color: "text-[#ED6C02]", bg: "bg-orange-50" },
          { label: "Monthly Attendance", value: "95.3%", icon: <Clock size={18} />, color: "text-[#2E7D32]", bg: "bg-emerald-50" },
          { label: "Critical Alerts", value: "2", icon: <Shield size={18} />, color: "text-[#D32F2F]", bg: "bg-red-50" },
        ].map((k, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-4 cursor-pointer hover:shadow-md transition-shadow">
            <div className={`w-9 h-9 rounded-lg ${k.bg} ${k.color} flex items-center justify-center mb-3`}>{k.icon}</div>
            <div className="text-xl font-bold text-[#1a2332]">{k.value}</div>
            <div className="text-xs text-[#6b7a8d]">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Employee Headcount Trend (2026)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={empGrowth}>
              <defs><linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#D32F2F" stopOpacity={0.2} /><stop offset="95%" stopColor="#D32F2F" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" />
              <XAxis dataKey="m" tick={{ fontSize: 11 }} /><YAxis domain={[12000, 12600]} tick={{ fontSize: 11 }} />
              <Tooltip /><Area type="monotone" dataKey="total" name="Employees" stroke="#D32F2F" fill="url(#aGrad)" strokeWidth={2.5} dot={{ r: 4, fill: "#D32F2F" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Dept. Distribution</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={deptDist} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                {deptDist.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {deptDist.map((d, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: COLORS[i] }} />
                <span className="text-[#6b7a8d] flex-1 truncate">{d.name}</span>
                <span className="font-medium text-[#1a2332]">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Attendance Analytics (6M)</h3>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={attnTrend.map(d => ({ month: d.m, rate: d.r }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis domain={[90, 100]} tick={{ fontSize: 11 }} />
              <Tooltip /><Line type="monotone" dataKey="rate" stroke="#D32F2F" strokeWidth={2.5} dot={{ r: 4, fill: "#D32F2F" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Recent System Activity</h3>
          <div className="space-y-2.5">
            {auditLogs.slice(0, 5).map((log, i) => (
              <div key={i} className="flex items-start gap-3 text-xs">
                <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${log.severity === "Critical" ? "bg-[#D32F2F]" : log.severity === "Warning" ? "bg-[#ED6C02]" : "bg-[#2E7D32]"}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-[#1a2332] font-medium truncate">{log.action}</div>
                  <div className="text-[#6b7a8d]">{log.user} · {log.ts.split(" ")[1]}</div>
                </div>
                <button onClick={() => onNav("audit")} className="text-[#D32F2F] hover:underline shrink-0">View</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Employee Management (Admin) ──────────────────────────────────────
function AdminEmployees() {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const list = [
    { id: "EMP-001", name: "Rajesh Kumar", dept: "Administration", designation: "Deputy Director", email: "r.kumar@gov.in", status: "Active" },
    { id: "EMP-002", name: "Priya Sharma", dept: "Finance", designation: "Accounts Officer", email: "p.sharma@gov.in", status: "Active" },
    { id: "EMP-003", name: "Mohammed Iqbal", dept: "IT", designation: "System Analyst", email: "m.iqbal@gov.in", status: "Active" },
    { id: "EMP-004", name: "Sunita Patel", dept: "Public Works", designation: "Junior Engineer", email: "s.patel@gov.in", status: "On Leave" },
    { id: "EMP-005", name: "Deepak Singh", dept: "Administration", designation: "Section Officer", email: "d.singh@gov.in", status: "Active" },
    { id: "EMP-006", name: "Anita Gupta", dept: "Finance", designation: "Budget Analyst", email: "a.gupta@gov.in", status: "Active" },
  ];
  const filtered = list.filter(e => e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase()));
  const stC: Record<string, string> = { Active: "text-emerald-700 bg-emerald-100", "On Leave": "text-amber-700 bg-amber-100", Inactive: "text-red-700 bg-red-100" };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Employee Management</h2><p className="text-xs text-[#6b7a8d]">Full system-level access</p></div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] hover:text-[#D32F2F] hover:border-[#D32F2F] transition-colors"><Download size={13} />Export</button>
          <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm hover:bg-red-800 transition-colors"><Plus size={14} />Add Employee</button>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] p-4 flex gap-3">
        <div className="flex-1 relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7a8d]" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employees..." className="w-full pl-9 pr-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20" /></div>
      </div>
      {showAdd && (
        <div className="bg-white rounded-xl border-2 border-[#D32F2F]/30 p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">Add Employee</h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {[["Full Name", "text", "Name"], ["Employee ID", "text", "EMP-00X"], ["Email", "email", "name@gov.in"], ["Department", "text", "Dept."], ["Designation", "text", "Designation"], ["Joining Date", "date", ""]].map(([l, t, ph]) => (
              <div key={l}><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">{l}</label><input type={t} placeholder={ph} className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20" /></div>
            ))}
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm hover:bg-[#F5F7FA]">Cancel</button>
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm hover:bg-red-800">Save</button>
          </div>
        </div>
      )}
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
        <table className="w-full">
          <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">{["Employee", "Department", "Designation", "Email", "Status", "Actions"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
          <tbody>{filtered.map((e, i) => (
            <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
              <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-red-700 flex items-center justify-center text-white text-xs font-bold">{e.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</div><div><div className="text-sm font-medium text-[#1a2332]">{e.name}</div><div className="text-xs text-[#6b7a8d]">{e.id}</div></div></div></td>
              <td className="px-4 py-3 text-sm text-[#6b7a8d]">{e.dept}</td>
              <td className="px-4 py-3 text-sm text-[#1a2332]">{e.designation}</td>
              <td className="px-4 py-3 text-xs text-[#6b7a8d]">{e.email}</td>
              <td className="px-4 py-3"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${stC[e.status] || "bg-gray-100 text-gray-600"}`}>{e.status}</span></td>
              <td className="px-4 py-3">
                <div className="flex gap-1">
                  <button className="p-1.5 text-[#6b7a8d] hover:text-[#1976D2] hover:bg-blue-50 rounded-lg transition-colors"><Eye size={13} /></button>
                  <button className="p-1.5 text-[#6b7a8d] hover:text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"><Edit2 size={13} /></button>
                  <button className="p-1.5 text-[#6b7a8d] hover:text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={13} /></button>
                </div>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Departments ──────────────────────────────────────────────────────
function AdminDepartments() {
  const [list, setList] = useState(departments);
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Department Management</h2><p className="text-xs text-[#6b7a8d]">{list.length} departments configured</p></div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm hover:bg-red-800 transition-colors"><Plus size={14} />Add Department</button>
      </div>
      {showAdd && (
        <div className="bg-white rounded-xl border-2 border-[#D32F2F]/30 p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">New Department</h3>
          <div className="grid grid-cols-2 gap-3">
            {[["Department Name", "text", "Full official name"], ["Dept. Code", "text", "e.g. D007"], ["Head of Dept.", "text", "Name"], ["Annual Budget", "text", "e.g. ₹50 Cr"]].map(([l, t, ph]) => (
              <div key={l}><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">{l}</label><input type={t} placeholder={ph} className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none" /></div>
            ))}
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm hover:bg-[#F5F7FA]">Cancel</button>
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm hover:bg-red-800">Save</button>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {list.map((d, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center"><Building2 size={18} className="text-[#D32F2F]" /></div>
                <div><div className="font-semibold text-[#1a2332]">{d.name}</div><div className="text-xs text-[#6b7a8d]">{d.id} · Head: {d.head}</div></div>
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 text-[#6b7a8d] hover:text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"><Edit2 size={13} /></button>
                <button onClick={() => setList(p => p.filter(x => x.id !== d.id))} className="p-1.5 text-[#6b7a8d] hover:text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={13} /></button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#F5F7FA] rounded-lg p-2"><div className="text-lg font-bold text-[#1a2332]">{d.count}</div><div className="text-[10px] text-[#6b7a8d]">Employees</div></div>
              <div className="bg-[#F5F7FA] rounded-lg p-2"><div className="text-lg font-bold text-[#D32F2F]">{d.budget}</div><div className="text-[10px] text-[#6b7a8d]">Budget</div></div>
              <div className="bg-[#F5F7FA] rounded-lg p-2"><div className="text-sm font-bold text-[#2E7D32]">{d.status}</div><div className="text-[10px] text-[#6b7a8d]">Status</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── User Roles & Permissions ─────────────────────────────────────────
function AdminRoles() {
  const [selectedRole, setSelectedRole] = useState("HR Officer");
  const [perms, setPerms] = useState(() => {
    const p: Record<string, boolean[]> = {};
    Object.entries(rolePerms).forEach(([k, v]) => { p[k] = [...v]; });
    return p;
  });

  const toggle = (pIdx: number) => {
    if (selectedRole === "Super Admin") return;
    setPerms(prev => {
      const updated = { ...prev };
      updated[selectedRole] = prev[selectedRole].map((v, i) => i === pIdx ? !v : v);
      return updated;
    });
  };

  return (
    <div className="space-y-5">
      <div><h2 className="font-semibold text-[#1a2332]">User Roles & Permissions</h2><p className="text-xs text-[#6b7a8d]">Configure access control matrix</p></div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-4">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-3">Roles</h3>
          <div className="space-y-2">
            {roles.map((r, i) => (
              <button key={i} onClick={() => setSelectedRole(r.role)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${selectedRole === r.role ? "bg-[#D32F2F] text-white" : "hover:bg-[#F5F7FA]"}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${selectedRole === r.role ? "bg-white/20 text-white" : r.color}`}>{r.users}</div>
                <div><div className={`text-sm font-medium ${selectedRole === r.role ? "text-white" : "text-[#1a2332]"}`}>{r.role}</div><div className={`text-[10px] ${selectedRole === r.role ? "text-red-200" : "text-[#6b7a8d]"}`}>{r.users} users</div></div>
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-3 bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#1a2332]">Permissions – {selectedRole}</h3>
            {selectedRole !== "Super Admin" && <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D32F2F] text-white text-xs rounded-lg hover:bg-red-800 transition-colors"><Save size={12} />Save Changes</button>}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
            {permissions.map((perm, pi) => (
              <div key={pi} className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${perms[selectedRole]?.[pi] ? "border-[#2E7D32] bg-emerald-50" : "border-[#e8ecf0] bg-[#F5F7FA]"}`}>
                <span className="text-sm text-[#1a2332]">{perm}</span>
                <button onClick={() => toggle(pi)} className={`w-10 h-6 rounded-full transition-colors flex items-center ${perms[selectedRole]?.[pi] ? "bg-[#2E7D32]" : "bg-gray-300"} ${selectedRole === "Super Admin" ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}>
                  <span className={`w-4 h-4 rounded-full bg-white shadow transition-transform mx-0.5 ${perms[selectedRole]?.[pi] ? "translate-x-4" : "translate-x-0"}`} />
                </button>
              </div>
            ))}
          </div>
          {selectedRole === "Super Admin" && <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">Super Admin has all permissions and cannot be restricted.</div>}
        </div>
      </div>
    </div>
  );
}

// ─── Attendance Management (Admin) ────────────────────────────────────
function AdminAttendance() {
  return (
    <div className="space-y-5">
      <div><h2 className="font-semibold text-[#1a2332]">Attendance Management</h2><p className="text-xs text-[#6b7a8d]">System-wide attendance dashboard</p></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{ l: "Present Today", v: "11,832", c: "text-[#2E7D32]", bg: "bg-emerald-50" }, { l: "Absent", v: "186", c: "text-[#D32F2F]", bg: "bg-red-50" }, { l: "On Leave", v: "284", c: "text-[#ED6C02]", bg: "bg-orange-50" }, { l: "Late Arrivals", v: "148", c: "text-[#1976D2]", bg: "bg-blue-50" }].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-xl p-4 text-center`}><div className={`text-2xl font-bold ${s.c}`}>{s.v}</div><div className="text-xs text-[#6b7a8d]">{s.l}</div></div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Attendance Rate Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={attnTrend.map(d => ({ month: d.m, rate: d.r }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" /><XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis domain={[90, 100]} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v: number) => [`${v}%`, "Rate"]} />
              <Line type="monotone" dataKey="rate" stroke="#D32F2F" strokeWidth={2.5} dot={{ r: 4, fill: "#D32F2F" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Late Arrivals by Department</h3>
          <div className="space-y-3">
            {[{ d: "Administration", count: 12, total: 320 }, { d: "Finance", count: 8, total: 248 }, { d: "IT", count: 5, total: 185 }, { d: "Public Works", count: 18, total: 290 }, { d: "Health", count: 22, total: 412 }].map((r, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1"><span className="text-[#1a2332]">{r.d}</span><span className="text-[#6b7a8d]">{r.count} late</span></div>
                <div className="h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full bg-[#ED6C02] rounded-full" style={{ width: `${(r.count / r.total) * 100 * 20}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Announcements ────────────────────────────────────────────────────
function AdminAnnouncements() {
  const [list, setList] = useState(announcements);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", target: "All Employees", date: "", priority: "Medium", content: "" });

  const add = () => {
    if (!form.title || !form.date) return;
    setList(p => [...p, { id: Date.now(), title: form.title, target: form.target, date: form.date, status: "Scheduled", priority: form.priority }]);
    setForm({ title: "", target: "All Employees", date: "", priority: "Medium", content: "" });
    setShowForm(false);
  };

  const pC: Record<string, string> = { High: "text-red-600 bg-red-50", Medium: "text-amber-600 bg-amber-50", Low: "text-gray-500 bg-gray-100" };
  const sC: Record<string, string> = { Published: "text-emerald-700 bg-emerald-100", Scheduled: "text-blue-700 bg-blue-100", Draft: "text-gray-600 bg-gray-100" };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Announcement Management</h2><p className="text-xs text-[#6b7a8d]">Create, schedule and publish announcements</p></div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm hover:bg-red-800 transition-colors"><Plus size={14} />New Announcement</button>
      </div>
      {showForm && (
        <div className="bg-white rounded-xl border-2 border-[#D32F2F]/30 p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">Create Announcement</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="lg:col-span-2"><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Title *</label><input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Announcement headline" className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none" /></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Target Audience</label><select value={form.target} onChange={e => setForm(p => ({ ...p, target: e.target.value }))} className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none">{["All Employees", "Administration", "Finance", "IT", "Public Works", "Health"].map(t => <option key={t}>{t}</option>)}</select></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Publish Date *</label><input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none" /></div>
            <div className="lg:col-span-2"><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Priority</label><div className="flex gap-2">{["High", "Medium", "Low"].map(p => <button key={p} type="button" onClick={() => setForm(f => ({ ...f, priority: p }))} className={`px-4 py-2 rounded-lg text-sm transition-all ${form.priority === p ? "bg-[#D32F2F] text-white" : "border border-[#e8ecf0] text-[#6b7a8d] hover:border-[#D32F2F]"}`}>{p}</button>)}</div></div>
            <div className="lg:col-span-2"><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Content</label><textarea rows={3} value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} placeholder="Announcement details..." className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none resize-none" /></div>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm hover:bg-[#F5F7FA]">Cancel</button>
            <button onClick={add} className="px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm hover:bg-red-800">Publish / Schedule</button>
          </div>
        </div>
      )}
      <div className="space-y-3">
        {list.map(a => (
          <div key={a.id} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-4 flex items-center justify-between">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0"><Bell size={16} className="text-[#D32F2F]" /></div>
              <div>
                <div className="font-medium text-[#1a2332] text-sm">{a.title}</div>
                <div className="text-xs text-[#6b7a8d] mt-0.5">{a.target} · {a.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 ml-4">
              <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${pC[a.priority]}`}>{a.priority}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${sC[a.status]}`}>{a.status}</span>
              <button className="p-1.5 text-[#6b7a8d] hover:text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"><Edit2 size={13} /></button>
              <button onClick={() => setList(p => p.filter(x => x.id !== a.id))} className="p-1.5 text-[#6b7a8d] hover:text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Audit Logs ───────────────────────────────────────────────────────
function AdminAudit() {
  const svC: Record<string, string> = { Info: "text-blue-600 bg-blue-50", Warning: "text-amber-600 bg-amber-50", Critical: "text-red-600 bg-red-50" };
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Audit Logs</h2><p className="text-xs text-[#6b7a8d]">Full system activity trail – immutable records</p></div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] hover:text-[#D32F2F] hover:border-[#D32F2F] transition-colors"><Download size={14} />Export Logs</button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[{ l: "Info", c: "text-blue-600", bg: "bg-blue-50" }, { l: "Warning", c: "text-[#ED6C02]", bg: "bg-orange-50" }, { l: "Critical", c: "text-[#D32F2F]", bg: "bg-red-50" }].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-xl p-4 text-center`}><div className={`text-2xl font-bold ${s.c}`}>{auditLogs.filter(l => l.severity === s.l).length}</div><div className="text-xs text-[#6b7a8d]">{s.l} Events</div></div>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">{["Timestamp", "User", "Role", "Action", "Module", "IP Address", "Severity"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
            <tbody>{auditLogs.map((log, i) => (
              <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
                <td className="px-4 py-3 text-xs font-mono text-[#6b7a8d]">{log.ts}</td>
                <td className="px-4 py-3 text-sm text-[#1a2332] font-medium">{log.user}</td>
                <td className="px-4 py-3"><span className="text-xs bg-[#EEF2F7] text-[#6b7a8d] px-2 py-0.5 rounded">{log.role}</span></td>
                <td className="px-4 py-3 text-sm text-[#1a2332]">{log.action}</td>
                <td className="px-4 py-3 text-xs text-[#6b7a8d]">{log.module}</td>
                <td className="px-4 py-3 text-xs font-mono text-[#6b7a8d]">{log.ip}</td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded font-medium ${svC[log.severity]}`}>{log.severity}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── System Settings ──────────────────────────────────────────────────
function AdminSettings() {
  const [tab, setTab] = useState("company");
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const Toggle = ({ label, desc, def }: { label: string; desc: string; def: boolean }) => {
    const [on, setOn] = useState(def);
    return (
      <div className="flex items-center justify-between py-3 border-b border-[#EEF2F7] last:border-0">
        <div><div className="text-sm font-medium text-[#1a2332]">{label}</div><div className="text-xs text-[#6b7a8d]">{desc}</div></div>
        <button onClick={() => setOn(!on)} className={`w-11 h-6 rounded-full transition-colors flex items-center ${on ? "bg-[#D32F2F]" : "bg-gray-200"}`}>
          <span className={`w-4 h-4 rounded-full bg-white shadow transition-transform mx-1 ${on ? "translate-x-5" : "translate-x-0"}`} />
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">System Settings</h2><p className="text-xs text-[#6b7a8d]">Configure system-wide parameters</p></div>
        <button onClick={save} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${saved ? "bg-[#2E7D32] text-white" : "bg-[#D32F2F] text-white hover:bg-red-800"}`}>
          {saved ? <><Check size={14} />Saved!</> : <><Save size={14} />Save Changes</>}
        </button>
      </div>

      <div className="flex gap-1 bg-white border border-[#e8ecf0] rounded-xl p-1 w-fit flex-wrap">
        {[["company", "Company Profile"], ["security", "Security"], ["smtp", "Email (SMTP)"], ["backup", "Backup"]].map(([v, l]) => (
          <button key={v} onClick={() => setTab(v)} className={`px-3 py-2 rounded-lg text-sm transition-all ${tab === v ? "bg-[#D32F2F] text-white" : "text-[#6b7a8d] hover:text-[#1a2332]"}`}>{l}</button>
        ))}
      </div>

      {tab === "company" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5 max-w-2xl">
          <h3 className="font-semibold text-[#1a2332] mb-4">Company / Organisation Profile</h3>
          <div className="grid grid-cols-2 gap-4">
            {[["Organisation Name", "Government of India – EMS"], ["Ministry", "Ministry of Personnel, P.G. & Pensions"], ["Head Office", "Central Secretariat, New Delhi"], ["Telephone", "+91-11-23092989"], ["Official Email", "admin@ems.gov.in"], ["Website", "https://ems.gov.in"]].map(([l, v]) => (
              <div key={l}><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">{l}</label><input defaultValue={v} className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20" /></div>
            ))}
          </div>
        </div>
      )}

      {tab === "security" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5 max-w-2xl">
          <h3 className="font-semibold text-[#1a2332] mb-4">Security Configuration</h3>
          <Toggle label="Two-Factor Authentication (Mandatory)" desc="Require OTP for all users on every login" def={true} />
          <Toggle label="IP Whitelisting" desc="Restrict access to government network IPs only" def={false} />
          <Toggle label="Session Timeout (30 min)" desc="Auto logout after inactivity" def={true} />
          <Toggle label="Failed Login Lockout" desc="Lock account after 5 failed attempts" def={true} />
          <Toggle label="Audit All Logins" desc="Log every login/logout event with IP and device" def={true} />
          <div className="mt-4">
            <label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Password Policy</label>
            <select className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none"><option>Min. 10 chars, uppercase + lowercase + number + symbol</option><option>Min. 8 chars, uppercase + number</option></select>
          </div>
        </div>
      )}

      {tab === "smtp" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5 max-w-2xl">
          <h3 className="font-semibold text-[#1a2332] mb-4">Email (SMTP) Configuration</h3>
          <div className="grid grid-cols-2 gap-4">
            {[["SMTP Host", "smtp.gov.in"], ["Port", "587"], ["Username", "noreply@ems.gov.in"], ["Password", "••••••••••••"], ["From Name", "Gov. EMS System"], ["Reply-To", "support@ems.gov.in"]].map(([l, v]) => (
              <div key={l}><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">{l}</label><input defaultValue={v} type={l === "Password" ? "password" : "text"} className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none" /></div>
            ))}
          </div>
          <button className="mt-4 flex items-center gap-2 px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] hover:text-[#D32F2F] hover:border-[#D32F2F] transition-colors"><RefreshCw size={13} />Test Connection</button>
        </div>
      )}

      {tab === "backup" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5 max-w-2xl">
          <h3 className="font-semibold text-[#1a2332] mb-4">Backup & Recovery</h3>
          <Toggle label="Automated Daily Backup" desc="Backup all data at 2:00 AM every day" def={true} />
          <Toggle label="Weekly Full Backup" desc="Complete system backup every Sunday" def={true} />
          <Toggle label="Backup Encryption" desc="AES-256 encrypt all backup files" def={true} />
          <div className="mt-5 grid grid-cols-2 gap-3">
            {[{ l: "Last Backup", v: "Jun 15, 2026 02:00 AM", c: "text-[#2E7D32]" }, { l: "Backup Size", v: "4.2 GB", c: "text-[#1a2332]" }, { l: "Retention Period", v: "90 days", c: "text-[#1a2332]" }, { l: "Storage Location", v: "NIC Cloud, Delhi", c: "text-[#1a2332]" }].map((s, i) => (
              <div key={i} className="bg-[#F5F7FA] rounded-lg p-3"><div className="text-xs text-[#6b7a8d]">{s.l}</div><div className={`text-sm font-medium mt-0.5 ${s.c}`}>{s.v}</div></div>
            ))}
          </div>
          <button className="mt-4 flex items-center gap-2 px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm hover:bg-red-800 transition-colors"><Database size={13} />Trigger Manual Backup</button>
        </div>
      )}
    </div>
  );
}

// ─── Analytics (Admin) ────────────────────────────────────────────────
function AdminAnalytics() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">System Analytics</h2><p className="text-xs text-[#6b7a8d]">Executive-level insights across all departments</p></div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] hover:text-[#D32F2F] hover:border-[#D32F2F] transition-colors"><Download size={14} />Export Report</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Employee Headcount Growth</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={empGrowth}>
              <defs><linearGradient id="bGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#D32F2F" stopOpacity={0.2} /><stop offset="95%" stopColor="#D32F2F" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" /><XAxis dataKey="m" tick={{ fontSize: 11 }} /><YAxis domain={[12000, 12600]} tick={{ fontSize: 11 }} />
              <Tooltip /><Area type="monotone" dataKey="total" stroke="#D32F2F" fill="url(#bGrad)" strokeWidth={2.5} dot={{ r: 4, fill: "#D32F2F" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Dept. Strength</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={deptDist} layout="vertical" barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11 }} /><YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={90} />
              <Tooltip /><Bar dataKey="value" name="Employees" radius={[0, 3, 3, 0]}>
                {deptDist.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Attendance Rate (6M)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={attnTrend.map(d => ({ month: d.m, rate: d.r }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" /><XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis domain={[90, 100]} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v: number) => [`${v}%`, "Rate"]} />
              <Line type="monotone" dataKey="rate" stroke="#D32F2F" strokeWidth={2.5} dot={{ r: 4, fill: "#D32F2F" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Quick Reports</h3>
          <div className="grid grid-cols-2 gap-2">
            {["Organisation Report", "Headcount Summary", "Payroll Summary", "Leave Analytics", "Training Report", "Recruitment Report"].map(r => (
              <button key={r} className="p-3 rounded-xl border border-[#e8ecf0] hover:border-[#D32F2F] hover:bg-red-50 transition-all text-left group">
                <FileText size={14} className="text-[#6b7a8d] group-hover:text-[#D32F2F] mb-1.5" />
                <div className="text-xs font-medium text-[#1a2332]">{r}</div>
                <div className="text-[10px] text-[#D32F2F] mt-0.5 flex items-center gap-1"><Download size={9} />PDF</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────
export function AdminPortal({ userName, onLogout }: { userName: string; onLogout: () => void }) {
  const [section, setSection] = useState("dashboard");

  const renderSection = () => {
    switch (section) {
      case "dashboard": return <AdminDashboard onNav={setSection} />;
      case "employees": return <AdminEmployees />;
      case "departments": return <AdminDepartments />;
      case "roles": return <AdminRoles />;
      case "attendance": return <AdminAttendance />;
      case "payroll": return <AdminPayroll />;
      case "announcements": return <AdminAnnouncements />;
      case "audit": return <AdminAudit />;
      case "reports": return <AdminAnalytics />;
      case "settings": return <AdminSettings />;
      default: return <AdminDashboard onNav={setSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      <AdminSidebar active={section} onNav={setSection} onLogout={onLogout} userName={userName} />
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        <AdminTopBar section={section} />
        <main className="flex-1 p-6">{renderSection()}</main>
      </div>
    </div>
  );
}

function AdminPayroll() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Payroll Administration</h2><p className="text-xs text-[#6b7a8d]">System-wide salary & disbursement control</p></div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#D32F2F] text-white rounded-lg text-sm hover:bg-red-800 transition-colors"><DollarSign size={14} />Run Payroll</button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{ l: "Total Monthly Payroll", v: "₹58.4 Cr", c: "text-[#D32F2F]", bg: "bg-red-50" }, { l: "Employees Paid", v: "12,208", c: "text-[#2E7D32]", bg: "bg-emerald-50" }, { l: "Pending", v: "242", c: "text-[#ED6C02]", bg: "bg-orange-50" }, { l: "Average Salary", v: "₹47,200", c: "text-[#1976D2]", bg: "bg-blue-50" }].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-xl p-4 text-center`}><div className={`text-xl font-bold ${s.c}`}>{s.v}</div><div className="text-xs text-[#6b7a8d]">{s.l}</div></div>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
        <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Payroll by Department</h3>
        <div className="space-y-3">
          {[{ d: "Education", amount: "₹18.4 Cr", pct: 32 }, { d: "Health", amount: "₹14.2 Cr", pct: 24 }, { d: "Public Works", amount: "₹10.8 Cr", pct: 19 }, { d: "Administration", amount: "₹8.1 Cr", pct: 14 }, { d: "Finance", amount: "₹4.6 Cr", pct: 8 }, { d: "IT", amount: "₹2.3 Cr", pct: 4 }].map((r, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1.5"><span className="text-[#1a2332] font-medium">{r.d}</span><span className="text-[#6b7a8d]">{r.amount} ({r.pct}%)</span></div>
              <div className="h-2 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full bg-[#D32F2F] rounded-full" style={{ width: `${r.pct}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
