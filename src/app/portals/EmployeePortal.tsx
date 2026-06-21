import { useState, useEffect } from "react";
import {
  LayoutDashboard, User, Clock, Calendar, CheckSquare, DollarSign,
  Settings, LogOut, Bell, Search, ChevronRight, ChevronDown,
  Play, Square, Download, Plus, Check, Eye, EyeOff, Menu, X,
  TrendingUp, FileText, Award, AlertCircle, Briefcase
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ─── shared types / data ───────────────────────────────────────────────
const employee = {
  id: "EMP-001", name: "Rajesh Kumar", email: "rajesh.kumar@company.gov",
  phone: "+91-9812345678", dept: "Administration", designation: "Deputy Director",
  grade: "A", joined: "01 Jun 2013", manager: "S.K. Mehta, Director",
  address: "45, Sector 12, Noida, UP - 201301", dob: "14 Aug 1985",
  photo: "RK",
};

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={17} /> },
  { id: "profile", label: "My Profile", icon: <User size={17} /> },
  { id: "attendance", label: "Attendance", icon: <Clock size={17} /> },
  { id: "leave", label: "Leave Management", icon: <Calendar size={17} /> },
  { id: "tasks", label: "My Tasks", icon: <CheckSquare size={17} /> },
  { id: "salary", label: "Salary Slips", icon: <DollarSign size={17} /> },
  { id: "settings", label: "Settings", icon: <Settings size={17} /> },
];

const attendanceWeek = [
  { day: "Mon", hours: 8.5 }, { day: "Tue", hours: 9.2 }, { day: "Wed", hours: 7.8 },
  { day: "Thu", hours: 8.9 }, { day: "Fri", hours: 8.1 }, { day: "Sat", hours: 0 }, { day: "Sun", hours: 0 },
];

const leaveHistory = [
  { id: "LV-001", type: "Casual Leave", from: "10 May", to: "12 May", days: 3, reason: "Family function", status: "Approved" },
  { id: "LV-002", type: "Sick Leave", from: "22 Apr", to: "22 Apr", days: 1, reason: "Medical", status: "Approved" },
  { id: "LV-003", type: "Earned Leave", from: "20 Jun", to: "25 Jun", days: 6, reason: "Vacation", status: "Pending" },
  { id: "LV-004", type: "Casual Leave", from: "08 Mar", to: "08 Mar", days: 1, reason: "Personal", status: "Rejected" },
];

const tasks = [
  { id: 1, title: "Complete Q2 Performance Report", priority: "High", deadline: "Jun 18", progress: 70, status: "In Progress" },
  { id: 2, title: "Review Citizen Grievances", priority: "High", deadline: "Jun 16", progress: 45, status: "In Progress" },
  { id: 3, title: "Update Department Records", priority: "Medium", deadline: "Jun 20", progress: 90, status: "In Progress" },
  { id: 4, title: "Coordinate Training Schedule", priority: "Low", deadline: "Jun 25", progress: 20, status: "To Do" },
  { id: 5, title: "Prepare Budget Estimate", priority: "Medium", deadline: "Jun 30", progress: 100, status: "Done" },
];

const salaries = [
  { month: "June 2026", gross: 87500, net: 72400, deductions: 15100 },
  { month: "May 2026", gross: 87500, net: 72100, deductions: 15400 },
  { month: "April 2026", gross: 87500, net: 72400, deductions: 15100 },
  { month: "March 2026", gross: 87500, net: 71800, deductions: 15700 },
];

const announcements = [
  { title: "Independence Day Holiday", date: "Aug 15", type: "Holiday" },
  { title: "Annual Performance Review Starts", date: "Jul 01", type: "Important" },
  { title: "New HRMS Portal Launch", date: "Jun 20", type: "Info" },
];

const statusColor: Record<string, string> = {
  Approved: "text-emerald-700 bg-emerald-100",
  Pending: "text-amber-700 bg-amber-100",
  Rejected: "text-red-700 bg-red-100",
  "In Progress": "text-blue-700 bg-blue-100",
  Done: "text-emerald-700 bg-emerald-100",
  "To Do": "text-gray-600 bg-gray-100",
};

const priorityColor: Record<string, string> = {
  High: "text-red-600 bg-red-50",
  Medium: "text-amber-600 bg-amber-50",
  Low: "text-gray-500 bg-gray-100",
};

