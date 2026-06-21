import { useState } from "react";
import {
  LayoutDashboard, Users, Briefcase, GraduationCap, DollarSign,
  ArrowRightLeft, Calendar, FileText, BarChart3, LogOut, Bell,
  Search, ChevronRight, Plus, Check, X, Eye, Edit2, Trash2,
  Menu, UserCog, Download, TrendingUp, Clock, Award, Send,
  AlertCircle, UserCheck, BookOpen, Star
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area
} from "recharts";

const navItems = [
  { id: "dashboard", label: "HR Dashboard", icon: <LayoutDashboard size={17} /> },
  { id: "employees", label: "Employee Management", icon: <Users size={17} /> },
  { id: "recruitment", label: "Recruitment", icon: <Briefcase size={17} /> },
  { id: "leave-mgmt", label: "Leave Management", icon: <Calendar size={17} /> },
  { id: "training", label: "Training & Dev.", icon: <GraduationCap size={17} /> },
  { id: "payroll", label: "Payroll", icon: <DollarSign size={17} /> },
  { id: "transfers", label: "Transfers & Promotions", icon: <ArrowRightLeft size={17} /> },
  { id: "reports", label: "HR Reports", icon: <BarChart3 size={17} /> },
];

const employees = [
  { id: "EMP-001", name: "Rajesh Kumar", dept: "Administration", designation: "Deputy Director", email: "r.kumar@gov.in", joined: "01 Jun 2013", status: "Active", grade: "A" },
  { id: "EMP-002", name: "Priya Sharma", dept: "Finance", designation: "Accounts Officer", email: "p.sharma@gov.in", joined: "22 Jul 2018", status: "Active", grade: "B" },
  { id: "EMP-003", name: "Mohammed Iqbal", dept: "IT", designation: "System Analyst", email: "m.iqbal@gov.in", joined: "05 Nov 2019", status: "Active", grade: "B" },
  { id: "EMP-004", name: "Sunita Patel", dept: "Public Works", designation: "Junior Engineer", email: "s.patel@gov.in", joined: "15 Jan 2021", status: "On Leave", grade: "C" },
  { id: "EMP-005", name: "Deepak Singh", dept: "Administration", designation: "Section Officer", email: "d.singh@gov.in", joined: "20 Apr 2017", status: "Active", grade: "B" },
  { id: "EMP-006", name: "Anita Gupta", dept: "Finance", designation: "Budget Analyst", email: "a.gupta@gov.in", joined: "10 Aug 2020", status: "Active", grade: "C" },
  { id: "EMP-007", name: "Suresh Reddy", dept: "Public Works", designation: "Executive Engineer", email: "s.reddy@gov.in", joined: "28 Feb 2012", status: "Active", grade: "A" },
  { id: "EMP-008", name: "Meera Krishnan", dept: "IT", designation: "Database Admin", email: "m.krishnan@gov.in", joined: "01 Dec 2020", status: "Remote", grade: "B" },
];

const jobReqs = [
  { id: "JR-001", title: "Section Officer", dept: "Administration", positions: 3, applicants: 42, status: "Open", deadline: "Jul 15" },
  { id: "JR-002", title: "Junior Accounts Officer", dept: "Finance", positions: 2, applicants: 28, status: "Open", deadline: "Jul 20" },
  { id: "JR-003", title: "System Administrator", dept: "IT", positions: 1, applicants: 67, status: "Screening", deadline: "Jun 30" },
  { id: "JR-004", title: "Assistant Engineer", dept: "Public Works", positions: 4, applicants: 89, status: "Interview", deadline: "Jun 25" },
];

const candidates = [
  { id: "CND-001", name: "Arjun Mehta", role: "Section Officer", score: 87, stage: "Final Interview", date: "Jun 18" },
  { id: "CND-002", name: "Kavitha Nair", role: "Jr. Accounts Officer", score: 92, stage: "Document Verify", date: "Jun 20" },
  { id: "CND-003", name: "Rohit Desai", role: "System Administrator", score: 78, stage: "Technical Test", date: "Jun 16" },
  { id: "CND-004", name: "Pooja Verma", role: "Asst. Engineer", score: 83, stage: "HR Interview", date: "Jun 19" },
];

