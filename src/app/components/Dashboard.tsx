import { useState, useEffect } from "react";
import {
  Users, Clock, TrendingUp, ArrowRightLeft, Award, Briefcase,
  CheckCircle, AlertCircle, Timer, FileText, Calendar, Activity,
  ChevronRight, Play, Square, Star
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const attendanceTrend = [
  { day: "Mon", present: 1842, absent: 58 },
  { day: "Tue", present: 1876, absent: 24 },
  { day: "Wed", present: 1831, absent: 69 },
  { day: "Thu", present: 1895, absent: 5 },
  { day: "Fri", present: 1858, absent: 42 },
];

const leaveTrend = [
  { month: "Jan", casual: 42, sick: 28, earned: 15 },
  { month: "Feb", casual: 38, sick: 45, earned: 12 },
  { month: "Mar", casual: 55, sick: 31, earned: 22 },
  { month: "Apr", casual: 49, sick: 24, earned: 18 },
  { month: "May", casual: 61, sick: 19, earned: 25 },
  { month: "Jun", casual: 44, sick: 33, earned: 16 },
];

const deptDist = [
  { name: "Admin", value: 320, color: "#1e40af" },
  { name: "Finance", value: 248, color: "#4338ca" },
  { name: "IT", value: 185, color: "#059669" },
  { name: "Health", value: 412, color: "#f59e0b" },
  { name: "Public Works", value: 290, color: "#dc2626" },
  { name: "Education", value: 445, color: "#7c3aed" },
];

const kpiCards = [
  { label: "Total Employees", value: "12,450", icon: <Users size={20} />, color: "text-blue-600", bg: "bg-blue-50", change: "+24 this month" },
  { label: "Present Today", value: "11,832", icon: <CheckCircle size={20} />, color: "text-emerald-600", bg: "bg-emerald-50", change: "95.1% attendance" },
  { label: "On Leave", value: "284", icon: <Calendar size={20} />, color: "text-amber-600", bg: "bg-amber-50", change: "12 pending approval" },
  { label: "New Joinees", value: "34", icon: <Award size={20} />, color: "text-indigo-600", bg: "bg-indigo-50", change: "This month" },
  { label: "Transfers", value: "18", icon: <ArrowRightLeft size={20} />, color: "text-purple-600", bg: "bg-purple-50", change: "5 pending" },
  { label: "Promotions", value: "7", icon: <TrendingUp size={20} />, color: "text-emerald-600", bg: "bg-emerald-50", change: "This quarter" },
  { label: "Vacancies", value: "56", icon: <Briefcase size={20} />, color: "text-red-600", bg: "bg-red-50", change: "14 in recruitment" },
  { label: "Training %", value: "82%", icon: <Activity size={20} />, color: "text-blue-600", bg: "bg-blue-50", change: "Completion rate" },
];

const tasks = [
  { id: 1, label: "Review pending leave applications", priority: "High", due: "Today", done: false },
  { id: 2, label: "Approve transfer request – R. Sharma", priority: "High", due: "Today", done: false },
  { id: 3, label: "Update employee records Q2", priority: "Medium", due: "Jun 18", done: true },
  { id: 4, label: "Training schedule for new batch", priority: "Medium", due: "Jun 20", done: false },
  { id: 5, label: "Generate monthly attendance report", priority: "Low", due: "Jun 30", done: true },
];

const activities = [
  { time: "09:15", label: "File Review – Policy Updates", cat: "Administrative", progress: 65 },
  { time: "10:30", label: "Citizen Requests Processing", cat: "Public Service", progress: 40 },
  { time: "14:00", label: "Department Budget Meeting", cat: "Meeting", progress: 0 },
  { time: "16:00", label: "Training Session – HRMS", cat: "Training", progress: 100 },
];

type Props = { onNavigate: (id: string) => void };

export function Dashboard({ onNavigate }: Props) {
  const [punched, setPunched] = useState(false);
  const [punchTime, setPunchTime] = useState<string | null>("09:02 AM");
  const [elapsed, setElapsed] = useState(0);
  const [taskItems, setTaskItems] = useState(tasks);

  useEffect(() => {
    if (!punched) return;
    const interval = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(interval);
  }, [punched]);

  const formatElapsed = (s: number) => {
    const h = Math.floor(s / 3600).toString().padStart(2, "0");
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${h}h ${m}m ${sec}s`;
  };

  const now = new Date();
  const greeting = now.getHours() < 12 ? "Good Morning" : now.getHours() < 17 ? "Good Afternoon" : "Good Evening";
  const dateStr = now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const toggleTask = (id: number) => setTaskItems(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#1e40af] to-[#4338ca] rounded-2xl p-6 text-white flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center text-2xl font-bold">SW</div>
          <div>
            <div className="text-blue-200 text-sm">{dateStr}</div>
            <h1 className="text-2xl font-semibold mt-0.5">{greeting}, Sarah Williams</h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-blue-200 text-sm">HR Officer · Department of Administration</span>
              <span className="bg-emerald-500 text-white text-xs px-2.5 py-0.5 rounded-full">● Present</span>
            </div>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold">{taskItems.filter(t => !t.done).length}</div>
            <div className="text-blue-200 text-xs">Pending Tasks</div>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="text-center">
            <div className="text-3xl font-bold">12</div>
            <div className="text-blue-200 text-xs">Approvals Needed</div>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div className="text-center">
            <div className="text-3xl font-bold">4</div>
            <div className="text-blue-200 text-xs">Notifications</div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((k, i) => (
          <div key={i} className="bg-white rounded-xl p-4 border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate("dashboard")}>
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${k.bg} ${k.color} flex items-center justify-center`}>{k.icon}</div>
              <ChevronRight size={14} className="text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold text-foreground">{k.value}</div>
            <div className="text-muted-foreground text-xs mt-0.5">{k.label}</div>
            <div className={`text-xs mt-1 ${k.color}`}>{k.change}</div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Card */}
        <div className="bg-white rounded-xl border border-border shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Clock size={16} className="text-blue-600" /> Today's Attendance
          </h3>
          <div className="text-center mb-5">
            <div className={`text-4xl font-bold tracking-wide ${punched ? "text-emerald-600" : "text-slate-400"}`}>
              {punched ? formatElapsed(elapsed + 31320) : "00h 00m 00s"}
            </div>
            <div className="text-muted-foreground text-sm mt-1">
              {punched ? `Punched in at ${punchTime}` : "Not yet punched in"}
            </div>
          </div>
          <div className="flex gap-3 mb-5">
            <button
              onClick={() => { setPunched(true); setPunchTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })); }}
              disabled={punched}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm transition-all ${
                punched ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-emerald-500 hover:bg-emerald-600 text-white"
              }`}
            >
              <Play size={15} /> Punch In
            </button>
            <button
              onClick={() => { setPunched(false); setElapsed(0); }}
              disabled={!punched}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-sm transition-all ${
                !punched ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-red-500 hover:bg-red-600 text-white"
              }`}
            >
              <Square size={15} /> Punch Out
            </button>
          </div>
          {/* Weekly mini chart */}
          <div className="mt-2">
            <div className="text-xs text-muted-foreground mb-2">This Week</div>
            <ResponsiveContainer width="100%" height={60}>
              <BarChart data={attendanceTrend} barSize={20}>
                <Bar dataKey="present" fill="#1e40af" radius={[3, 3, 0, 0]} />
                <Tooltip contentStyle={{ fontSize: 11 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Leave Summary */}
        <div className="bg-white rounded-xl border border-border shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Calendar size={16} className="text-indigo-600" /> Leave Balance
          </h3>
          {[
            { label: "Casual Leave", used: 4, total: 12, color: "bg-blue-500" },
            { label: "Sick Leave", used: 2, total: 10, color: "bg-amber-500" },
            { label: "Earned Leave", used: 8, total: 30, color: "bg-emerald-500" },
            { label: "Compensatory", used: 1, total: 5, color: "bg-purple-500" },
          ].map((l, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-foreground">{l.label}</span>
                <span className="text-muted-foreground">{l.total - l.used} / {l.total} days</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className={`h-full ${l.color} rounded-full transition-all`} style={{ width: `${(l.used / l.total) * 100}%` }} />
              </div>
            </div>
          ))}
          <button onClick={() => onNavigate("apply-leave")} className="w-full mt-2 py-2.5 rounded-lg bg-indigo-50 text-indigo-700 text-sm font-medium hover:bg-indigo-100 transition-colors">
            Apply for Leave
          </button>
        </div>

        {/* Tasks Widget */}
        <div className="bg-white rounded-xl border border-border shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle size={16} className="text-emerald-600" /> My Tasks
            <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{taskItems.filter(t => !t.done).length} pending</span>
          </h3>
          <div className="space-y-2.5">
            {taskItems.map(task => (
              <div key={task.id} className={`flex items-start gap-3 p-2.5 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${task.done ? "opacity-60" : ""}`} onClick={() => toggleTask(task.id)}>
                <div className={`mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${task.done ? "bg-emerald-500 border-emerald-500" : "border-gray-300"}`}>
                  {task.done && <CheckCircle size={10} className="text-white" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm ${task.done ? "line-through text-muted-foreground" : "text-foreground"}`}>{task.label}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-xs px-1.5 py-0.5 rounded ${task.priority === "High" ? "bg-red-100 text-red-600" : task.priority === "Medium" ? "bg-amber-100 text-amber-600" : "bg-gray-100 text-gray-500"}`}>{task.priority}</span>
                    <span className="text-xs text-muted-foreground">{task.due}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trend */}
        <div className="bg-white rounded-xl border border-border shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-4">Leave Trends (6 Months)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={leaveTrend}>
              <defs>
                <linearGradient id="casual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1e40af" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1e40af" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend iconSize={10} />
              <Area type="monotone" dataKey="casual" name="Casual" stroke="#1e40af" fill="url(#casual)" strokeWidth={2} />
              <Area type="monotone" dataKey="sick" name="Sick" stroke="#f59e0b" fill="none" strokeWidth={2} strokeDasharray="4 2" />
              <Area type="monotone" dataKey="earned" name="Earned" stroke="#059669" fill="none" strokeWidth={2} strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Dept Distribution */}
        <div className="bg-white rounded-xl border border-border shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-4">Department Distribution</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={deptDist} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value">
                  {deptDist.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {deptDist.map((d, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-xs text-muted-foreground flex-1">{d.name}</span>
                  <span className="text-xs font-medium text-foreground">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Daily Activities */}
      <div className="bg-white rounded-xl border border-border shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Activity size={16} className="text-blue-600" /> Today's Activities
          </h3>
          <button onClick={() => onNavigate("work-log")} className="text-sm text-blue-600 hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {activities.map((a, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-gray-50 transition-colors">
              <div className="text-xs text-muted-foreground w-12 shrink-0">{a.time}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground truncate">{a.label}</div>
                <div className="text-xs text-muted-foreground">{a.cat}</div>
              </div>
              <div className="w-20">
                <div className="flex justify-between text-xs mb-1">
                  <span className={a.progress === 100 ? "text-emerald-600" : a.progress === 0 ? "text-gray-400" : "text-blue-600"}>
                    {a.progress === 100 ? "Done" : a.progress === 0 ? "Upcoming" : `${a.progress}%`}
                  </span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${a.progress === 100 ? "bg-emerald-500" : a.progress === 0 ? "bg-gray-300" : "bg-blue-500"}`}
                    style={{ width: `${a.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