// ─── Sidebar ──────────────────────────────────────────────────────────
function EmpSidebar({ active, onNav, onLogout, userName }: { active: string; onNav: (s: string) => void; onLogout: () => void; userName: string }) {
  const [open, setOpen] = useState(false);
  const initials = userName.split(" ").map(n => n[0]).join("").slice(0, 2);

  const content = (
    <div className="flex flex-col h-full bg-[#0d1b2e]">
      <div className="px-5 py-5 border-b border-white/10 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#1976D2] flex items-center justify-center">
          <Briefcase size={15} className="text-white" />
        </div>
        <div>
          <div className="text-white font-semibold text-sm">Gov. EMS</div>
          <div className="text-[11px] text-blue-400">Employee Portal</div>
        </div>
      </div>
      <div className="px-4 py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center text-white text-xs font-bold">{initials}</div>
          <div>
            <div className="text-white text-sm font-medium">{userName}</div>
            <div className="text-blue-400 text-[11px]">Employee</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(item => (
          <button key={item.id} onClick={() => { onNav(item.id); setOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${active === item.id ? "bg-[#1976D2] text-white" : "text-blue-300 hover:bg-white/8 hover:text-white"}`}>
            <span>{item.icon}</span><span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 text-blue-400 hover:text-red-400 text-sm rounded-lg hover:bg-white/5 transition-all">
          <LogOut size={16} /><span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button onClick={() => setOpen(!open)} className="lg:hidden fixed top-4 left-4 z-50 w-9 h-9 bg-[#0d1b2e] text-white rounded-lg flex items-center justify-center">
        {open ? <X size={17} /> : <Menu size={17} />}
      </button>
      {open && <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setOpen(false)} />}
      <aside className={`fixed top-0 left-0 h-full w-60 z-40 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        {content}
      </aside>
    </>
  );
}

// ─── Top Bar ─────────────────────────────────────────────────────────
function TopBar({ section, notifCount }: { section: string; notifCount: number }) {
  const crumb = navItems.find(n => n.id === section)?.label || "Dashboard";
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#e8ecf0] px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm text-[#6b7a8d] pl-8 lg:pl-0">
        <span>Employee Portal</span><ChevronRight size={12} /><span className="text-[#1a2332] font-medium">{crumb}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-[#F5F7FA] border border-[#e8ecf0] rounded-lg text-sm text-[#6b7a8d] w-48">
          <Search size={13} /><span>Quick search...</span>
        </div>
        <button className="relative w-9 h-9 rounded-lg border border-[#e8ecf0] flex items-center justify-center text-[#6b7a8d] hover:bg-[#F5F7FA]">
          <Bell size={16} />
          {notifCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D32F2F] text-white text-[10px] rounded-full flex items-center justify-center">{notifCount}</span>}
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1976D2] to-[#1565C0] text-white text-sm font-bold flex items-center justify-center">RK</div>
      </div>
    </header>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────
function EmpDashboard({ onNav }: { onNav: (s: string) => void }) {
  const [punched, setPunched] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!punched) return;
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, [punched]);
  const fmt = (s: number) => `${Math.floor(s / 3600).toString().padStart(2, "0")}h ${Math.floor((s % 3600) / 60).toString().padStart(2, "0")}m`;

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-[#1976D2] to-[#1565C0] rounded-2xl p-6 text-white flex items-center justify-between">
        <div>
          <div className="text-blue-200 text-sm">Monday, 15 June 2026</div>
          <h2 className="text-2xl font-bold mt-1">Good Morning, Rajesh!</h2>
          <p className="text-blue-200 text-sm mt-1">Deputy Director · Dept. of Administration</p>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          {[{ v: "8", l: "Tasks Today" }, { v: "96%", l: "Attendance" }, { v: "18d", l: "Leave Balance" }].map((x, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold">{x.v}</div>
              <div className="text-blue-200 text-xs">{x.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Tasks", value: "24", icon: <CheckSquare size={18} />, color: "text-[#1976D2]", bg: "bg-blue-50" },
          { label: "Completed", value: "16", icon: <Check size={18} />, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Pending", value: "8", icon: <AlertCircle size={18} />, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Attendance %", value: "96%", icon: <Clock size={18} />, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Leave Balance", value: "18d", icon: <Calendar size={18} />, color: "text-indigo-600", bg: "bg-indigo-50" },
        ].map((k, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-4">
            <div className={`w-9 h-9 rounded-lg ${k.bg} ${k.color} flex items-center justify-center mb-3`}>{k.icon}</div>
            <div className="text-2xl font-bold text-[#1a2332]">{k.value}</div>
            <div className="text-xs text-[#6b7a8d]">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Attendance card */}
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4 text-sm flex items-center gap-2"><Clock size={15} className="text-[#1976D2]" />Today's Attendance</h3>
          <div className="text-center mb-4">
            <div className={`text-3xl font-mono font-bold ${punched ? "text-emerald-600" : "text-gray-400"}`}>{punched ? fmt(elapsed + 28800) : "00h 00m"}</div>
            <div className="text-xs text-[#6b7a8d] mt-1">{punched ? "Session active" : "Not checked in"}</div>
          </div>
          <div className="flex gap-2 mb-4">
            <button onClick={() => setPunched(true)} disabled={punched}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${punched ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-emerald-500 hover:bg-emerald-600 text-white"}`}>
              <Play size={13} fill={punched ? "none" : "white"} /> Check In
            </button>
            <button onClick={() => setPunched(false)} disabled={!punched}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${!punched ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-[#D32F2F] hover:bg-red-700 text-white"}`}>
              <Square size={13} fill={!punched ? "none" : "white"} /> Check Out
            </button>
          </div>
          <ResponsiveContainer width="100%" height={80}>
            <BarChart data={attendanceWeek} barSize={14}>
              <Bar dataKey="hours" fill="#1976D2" radius={[3, 3, 0, 0]} />
              <Tooltip contentStyle={{ fontSize: 11 }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Task Progress */}
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#1a2332] text-sm flex items-center gap-2"><CheckSquare size={15} className="text-[#1976D2]" />Task Progress</h3>
            <button onClick={() => onNav("tasks")} className="text-xs text-[#1976D2] hover:underline">View all</button>
          </div>
          <div className="space-y-3">
            {tasks.slice(0, 4).map(t => (
              <div key={t.id}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#1a2332] truncate max-w-[70%]">{t.title}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${priorityColor[t.priority]}`}>{t.priority}</span>
                </div>
                <div className="h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${t.progress === 100 ? "bg-emerald-500" : "bg-[#1976D2]"}`} style={{ width: `${t.progress}%` }} />
                </div>
                <div className="text-[10px] text-[#6b7a8d] mt-0.5">{t.progress}% · Due {t.deadline}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Announcements + Holidays */}
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4 text-sm flex items-center gap-2"><Bell size={15} className="text-[#1976D2]" />Announcements</h3>
          <div className="space-y-3">
            {announcements.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg bg-[#F5F7FA] hover:bg-blue-50 transition-colors cursor-pointer">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${a.type === "Holiday" ? "bg-emerald-500" : a.type === "Important" ? "bg-[#D32F2F]" : "bg-[#1976D2]"}`} />
                <div>
                  <div className="text-sm text-[#1a2332] font-medium">{a.title}</div>
                  <div className="text-xs text-[#6b7a8d]">{a.date} · {a.type}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <h3 className="font-semibold text-[#1a2332] mb-3 text-sm">Leave Balance</h3>
            {[{ l: "Casual", used: 4, total: 12 }, { l: "Sick", used: 2, total: 10 }, { l: "Earned", used: 8, total: 30 }].map((lb, i) => (
              <div key={i} className="mb-2.5">
                <div className="flex justify-between text-xs mb-1"><span className="text-[#6b7a8d]">{lb.l}</span><span className="text-[#1a2332]">{lb.total - lb.used}d left</span></div>
                <div className="h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden">
                  <div className="h-full bg-[#1976D2] rounded-full" style={{ width: `${(lb.used / lb.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Profile ─────────────────────────────────────────────────────────
function EmpProfile() {
  const [editing, setEditing] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-[#1976D2] to-[#1565C0] h-24" />
        <div className="px-6 pb-5 relative">
          <div className="absolute -top-10 left-6 w-20 h-20 rounded-xl bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center text-white font-bold text-2xl border-4 border-white shadow-md">RK</div>
          <div className="pt-12 flex items-start justify-between">
            <div>
              <h2 className="text-[#1a2332] font-bold text-xl">{employee.name}</h2>
              <p className="text-[#6b7a8d] text-sm">{employee.designation} · {employee.dept}</p>
              <p className="text-[#6b7a8d] text-xs mt-1">{employee.id} · Grade {employee.grade}</p>
            </div>
            <button onClick={() => setEditing(!editing)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${editing ? "bg-[#1976D2] text-white" : "border border-[#1976D2] text-[#1976D2] hover:bg-blue-50"}`}>
              {editing ? "Save Changes" : "Edit Profile"}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">Personal Information</h3>
          <div className="space-y-3">
            {[
              { l: "Employee ID", v: employee.id }, { l: "Full Name", v: employee.name },
              { l: "Date of Birth", v: employee.dob }, { l: "Email", v: employee.email },
              { l: "Mobile", v: employee.phone }, { l: "Address", v: employee.address },
            ].map((f, i) => (
              <div key={i} className="flex items-start justify-between py-2 border-b border-[#EEF2F7] last:border-0">
                <span className="text-xs text-[#6b7a8d] w-32 shrink-0">{f.l}</span>
                {editing ? (
                  <input defaultValue={f.v} className="flex-1 text-sm text-[#1a2332] border border-[#e8ecf0] rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20" />
                ) : (
                  <span className="text-sm text-[#1a2332] text-right">{f.v}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
            <h3 className="font-semibold text-[#1a2332] mb-4">Professional Information</h3>
            <div className="space-y-3">
              {[
                { l: "Designation", v: employee.designation }, { l: "Department", v: employee.dept },
                { l: "Joining Date", v: employee.joined }, { l: "Grade", v: `Grade ${employee.grade}`},
                { l: "Reporting Manager", v: employee.manager },
              ].map((f, i) => (
                <div key={i} className="flex justify-between py-2 border-b border-[#EEF2F7] last:border-0">
                  <span className="text-xs text-[#6b7a8d]">{f.l}</span>
                  <span className="text-sm text-[#1a2332]">{f.v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
            <h3 className="font-semibold text-[#1a2332] mb-4">Change Password</h3>
            {showPwd ? (
              <div className="space-y-3">
                {["Current Password", "New Password", "Confirm Password"].map((l, i) => (
                  <div key={i}>
                    <label className="text-xs text-[#6b7a8d] mb-1 block">{l}</label>
                    <input type="password" className="w-full px-3 py-2 border border-[#e8ecf0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20" />
                  </div>
                ))}
                <div className="flex gap-2">
                  <button onClick={() => setShowPwd(false)} className="flex-1 py-2 text-sm border border-[#e8ecf0] rounded-lg hover:bg-[#F5F7FA] transition-colors">Cancel</button>
                  <button className="flex-1 py-2 text-sm bg-[#1976D2] text-white rounded-lg hover:bg-[#1565C0] transition-colors">Update</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setShowPwd(true)} className="w-full py-2 border border-[#1976D2] text-[#1976D2] text-sm rounded-lg hover:bg-blue-50 transition-colors">Change Password</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Attendance ───────────────────────────────────────────────────────
function EmpAttendance() {
  const [punched, setPunched] = useState(false);
  const [punchTime, setPunchTime] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  useEffect(() => { if (!punched) return; const t = setInterval(() => setElapsed(e => e + 1), 1000); return () => clearInterval(t); }, [punched]);
  const fmt = (s: number) => `${Math.floor(s / 3600).toString().padStart(2, "0")}:${Math.floor((s % 3600) / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const calDays = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1, status: (i + 1) % 7 === 0 || (i + 1) % 7 === 6 ? "weekend" : Math.random() > 0.1 ? Math.random() > 0.15 ? "present" : "late" : "absent"
  }));

  const monthlyData = [
    { week: "W1", present: 5, absent: 0, late: 0 }, { week: "W2", present: 4, absent: 1, late: 0 },
    { week: "W3", present: 4, absent: 0, late: 1 }, { week: "W4", present: 5, absent: 0, late: 0 },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-6 flex flex-col items-center">
          <div className="text-4xl font-mono font-bold text-[#1a2332] mb-1">{now.toLocaleTimeString()}</div>
          <div className="text-[#6b7a8d] text-sm mb-6">{now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</div>
          {punched && (
            <div className="w-full bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-4 text-center">
              <div className="text-xs text-emerald-600">Working Time</div>
              <div className="text-2xl font-mono font-bold text-emerald-700">{fmt(elapsed + 28800)}</div>
              <div className="text-xs text-[#6b7a8d]">Checked in at {punchTime}</div>
            </div>
          )}
          <div className="flex flex-col gap-2 w-full">
            <button onClick={() => { setPunched(true); setPunchTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })); }} disabled={punched}
              className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${punched ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-[#2E7D32] hover:bg-green-800 text-white"}`}>
              <Play size={15} fill={punched ? "none" : "white"} /> Check In
            </button>
            <button onClick={() => { setPunched(false); setElapsed(0); }} disabled={!punched}
              className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${!punched ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-[#D32F2F] hover:bg-red-800 text-white"}`}>
              <Square size={15} fill={!punched ? "none" : "white"} /> Check Out
            </button>
          </div>
          <div className="w-full mt-4 space-y-1.5">
            {[{ l: "Status", v: punched ? "● Present" : "○ Not Checked In", c: punched ? "text-emerald-600" : "text-gray-400" }, { l: "Shift", v: "General 9AM–5:30PM" }, { l: "Location", v: "Central Secretariat" }].map((r, i) => (
              <div key={i} className="flex justify-between text-xs py-1.5 border-b border-[#EEF2F7] last:border-0">
                <span className="text-[#6b7a8d]">{r.l}</span>
                <span className={`font-medium ${r.c || "text-[#1a2332]"}`}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-5">
          {/* Monthly stats */}
          <div className="grid grid-cols-4 gap-3">
            {[{ l: "Present", v: "18", c: "text-emerald-600", bg: "bg-emerald-50" }, { l: "Absent", v: "2", c: "text-[#D32F2F]", bg: "bg-red-50" }, { l: "Late", v: "3", c: "text-[#ED6C02]", bg: "bg-orange-50" }, { l: "OT Hrs", v: "12h", c: "text-[#1976D2]", bg: "bg-blue-50" }].map((s, i) => (
              <div key={i} className={`${s.bg} rounded-xl p-3 text-center`}>
                <div className={`text-xl font-bold ${s.c}`}>{s.v}</div>
                <div className="text-xs text-[#6b7a8d]">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
            <h3 className="font-semibold text-[#1a2332] mb-4 text-sm">Monthly Attendance Report</h3>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={monthlyData} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2F7" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend iconSize={10} />
                <Bar dataKey="present" name="Present" fill="#1976D2" radius={[3, 3, 0, 0]} />
                <Bar dataKey="absent" name="Absent" fill="#D32F2F" radius={[3, 3, 0, 0]} />
                <Bar dataKey="late" name="Late" fill="#ED6C02" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[#1a2332] text-sm">June 2026 Calendar</h3>
              <div className="flex items-center gap-3 text-[10px]">
                {[["bg-emerald-500", "Present"], ["bg-[#ED6C02]", "Late"], ["bg-[#D32F2F]", "Absent"], ["bg-gray-200", "Weekend"]].map(([c, l]) => (
                  <span key={l} className="flex items-center gap-1"><span className={`w-2.5 h-2.5 rounded-sm ${c}`} /><span className="text-[#6b7a8d]">{l}</span></span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i} className="text-[10px] font-medium text-[#6b7a8d] py-1">{d}</div>)}
              {[0, 1].map(i => <div key={i} />)}
              {calDays.map(d => (
                <div key={d.day} className={`rounded-lg py-1.5 text-xs font-medium cursor-pointer hover:scale-110 transition-transform ${d.status === "weekend" ? "bg-gray-100 text-gray-300" : d.status === "present" ? "bg-emerald-100 text-emerald-700" : d.status === "late" ? "bg-orange-100 text-orange-700" : "bg-red-100 text-red-700"}`}>{d.day}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Leave ────────────────────────────────────────────────────────────
function EmpLeave() {
  const [view, setView] = useState<"balance" | "apply" | "history">("balance");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ type: "", from: "", to: "", reason: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setView("history"); }, 1500);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-[#1a2332]">Leave Management</h2>
        <button onClick={() => setView("apply")} className="flex items-center gap-2 px-4 py-2 bg-[#1976D2] text-white rounded-lg text-sm hover:bg-[#1565C0] transition-colors"><Plus size={14} />Apply Leave</button>
      </div>

      <div className="flex gap-1 bg-white border border-[#e8ecf0] rounded-xl p-1 w-fit">
        {(["balance", "apply", "history"] as const).map(v => (
          <button key={v} onClick={() => setView(v)} className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${view === v ? "bg-[#1976D2] text-white" : "text-[#6b7a8d] hover:text-[#1a2332]"}`}>
            {v === "balance" ? "Leave Balance" : v === "apply" ? "Apply" : "History"}
          </button>
        ))}
      </div>

      {view === "balance" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[{ type: "Casual Leave", total: 12, used: 4, color: "#1976D2" }, { type: "Sick Leave", total: 10, used: 2, color: "#2E7D32" }, { type: "Earned Leave", total: 30, used: 8, color: "#7B1FA2" }, { type: "Compensatory", total: 5, used: 1, color: "#ED6C02" }, { type: "Medical Leave", total: 20, used: 0, color: "#D32F2F" }, { type: "Maternity/Paternity", total: 180, used: 0, color: "#0288D1" }].map((lb, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
              <div className="flex justify-between mb-2"><span className="text-sm font-medium text-[#1a2332]">{lb.type}</span><span className="text-xs text-[#6b7a8d]">{lb.total - lb.used} left</span></div>
              <div className="text-3xl font-bold mb-2" style={{ color: lb.color }}>{lb.total - lb.used}</div>
              <div className="h-1.5 bg-[#EEF2F7] rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${(lb.used / lb.total) * 100}%`, background: lb.color }} />
              </div>
              <div className="flex justify-between text-xs text-[#6b7a8d] mt-1"><span>Used: {lb.used}</span><span>Total: {lb.total}</span></div>
            </div>
          ))}
        </div>
      )}

      {view === "apply" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-6 max-w-lg">
          <h3 className="font-semibold text-[#1a2332] mb-4">Apply for Leave</h3>
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3"><Check size={22} className="text-emerald-600" /></div>
              <div className="font-medium text-[#1a2332]">Application Submitted!</div>
              <div className="text-sm text-[#6b7a8d]">Forwarded to your reporting officer.</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Leave Type *</label>
                <select required value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20 bg-[#F5F7FA]">
                  <option value="">Select type</option>
                  {["Casual Leave", "Sick Leave", "Earned Leave", "Compensatory Leave"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">From *</label><input type="date" required value={form.from} onChange={e => setForm(p => ({ ...p, from: e.target.value }))} className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20 bg-[#F5F7FA]" /></div>
                <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">To *</label><input type="date" required value={form.to} onChange={e => setForm(p => ({ ...p, to: e.target.value }))} className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20 bg-[#F5F7FA]" /></div>
              </div>
              <div><label className="text-xs font-medium text-[#6b7a8d] mb-1 block">Reason *</label><textarea required rows={3} value={form.reason} onChange={e => setForm(p => ({ ...p, reason: e.target.value }))} placeholder="Briefly describe reason..." className="w-full px-3 py-2.5 border border-[#e8ecf0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20 bg-[#F5F7FA] resize-none" /></div>
              <div className="flex gap-3"><button type="button" onClick={() => setView("balance")} className="flex-1 py-2.5 border border-[#e8ecf0] rounded-lg text-sm hover:bg-[#F5F7FA] transition-colors">Cancel</button><button type="submit" className="flex-1 py-2.5 bg-[#1976D2] text-white rounded-lg text-sm hover:bg-[#1565C0] transition-colors">Submit</button></div>
            </form>
          )}
        </div>
      )}

      {view === "history" && (
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm overflow-hidden">
          <table className="w-full">
            <thead><tr className="bg-[#F5F7FA] border-b border-[#e8ecf0]">
              {["Leave Type", "Start Date", "End Date", "Days", "Reason", "Status"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#6b7a8d] uppercase">{h}</th>)}
            </tr></thead>
            <tbody>{leaveHistory.map((r, i) => (
              <tr key={i} className="border-b border-[#e8ecf0] hover:bg-[#F5F7FA] transition-colors">
                <td className="px-4 py-3 text-sm text-[#1a2332]">{r.type}</td>
                <td className="px-4 py-3 text-sm text-[#6b7a8d]">{r.from}</td>
                <td className="px-4 py-3 text-sm text-[#6b7a8d]">{r.to}</td>
                <td className="px-4 py-3 text-sm font-medium text-[#1a2332]">{r.days}d</td>
                <td className="px-4 py-3 text-sm text-[#6b7a8d] max-w-[140px] truncate">{r.reason}</td>
                <td className="px-4 py-3"><span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[r.status]}`}>{r.status}</span></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Tasks ────────────────────────────────────────────────────────────
function EmpTasks() {
  const [items, setItems] = useState(tasks);
  const update = (id: number, status: string) => setItems(prev => prev.map(t => t.id === id ? { ...t, status } : t));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-[#1a2332]">My Tasks</h2>
        <div className="flex gap-2">
          {["All", "To Do", "In Progress", "Done"].map(f => (
            <button key={f} className="px-3 py-1.5 text-xs rounded-lg border border-[#e8ecf0] text-[#6b7a8d] hover:text-[#1976D2] hover:border-[#1976D2] transition-colors">{f}</button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {items.map(t => (
          <div key={t.id} className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-[#1a2332] text-sm">{t.title}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${priorityColor[t.priority]}`}>{t.priority}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusColor[t.status]}`}>{t.status}</span>
                </div>
                <div className="text-xs text-[#6b7a8d] mt-1">Deadline: {t.deadline}</div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1"><span className="text-[#6b7a8d]">Progress</span><span className="font-medium text-[#1a2332]">{t.progress}%</span></div>
                  <div className="h-2 bg-[#EEF2F7] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${t.progress === 100 ? "bg-[#2E7D32]" : "bg-[#1976D2]"}`} style={{ width: `${t.progress}%` }} />
                  </div>
                </div>
              </div>
              <select value={t.status} onChange={e => update(t.id, e.target.value)}
                className="text-xs border border-[#e8ecf0] rounded-lg px-2 py-1.5 bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20 shrink-0">
                {["To Do", "In Progress", "Done"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Salary ───────────────────────────────────────────────────────────
function EmpSalary() {
  const [selected, setSelected] = useState(0);
  const breakdown = [
    { label: "Basic Salary", amount: 56100, type: "earning" },
    { label: "House Rent Allowance", amount: 16830, type: "earning" },
    { label: "Transport Allowance", amount: 7200, type: "earning" },
    { label: "Medical Allowance", amount: 7370, type: "earning" },
    { label: "Provident Fund", amount: -6732, type: "deduction" },
    { label: "Income Tax (TDS)", amount: -5250, type: "deduction" },
    { label: "Professional Tax", amount: -200, type: "deduction" },
    { label: "ESI", amount: -918, type: "deduction" },
  ];
  const pieData = [
    { name: "Basic", value: 56100 }, { name: "HRA", value: 16830 },
    { name: "Allowances", value: 14570 }, { name: "Deductions", value: 13100 },
  ];
  const COLORS = ["#1976D2", "#2E7D32", "#ED6C02", "#D32F2F"];

  return (
    <div className="space-y-5">
      <h2 className="font-semibold text-[#1a2332]">Salary Slips</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {salaries.map((s, i) => (
          <button key={i} onClick={() => setSelected(i)} className={`rounded-xl border-2 p-4 text-left transition-all ${selected === i ? "border-[#1976D2] bg-blue-50" : "border-[#e8ecf0] bg-white hover:border-[#1976D2]/40"}`}>
            <div className="text-xs text-[#6b7a8d] mb-1">{s.month}</div>
            <div className="text-lg font-bold text-[#1976D2]">₹{s.net.toLocaleString()}</div>
            <div className="text-xs text-[#6b7a8d]">Net Pay</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#1a2332]">{salaries[selected].month} - Pay Slip</h3>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#e8ecf0] rounded-lg text-xs text-[#6b7a8d] hover:text-[#1976D2] hover:border-[#1976D2] transition-colors"><Download size={12} />PDF</button>
          </div>
          <div className="space-y-2.5">
            {breakdown.map((b, i) => (
              <div key={i} className={`flex justify-between py-2 border-b border-[#EEF2F7] last:border-0 ${b.type === "deduction" ? "text-[#D32F2F]" : "text-[#1a2332]"}`}>
                <span className="text-sm">{b.label}</span>
                <span className="text-sm font-medium">{b.amount < 0 ? "-" : "+"}₹{Math.abs(b.amount).toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between py-3 border-t-2 border-[#1976D2] mt-2">
              <span className="font-bold text-[#1a2332]">Net Pay</span>
              <span className="font-bold text-[#1976D2] text-lg">₹{salaries[selected].net.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
          <h3 className="font-semibold text-[#1a2332] mb-4">Salary Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, ""]} />
              <Legend iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[{ l: "Gross Pay", v: `₹${salaries[selected].gross.toLocaleString()}`, c: "text-[#1976D2]" }, { l: "Deductions", v: `₹${salaries[selected].deductions.toLocaleString()}`, c: "text-[#D32F2F]" }, { l: "Net Pay", v: `₹${salaries[selected].net.toLocaleString()}`, c: "text-[#2E7D32]" }].map((s, i) => (
              <div key={i} className="bg-[#F5F7FA] rounded-lg p-3 text-center">
                <div className={`font-bold ${s.c}`}>{s.v}</div>
                <div className="text-[10px] text-[#6b7a8d]">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Settings ─────────────────────────────────────────────────────────
function EmpSettings() {
  const [theme, setTheme] = useState("light");
  const [notifs, setNotifs] = useState({ leave: true, attendance: true, tasks: false, salary: true });

  return (
    <div className="space-y-5 max-w-2xl">
      <h2 className="font-semibold text-[#1a2332]">Settings</h2>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
        <h3 className="font-semibold text-[#1a2332] mb-4">Theme Preferences</h3>
        <div className="flex gap-3">
          {["light", "dark", "system"].map(t => (
            <button key={t} onClick={() => setTheme(t)} className={`flex-1 py-3 rounded-xl border-2 capitalize text-sm transition-all ${theme === t ? "border-[#1976D2] bg-blue-50 text-[#1976D2]" : "border-[#e8ecf0] text-[#6b7a8d] hover:border-[#1976D2]/40"}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
        <h3 className="font-semibold text-[#1a2332] mb-4">Notification Settings</h3>
        <div className="space-y-4">
          {([["leave", "Leave Status Updates"], ["attendance", "Attendance Reminders"], ["tasks", "Task Deadlines"], ["salary", "Salary Credit Alerts"]] as const).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between py-2 border-b border-[#EEF2F7] last:border-0">
              <span className="text-sm text-[#1a2332]">{label}</span>
              <button onClick={() => setNotifs(p => ({ ...p, [key]: !p[key] }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifs[key] ? "bg-[#1976D2]" : "bg-gray-200"}`}>
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${notifs[key] ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl border border-[#e8ecf0] shadow-sm p-5">
        <h3 className="font-semibold text-[#1a2332] mb-4">Security Settings</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-[#EEF2F7]">
            <div><div className="text-sm font-medium text-[#1a2332]">Two-Factor Authentication</div><div className="text-xs text-[#6b7a8d]">Add extra security to your account</div></div>
            <button className="px-3 py-1.5 border border-[#1976D2] text-[#1976D2] text-xs rounded-lg hover:bg-blue-50 transition-colors">Enable</button>
          </div>
          <div className="flex justify-between items-center py-2">
            <div><div className="text-sm font-medium text-[#1a2332]">Active Sessions</div><div className="text-xs text-[#6b7a8d]">1 active session</div></div>
            <button className="px-3 py-1.5 border border-[#D32F2F] text-[#D32F2F] text-xs rounded-lg hover:bg-red-50 transition-colors">Sign Out All</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Portal ──────────────────────────────────────────────────────
type Props = { userName: string; onLogout: () => void };

export function EmployeePortal({ userName, onLogout }: Props) {
  const [section, setSection] = useState("dashboard");

  const renderSection = () => {
    switch (section) {
      case "dashboard": return <EmpDashboard onNav={setSection} />;
      case "profile": return <EmpProfile />;
      case "attendance": return <EmpAttendance />;
      case "leave": return <EmpLeave />;
      case "tasks": return <EmpTasks />;
      case "salary": return <EmpSalary />;
      case "settings": return <EmpSettings />;
      default: return <EmpDashboard onNav={setSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      <EmpSidebar active={section} onNav={setSection} onLogout={onLogout} userName={userName} />
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        <TopBar section={section} notifCount={3} />
        <main className="flex-1 p-6">{renderSection()}</main>
      </div>
    </div>
  );
}