const trainingPrograms = [
  { id: "TP-001", name: "Advanced Public Administration", provider: "LBSNAA", enrolled: 24, completed: 18, mandatory: true, deadline: "Jul 30" },
  { id: "TP-002", name: "Digital Governance & e-Procurement", provider: "NIC India", enrolled: 32, completed: 32, mandatory: false, deadline: "Done" },
  { id: "TP-003", name: "RTI Act & Transparency Norms", provider: "DoPT", enrolled: 45, completed: 30, mandatory: true, deadline: "Sep 15" },
  { id: "TP-004", name: "Financial Management for Officers", provider: "NIPFP", enrolled: 18, completed: 8, mandatory: false, deadline: "Aug 10" },
];

const leaveAllRequests = [
  { id: "LV-003", name: "Sunita Patel", dept: "Public Works", type: "Earned Leave", days: 6, status: "Pending" },
  { id: "LV-008", name: "Deepak Singh", dept: "Administration", type: "Casual Leave", days: 1, status: "Pending" },
  { id: "LV-009", name: "Anita Gupta", dept: "Finance", type: "Sick Leave", days: 2, status: "Pending" },
  { id: "LV-010", name: "Mohammed Iqbal", dept: "IT", type: "Compensatory", days: 1, status: "Approved" },
  { id: "LV-011", name: "Priya Sharma", dept: "Finance", type: "Casual Leave", days: 1, status: "Approved" },
  { id: "LV-012", name: "Rajesh Kumar", dept: "Administration", type: "Earned Leave", days: 3, status: "Approved" },
];

const transfers = [
  { id: "TR-001", name: "Sunita Patel", from: "Public Works", to: "Administration", type: "Transfer", status: "HR Review", date: "Jun 01" },
  { id: "TR-002", name: "Deepak Singh", from: "Section Officer", to: "Dy. Section Officer", type: "Promotion", status: "Dept. Approval", date: "May 20" },
  { id: "TR-003", name: "Mohammed Iqbal", from: "IT", to: "NIC Headquarters", type: "Transfer", status: "Final Approval", date: "May 15" },
  { id: "TR-004", name: "Priya Sharma", from: "Asst. Accounts", to: "Accounts Officer", type: "Promotion", status: "Implemented", date: "Apr 01" },
];

const growthData = [
  { month: "Jan", joined: 4, left: 1 }, { month: "Feb", joined: 6, left: 2 }, { month: "Mar", joined: 3, left: 0 },
  { month: "Apr", joined: 8, left: 1 }, { month: "May", joined: 5, left: 3 }, { month: "Jun", joined: 7, left: 1 },
];

const stColor: Record<string, string> = {
  Active: "text-emerald-700 bg-emerald-100",
  "On Leave": "text-amber-700 bg-amber-100",
  Remote: "text-purple-700 bg-purple-100",
  Pending: "text-amber-700 bg-amber-100",
  Approved: "text-emerald-700 bg-emerald-100",
  Rejected: "text-red-700 bg-red-100",
  Open: "text-blue-700 bg-blue-100",
  Screening: "text-purple-700 bg-purple-100",
  Interview: "text-orange-700 bg-orange-100",
  Implemented: "text-emerald-700 bg-emerald-100",
  "HR Review": "text-blue-700 bg-blue-100",
  "Dept. Approval": "text-amber-700 bg-amber-100",
  "Final Approval": "text-purple-700 bg-purple-100",
};

// ─── Sidebar ──────────────────────────────────────────────────────────
function HRSidebar({ active, onNav, onLogout, userName }: any) {
  const [open, setOpen] = useState(false);
  const initials = userName.split(" ").map((n: string) => n[0]).join("").slice(0, 2);
  const content = (
    <div className="flex flex-col h-full bg-[#0d1b2e]">
      <div className="px-5 py-5 border-b border-white/10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#7B1FA2] flex items-center justify-center"><UserCog size={15} className="text-white" /></div>
        <div><div className="text-white font-semibold text-sm">Gov. EMS</div><div className="text-[11px] text-purple-400">HR Portal</div></div>
      </div>
      <div className="px-4 py-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-purple-700 flex items-center justify-center text-white text-xs font-bold">{initials}</div>
        <div><div className="text-white text-sm font-medium">{userName}</div><div className="text-purple-400 text-[11px]">Senior HR Officer</div></div>
      </div>
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(item => (
          <button key={item.id} onClick={() => { onNav(item.id); setOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active === item.id ? "bg-[#7B1FA2] text-white" : "text-purple-300 hover:bg-white/8 hover:text-white"}`}>
            {item.icon}<span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 text-purple-400 hover:text-red-400 text-sm rounded-lg hover:bg-white/5 transition-all"><LogOut size={16} /><span>Sign Out</span></button>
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

function HRTopBar({ section }: { section: string }) {
  const crumb = navItems.find(n => n.id === section)?.label || "HR Dashboard";
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#e8ecf0] px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm text-[#6b7a8d] pl-8 lg:pl-0">
        <span>HR Portal</span><ChevronRight size={12} /><span className="text-[#1a2332] font-medium">{crumb}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-[#F5F7FA] border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] w-48"><Search size={13} /><span>Search...</span></div>
        <button className="relative w-9 h-9 rounded-lg border border-[#e8ecf0] flex items-center justify-center text-[#6b7a8d] hover:bg-[#F5F7FA]"><Bell size={16} /><span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D32F2F] text-white text-[10px] rounded-full flex items-center justify-center">5</span></button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7B1FA2] to-purple-800 text-white text-sm font-bold flex items-center justify-center">SW</div>
      </div>
    </header>
  );
}

// ─── HR Dashboard ─────────────────────────────────────────────────────
function HRDashboard({ onNav }: { onNav: (s: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#7B1FA2] to-[#4A148C] rounded-2xl p-6 text-white flex items-center justify-between">
        <div>
          <div className="text-purple-200 text-sm">Monday, 15 June 2026</div>
          <h2 className="text-2xl font-bold mt-1">Good Morning, Sarah Williams</h2>
          <p className="text-purple-200 text-sm mt-1">Senior HR Officer · 5 urgent actions pending</p>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          {[{ v: "12,450", l: "Total Employees" }, { v: "56", l: "Open Vacancies" }, { v: "95.3%", l: "Attendance Rate" }].map((x, i) => (
            <div key={i} className="text-center"><div className="text-3xl font-bold">{x.v}</div><div className="text-purple-200 text-xs">{x.l}</div></div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "New Joinees (Month)", value: "34", icon: <Users size={18} />, color: "text-[#1976D2]", bg: "bg-blue-50", sub: "+12 vs last month" },
          { label: "Pending Leave Reqs.", value: "18", icon: <Calendar size={18} />, color: "text-[#ED6C02]", bg: "bg-orange-50", sub: "Needs attention" },
          { label: "Active Recruitments", value: "4", icon: <Briefcase size={18} />, color: "text-[#7B1FA2]", bg: "bg-purple-50", sub: "226 applicants" },
          { label: "Training Completion", value: "82%", icon: <GraduationCap size={18} />, color: "text-[#2E7D32]", bg: "bg-emerald-50", sub: "Target: 90%" },
        ].map((k, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-4 cursor-pointer hover:shadow-md transition-shadow">
            <div className={`w-9 h-9 rounded-lg ${k.bg} ${k.color} flex items-center justify-center mb-3`}>{k.icon}</div>
            <div className="text-2xl font-bold text-[#1a2332]">{k.value}</div>
            <div className="text-xs font-medium text-[#1a2332]">{k.label}</div>
            <div className={`text-[10px] mt-0.5 ${k.sub.includes("attention") ? "text-[#D32F2F]" : "text-[#6b7a8d]"}`}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Employee Growth (6 Months)</h3>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={growthData} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} />
              <Tooltip /><Legend iconSize={10} />
              <Bar dataKey="joined" name="Joined" fill="#7B1FA2" radius={[3, 3, 0, 0]} />
              <Bar dataKey="left" name="Resigned/Retired" fill="#D32F2F" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Pending Actions</h3>
          <div className="space-y-2.5">
            {[
              { label: "Leave requests awaiting approval", count: 18, color: "text-[#ED6C02]", action: "leave-mgmt" },
              { label: "Transfer requests in HR Review", count: 2, color: "text-[#1976D2]", action: "transfers" },
              { label: "Job requisitions awaiting posting", count: 3, color: "text-[#7B1FA2]", action: "recruitment" },
              { label: "Training certifications to issue", count: 12, color: "text-[#2E7D32]", action: "training" },
              { label: "Salary revisions pending", count: 5, color: "text-[#D32F2F]", action: "payroll" },
            ].map((a, i) => (
              <button key={i} onClick={() => onNav(a.action)} className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-[#F5F7FA] transition-colors text-left">
                <span className={`text-lg font-bold ${a.color} w-8 text-center`}>{a.count}</span>
                <span className="text-sm text-[#1a2332] flex-1">{a.label}</span>
                <ChevronRight size={13} className="text-[#6b7a8d]" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-[#1a2332] text-sm">Recent Employee Activities</h3>
          <button onClick={() => onNav("employees")} className="text-xs text-[#7B1FA2] hover:underline">View all employees</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {[
            { type: "New Joining", name: "Arjun Mehta", detail: "Section Officer · Administration", time: "Today", icon: <UserCheck size={14} />, color: "bg-emerald-100 text-emerald-700" },
            { type: "Promotion", name: "Priya Sharma", detail: "Asst. Accounts → Accounts Officer", time: "Jun 10", icon: <TrendingUp size={14} />, color: "bg-blue-100 text-blue-700" },
            { type: "Transfer", name: "Sunita Patel", detail: "Public Works → Administration", time: "Jun 08", icon: <ArrowRightLeft size={14} />, color: "bg-amber-100 text-amber-700" },
            { type: "Training", name: "Mohammed Iqbal", detail: "Completed Digital Governance cert.", time: "Jun 05", icon: <Award size={14} />, color: "bg-purple-100 text-purple-700" },
          ].map((act, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[#F5F7FA] border border-[#e8ecf0]">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${act.color}`}>{act.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-[#1a2332] truncate">{act.name}</div>
                <div className="text-xs text-[#6b7a8d] truncate">{act.detail}</div>
              </div>
              <div className="text-right shrink-0"><div className={`text-[10px] px-2 py-0.5 rounded font-medium ${act.color}`}>{act.type}</div><div className="text-[10px] text-[#6b7a8d] mt-0.5">{act.time}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Employee Management ──────────────────────────────────────────────
function HREmpMgmt() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", id: "", dept: "", designation: "", email: "", grade: "C" });
  const [list, setList] = useState(employees);

  const filtered = list.filter(e =>
    (dept === "All" || e.dept === dept) &&
    (e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase()))
  );

  const addEmployee = () => {
    if (!form.name || !form.id) return;
    setList(p => [...p, { ...form, joined: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), status: "Active" }]);
    setForm({ name: "", id: "", dept: "", designation: "", email: "", grade: "C" });
    setShowAdd(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Employee Management</h2><p className="text-xs text-[#6b7a8d]">{filtered.length} employees</p></div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] hover:text-[#7B1FA2] hover:border-[#7B1FA2] transition-colors"><Download size={13} />Export</button>
          <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-[#7B1FA2] text-white rounded-lg text-sm hover:bg-purple-800 transition-colors"><Plus size={14} />Add Employee</button>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] p-4 flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7a8d]" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or ID..." className="w-full pl-9 pr-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#7B1FA2]/20" /></div>
        <select value={dept} onChange={e => setDept(e.target.value)} className="px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none">
          {["All", "Administration", "Finance", "IT", "Public Works"].map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {showAdd && (
        <div className="bg-white rounded-xl border-2 border-[#7B1FA2]/30 p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">Add New Employee</h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {[["Full Name", "name", "e.g. Ramesh Kumar"], ["Employee ID", "id", "e.g. EMP-009"], ["Email", "email", "name@gov.in"], ["Department", "dept", "e.g. Administration"], ["Designation", "designation", "e.g. Section Officer"], ["Grade", "grade", "A / B / C"]].map(([l, k, ph]) => (
              <div key={k}><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">{l}</label><input value={(form as any)[k]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} placeholder={ph} className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#7B1FA2]/20" /></div>
            ))}
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm hover:bg-[#F5F7FA] transition-colors">Cancel</button>
            <button onClick={addEmployee} className="px-4 py-2 bg-[#7B1FA2] text-white rounded-lg text-sm hover:bg-purple-800 transition-colors">Save Employee</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">{["Employee", "Dept / Designation", "Email", "Joined", "Grade", "Status", "Actions"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
            <tbody>{filtered.map((e, i) => (
              <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-700 flex items-center justify-center text-white text-xs font-bold">{e.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</div><div><div className="text-sm font-medium text-[#1a2332]">{e.name}</div><div className="text-xs text-[#6b7a8d]">{e.id}</div></div></div>
                </td>
                <td className="px-4 py-3"><div className="text-sm text-[#1a2332]">{e.designation}</div><div className="text-xs text-[#6b7a8d]">{e.dept}</div></td>
                <td className="px-4 py-3 text-xs text-[#6b7a8d]">{e.email}</td>
                <td className="px-4 py-3 text-xs text-[#6b7a8d]">{e.joined}</td>
                <td className="px-4 py-3"><span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-medium">Grade {e.grade}</span></td>
                <td className="px-4 py-3"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${stColor[e.status] || "bg-gray-100 text-gray-600"}`}>{e.status}</span></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 text-[#6b7a8d] hover:text-[#1976D2] hover:bg-blue-50 rounded-lg transition-colors"><Eye size={13} /></button>
                    <button className="p-1.5 text-[#6b7a8d] hover:text-[#7B1FA2] hover:bg-purple-50 rounded-lg transition-colors"><Edit2 size={13} /></button>
                    <button className="p-1.5 text-[#6b7a8d] hover:text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-[#e8ecf0] flex items-center justify-between text-xs text-[#6b7a8d]">
          <span>Showing {filtered.length} of {list.length} employees</span>
          <div className="flex gap-1">{[1, 2, 3].map(p => <button key={p} className={`w-7 h-7 rounded-lg text-xs ${p === 1 ? "bg-[#7B1FA2] text-white" : "hover:bg-[#F5F7FA]"}`}>{p}</button>)}</div>
        </div>
      </div>
    </div>
  );
}

// ─── Recruitment ──────────────────────────────────────────────────────
function HRRecruitment() {
  const [tab, setTab] = useState("requisitions");

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Recruitment Management</h2><p className="text-xs text-[#6b7a8d]">Job requisitions, candidate pipeline & offers</p></div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#7B1FA2] text-white rounded-lg text-sm hover:bg-purple-800 transition-colors"><Plus size={14} />New Requisition</button>
      </div>
      <div className="flex gap-1 bg-white border border-[#e8ecf0] rounded-xl p-1 w-fit">
        {[["requisitions", "Job Requisitions"], ["candidates", "Candidate Pipeline"]].map(([v, l]) => (
          <button key={v} onClick={() => setTab(v)} className={`px-4 py-2 rounded-lg text-sm transition-all ${tab === v ? "bg-[#7B1FA2] text-white" : "text-[#6b7a8d] hover:text-[#1a2332]"}`}>{l}</button>
        ))}
      </div>

      {tab === "requisitions" && (
        <div className="space-y-3">
          {jobReqs.map((req, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2"><span className="font-semibold text-[#1a2332]">{req.title}</span><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${stColor[req.status]}`}>{req.status}</span></div>
                  <div className="text-xs text-[#6b7a8d] mt-1">{req.id} · {req.dept} · {req.positions} position{req.positions > 1 ? "s" : ""} · Deadline: {req.deadline}</div>
                </div>
                <div className="text-right"><div className="text-xl font-bold text-[#7B1FA2]">{req.applicants}</div><div className="text-xs text-[#6b7a8d]">applicants</div></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full bg-[#7B1FA2] rounded-full" style={{ width: `${Math.min((req.applicants / 100) * 100, 100)}%` }} /></div>
                <button className="text-xs text-[#7B1FA2] hover:underline">View Applicants</button>
                <button className="text-xs px-3 py-1.5 border border-[#e8ecf0] rounded-lg hover:bg-[#F5F7FA] transition-colors text-[#6b7a8d]">Edit</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "candidates" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
          <table className="w-full">
            <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">{["Candidate", "Applied For", "Score", "Stage", "Interview Date", "Actions"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
            <tbody>{candidates.map((c, i) => (
              <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 text-xs font-bold">{c.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</div><div><div className="text-sm font-medium text-[#1a2332]">{c.name}</div><div className="text-xs text-[#6b7a8d]">{c.id}</div></div></div>
                </td>
                <td className="px-4 py-3 text-sm text-[#6b7a8d]">{c.role}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1.5"><div className="w-14 h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden"><div className="h-full bg-[#7B1FA2] rounded-full" style={{ width: `${c.score}%` }} /></div><span className={`text-xs font-bold ${c.score >= 85 ? "text-[#2E7D32]" : "text-[#ED6C02]"}`}>{c.score}</span></div>
                </td>
                <td className="px-4 py-3"><span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-md">{c.stage}</span></td>
                <td className="px-4 py-3 text-sm text-[#6b7a8d]">{c.date}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button className="p-1.5 text-[#6b7a8d] hover:text-[#7B1FA2] hover:bg-purple-50 rounded-lg transition-colors"><Eye size={13} /></button>
                    <button className="p-1.5 text-[#6b7a8d] hover:text-[#2E7D32] hover:bg-emerald-50 rounded-lg transition-colors"><Check size={13} /></button>
                    <button className="p-1.5 text-[#6b7a8d] hover:text-[#D32F2F] hover:bg-red-50 rounded-lg transition-colors"><X size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── HR Leave Management ──────────────────────────────────────────────
function HRLeave() {
  const [items, setItems] = useState(leaveAllRequests);
  const act = (id: string, status: "Approved" | "Rejected") => setItems(p => p.map(r => r.id === id ? { ...r, status } : r));

  return (
    <div className="space-y-5">
      <h2 className="font-semibold text-[#1a2332]">Leave Management – All Departments</h2>
      <div className="grid grid-cols-3 gap-4">
        {[{ l: "Pending", c: "text-[#ED6C02]", bg: "bg-orange-50" }, { l: "Approved", c: "text-[#2E7D32]", bg: "bg-emerald-50" }, { l: "Rejected", c: "text-[#D32F2F]", bg: "bg-red-50" }].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-xl p-4 text-center`}><div className={`text-2xl font-bold ${s.c}`}>{items.filter(r => r.status === s.l).length}</div><div className="text-xs text-[#6b7a8d]">{s.l}</div></div>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
        <table className="w-full">
          <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">{["Employee", "Department", "Leave Type", "Duration", "Status", "Actions"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
          <tbody>{items.map((r, i) => (
            <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
              <td className="px-4 py-3 text-sm font-medium text-[#1a2332]">{r.name}</td>
              <td className="px-4 py-3 text-sm text-[#6b7a8d]">{r.dept}</td>
              <td className="px-4 py-3 text-sm text-[#6b7a8d]">{r.type}</td>
              <td className="px-4 py-3 text-sm text-[#1a2332]">{r.days} day{r.days > 1 ? "s" : ""}</td>
              <td className="px-4 py-3"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${stColor[r.status] || "bg-gray-100 text-gray-600"}`}>{r.status}</span></td>
              <td className="px-4 py-3">
                {r.status === "Pending" ? (
                  <div className="flex gap-1">
                    <button onClick={() => act(r.id, "Approved")} className="flex items-center gap-1 px-2.5 py-1.5 bg-[#2E7D32] text-white text-xs rounded-lg hover:bg-green-800 transition-colors"><Check size={11} />Approve</button>
                    <button onClick={() => act(r.id, "Rejected")} className="flex items-center gap-1 px-2.5 py-1.5 bg-[#D32F2F] text-white text-xs rounded-lg hover:bg-red-800 transition-colors"><X size={11} />Reject</button>
                  </div>
                ) : <span className="text-xs text-[#6b7a8d]">Processed</span>}
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Training ─────────────────────────────────────────────────────────
function HRTraining() {
  const [showAdd, setShowAdd] = useState(false);
  const [programs, setPrograms] = useState(trainingPrograms);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Training & Development</h2><p className="text-xs text-[#6b7a8d]">Manage training programs and certifications</p></div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-[#7B1FA2] text-white rounded-lg text-sm hover:bg-purple-800 transition-colors"><Plus size={14} />Add Program</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{ l: "Active Programs", v: programs.length }, { l: "Total Enrolled", v: programs.reduce((a, p) => a + p.enrolled, 0) }, { l: "Completed", v: programs.reduce((a, p) => a + p.completed, 0) }, { l: "Mandatory", v: programs.filter(p => p.mandatory).length }].map((s, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-4 text-center">
            <div className="text-2xl font-bold text-[#7B1FA2]">{s.v}</div><div className="text-xs text-[#6b7a8d]">{s.l}</div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="bg-white rounded-xl border-2 border-[#7B1FA2]/30 p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">Add Training Program</h3>
          <div className="grid grid-cols-2 gap-3">
            {[["Program Name", "text", "e.g. Leadership Workshop"], ["Provider", "text", "e.g. LBSNAA"], ["Deadline", "date", ""], ["Max Seats", "number", "30"]].map(([l, t, ph]) => (
              <div key={l}><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">{l}</label><input type={t} placeholder={ph} className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#7B1FA2]/20" /></div>
            ))}
          </div>
          <label className="flex items-center gap-2 mt-3 cursor-pointer"><input type="checkbox" className="rounded" /><span className="text-sm text-[#1a2332]">Mark as Mandatory Training</span></label>
          <div className="flex justify-end gap-3 mt-4">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm hover:bg-[#F5F7FA]">Cancel</button>
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 bg-[#7B1FA2] text-white rounded-lg text-sm hover:bg-purple-800">Save Program</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {programs.map((p, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-[#1a2332]">{p.name}</span>
                  {p.mandatory && <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">Mandatory</span>}
                  {p.completed === p.enrolled && <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Completed</span>}
                </div>
                <div className="text-xs text-[#6b7a8d] mt-1">{p.id} · {p.provider} · Deadline: {p.deadline}</div>
              </div>
              <div className="text-right"><div className="text-lg font-bold text-[#7B1FA2]">{p.completed}/{p.enrolled}</div><div className="text-xs text-[#6b7a8d]">completed</div></div>
            </div>
            <div className="h-2 bg-[#EEF2F7] rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${p.completed === p.enrolled ? "bg-[#2E7D32]" : "bg-[#7B1FA2]"}`} style={{ width: `${(p.completed / p.enrolled) * 100}%` }} />
            </div>
            <div className="text-xs text-[#6b7a8d] mt-1">{Math.round((p.completed / p.enrolled) * 100)}% completion rate</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Payroll ──────────────────────────────────────────────────────────
function HRPayroll() {
  const [month, setMonth] = useState("June 2026");
  const payrollData = employees.map((e, i) => ({
    ...e, basic: [56100, 42500, 38000, 32000, 40000, 28500, 62000, 36000][i] || 35000,
    gross: [87500, 66200, 59100, 49800, 62300, 44400, 96500, 56100][i] || 55000,
    deductions: [15100, 11400, 10200, 8600, 10700, 7700, 16600, 9700][i] || 9500,
    net: [72400, 54800, 48900, 41200, 51600, 36700, 79900, 46400][i] || 45500,
  }));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Payroll Management</h2><p className="text-xs text-[#6b7a8d]">Salary generation and disbursement</p></div>
        <div className="flex gap-2">
          <select value={month} onChange={e => setMonth(e.target.value)} className="px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-white focus:outline-none">
            {["June 2026", "May 2026", "April 2026"].map(m => <option key={m}>{m}</option>)}
          </select>
          <button className="flex items-center gap-1.5 px-4 py-2 bg-[#7B1FA2] text-white rounded-lg text-sm hover:bg-purple-800 transition-colors"><DollarSign size={14} />Generate Payslips</button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { l: "Total Payroll", v: "₹5.84 Cr", c: "text-[#7B1FA2]", bg: "bg-purple-50" },
          { l: "Processed", v: "12,208", c: "text-[#2E7D32]", bg: "bg-emerald-50" },
          { l: "Pending", v: "242", c: "text-[#ED6C02]", bg: "bg-orange-50" },
          { l: "Avg. Net Salary", v: "₹47,200", c: "text-[#1976D2]", bg: "bg-blue-50" },
        ].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-xl p-4 text-center`}><div className={`text-xl font-bold ${s.c}`}>{s.v}</div><div className="text-xs text-[#6b7a8d]">{s.l}</div></div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">{["Employee", "Department", "Basic", "Gross Pay", "Deductions", "Net Pay", "Actions"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}</tr></thead>
            <tbody>{payrollData.map((e, i) => (
              <tr key={i} className="border-b border-[#EEF2F7] hover:bg-[#F5F7FA] transition-colors">
                <td className="px-4 py-3"><div className="text-sm font-medium text-[#1a2332]">{e.name}</div><div className="text-xs text-[#6b7a8d]">{e.id}</div></td>
                <td className="px-4 py-3 text-sm text-[#6b7a8d]">{e.dept}</td>
                <td className="px-4 py-3 text-sm text-[#1a2332]">₹{e.basic.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm text-[#1a2332]">₹{e.gross.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm text-[#D32F2F]">-₹{e.deductions.toLocaleString()}</td>
                <td className="px-4 py-3 text-sm font-bold text-[#2E7D32]">₹{e.net.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <button className="flex items-center gap-1 px-2.5 py-1.5 border border-[#e8ecf0] rounded-lg text-xs text-[#6b7a8d] hover:text-[#7B1FA2] hover:border-[#7B1FA2] transition-colors"><Download size={11} />Payslip</button>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Transfers & Promotions ───────────────────────────────────────────
function HRTransfers() {
  const stages = ["Submitted", "HR Review", "Dept. Approval", "Finance", "Final Approval", "Implemented"];
  const [items, setItems] = useState(transfers);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">Transfers & Promotions</h2><p className="text-xs text-[#6b7a8d]">Track all movement requests</p></div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-[#7B1FA2] text-white rounded-lg text-sm hover:bg-purple-800 transition-colors"><Plus size={14} />New Request</button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border-2 border-[#7B1FA2]/30 p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">Initiate Transfer / Promotion</h3>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Employee</label><select className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none">{employees.map(e => <option key={e.id}>{e.name}</option>)}</select></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Request Type</label><select className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none"><option>Transfer</option><option>Promotion</option></select></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">From (Dept/Designation)</label><input placeholder="Current position" className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none" /></div>
            <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">To (Dept/Designation)</label><input placeholder="Target position" className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none" /></div>
            <div className="lg:col-span-2"><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Justification</label><textarea rows={2} placeholder="Reason for transfer/promotion..." className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm bg-[#F5F7FA] focus:outline-none resize-none" /></div>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm hover:bg-[#F5F7FA]">Cancel</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-[#7B1FA2] text-white rounded-lg text-sm hover:bg-purple-800">Submit Request</button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {items.map((tr, i) => {
          const activeIdx = stages.indexOf(tr.status);
          return (
            <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2"><span className="font-medium text-[#1a2332]">{tr.name}</span><span className={`text-xs px-2 py-0.5 rounded font-medium ${tr.type === "Promotion" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}>{tr.type}</span></div>
                  <div className="text-xs text-[#6b7a8d] mt-1">{tr.id} · {tr.from} → {tr.to} · {tr.date}</div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${stColor[tr.status] || "bg-gray-100 text-gray-600"}`}>{tr.status}</span>
              </div>
              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                {stages.map((s, si) => (
                  <>
                    <div key={s} className="shrink-0 flex flex-col items-center">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${si <= activeIdx ? "bg-[#7B1FA2] text-white" : "bg-[#EEF2F7] text-[#6b7a8d]"}`}>{si <= activeIdx ? "✓" : si + 1}</div>
                      <div className="text-[9px] text-center mt-1 text-[#6b7a8d] w-14 leading-tight">{s}</div>
                    </div>
                    {si < stages.length - 1 && <div className={`flex-1 h-0.5 ${si < activeIdx ? "bg-[#7B1FA2]" : "bg-[#EEF2F7]"} min-w-3`} />}
                  </>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── HR Reports ───────────────────────────────────────────────────────
function HRReports() {
  const attnData = [{ m: "Jan", r: 94.2 }, { m: "Feb", r: 95.8 }, { m: "Mar", r: 93.1 }, { m: "Apr", r: 96.4 }, { m: "May", r: 97.2 }, { m: "Jun", r: 95.1 }];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="font-semibold text-[#1a2332]">HR Reports & Analytics</h2><p className="text-xs text-[#6b7a8d]">Organisation-wide insights</p></div>
        <button className="flex items-center gap-2 px-4 py-2 border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] hover:text-[#7B1FA2] hover:border-[#7B1FA2] transition-colors"><Download size={14} />Export All</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Monthly Attendance Rate</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={attnData.map(d => ({ month: d.m, rate: d.r }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis domain={[90, 100]} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v: number) => [`${v}%`, "Rate"]} />
              <Line type="monotone" dataKey="rate" stroke="#7B1FA2" strokeWidth={2.5} dot={{ r: 4, fill: "#7B1FA2" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Employee Growth</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={growthData} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} />
              <Tooltip /><Legend iconSize={10} />
              <Bar dataKey="joined" name="Joined" fill="#7B1FA2" radius={[3, 3, 0, 0]} />
              <Bar dataKey="left" name="Exited" fill="#D32F2F" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
        <h3 className="font-semibold text-[#1a2332] text-sm mb-4">Quick Report Generation</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {["Attendance Report", "Leave Summary", "Payroll Report", "Training Report", "Transfer Log", "Performance Report", "Headcount Report", "Attrition Report"].map(r => (
            <button key={r} className="p-4 rounded-xl border border-[#e8ecf0] hover:border-[#7B1FA2] hover:bg-purple-50 transition-all text-left group">
              <FileText size={16} className="text-[#6b7a8d] group-hover:text-[#7B1FA2] mb-2" />
              <div className="text-sm font-medium text-[#1a2332]">{r}</div>
              <div className="text-xs text-[#7B1FA2] mt-1 flex items-center gap-1"><Download size={10} />Generate PDF</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────
export function HRPortal({ userName, onLogout }: { userName: string; onLogout: () => void }) {
  const [section, setSection] = useState("dashboard");

  const renderSection = () => {
    switch (section) {
      case "dashboard": return <HRDashboard onNav={setSection} />;
      case "employees": return <HREmpMgmt />;
      case "recruitment": return <HRRecruitment />;
      case "leave-mgmt": return <HRLeave />;
      case "training": return <HRTraining />;
      case "payroll": return <HRPayroll />;
      case "transfers": return <HRTransfers />;
      case "reports": return <HRReports />;
      default: return <HRDashboard onNav={setSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      <HRSidebar active={section} onNav={setSection} onLogout={onLogout} userName={userName} />
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        <HRTopBar section={section} />
        <main className="flex-1 p-6">{renderSection()}</main>
      </div>
    </div>
  );
}
