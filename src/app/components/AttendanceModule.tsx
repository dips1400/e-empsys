import { useState, useEffect } from "react";
import { Play, Square, Clock, Calendar, TrendingUp, Users, AlertCircle, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const monthData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  status: [0,1,2,3,4,5,6].includes((i + 3) % 7) ? (Math.random() > 0.1 ? "present" : Math.random() > 0.5 ? "late" : "absent") : "weekend",
  hours: Math.random() > 0.1 ? (7 + Math.random() * 2).toFixed(1) : 0,
}));

const weeklyHours = [
  { week: "W1", hours: 41.5, target: 40 },
  { week: "W2", hours: 38.2, target: 40 },
  { week: "W3", hours: 43.1, target: 40 },
  { week: "W4", hours: 39.8, target: 40 },
];

const statusColor: Record<string, string> = {
  present: "bg-emerald-500",
  late: "bg-amber-400",
  absent: "bg-red-400",
  weekend: "bg-gray-100",
};

const statusLabel: Record<string, string> = {
  present: "P",
  late: "L",
  absent: "A",
  weekend: "",
};

export function AttendanceModule() {
  const [punched, setPunched] = useState(false);
  const [punchTime, setPunchTime] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!punched) return;
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, [punched]);

  const formatElapsed = (s: number) => {
    const h = Math.floor(s / 3600).toString().padStart(2, "0");
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  const handlePunchIn = () => {
    const t = currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    setPunchTime(t);
    setPunched(true);
    setElapsed(0);
  };

  const handlePunchOut = () => {
    setPunched(false);
  };

  const stats = [
    { label: "Present Days", value: "18", icon: <CheckCircle size={16} />, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Absent Days", value: "2", icon: <AlertCircle size={16} />, color: "text-red-600", bg: "bg-red-50" },
    { label: "Late Arrivals", value: "3", icon: <Clock size={16} />, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "OT Hours", value: "12h", icon: <TrendingUp size={16} />, color: "text-blue-600", bg: "bg-blue-50" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground">Attendance Management</h2>
          <p className="text-muted-foreground text-sm">June 2026 · Track your daily attendance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Punch Card */}
        <div className="lg:col-span-1 bg-white rounded-xl border border-border shadow-sm p-6 flex flex-col items-center">
          <div className="text-5xl font-mono font-bold text-foreground tracking-wider mb-1">
            {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </div>
          <div className="text-muted-foreground text-sm mb-6">
            {currentTime.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </div>

          {punched && (
            <div className="w-full bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-5 text-center">
              <div className="text-xs text-emerald-600 font-medium">Session Duration</div>
              <div className="text-3xl font-mono font-bold text-emerald-700 mt-1">{formatElapsed(elapsed)}</div>
              <div className="text-xs text-muted-foreground mt-1">Punched in at {punchTime}</div>
            </div>
          )}

          <div className="flex flex-col gap-3 w-full">
            <button
              onClick={handlePunchIn}
              disabled={punched}
              className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all ${
                punched ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-200 active:scale-98"
              }`}
            >
              <Play size={20} fill={punched ? "none" : "white"} /> Punch In
            </button>
            <button
              onClick={handlePunchOut}
              disabled={!punched}
              className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all ${
                !punched ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-200 active:scale-98"
              }`}
            >
              <Square size={20} fill={!punched ? "none" : "white"} /> Punch Out
            </button>
          </div>

          <div className="w-full mt-5 space-y-2">
            {[
              { label: "Status", value: punched ? "● Present" : "○ Not Punched", color: punched ? "text-emerald-600" : "text-gray-400" },
              { label: "Last Punch", value: punchTime || "--:-- AM" },
              { label: "Location", value: "Central Secretariat" },
              { label: "Shift", value: "General (9AM – 5:30PM)" },
            ].map((r, i) => (
              <div key={i} className="flex justify-between text-sm py-2 border-b border-border/50 last:border-0">
                <span className="text-muted-foreground">{r.label}</span>
                <span className={`font-medium ${r.color || "text-foreground"}`}>{r.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats + Calendar */}
        <div className="lg:col-span-2 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((s, i) => (
              <div key={i} className="bg-white rounded-xl border border-border p-4 flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg ${s.bg} ${s.color} flex items-center justify-center`}>{s.icon}</div>
                <div>
                  <div className="text-xl font-bold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Weekly Hours */}
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Weekly Hours</h3>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={weeklyHours} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 50]} />
                <Tooltip />
                <Bar dataKey="hours" name="Actual Hours" radius={[5, 5, 0, 0]}>
                  {weeklyHours.map((d, i) => (
                    <Cell key={i} fill={d.hours >= d.target ? "#059669" : "#f59e0b"} />
                  ))}
                </Bar>
                <Bar dataKey="target" name="Target" fill="none" strokeDasharray="3 3" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Attendance Calendar */}
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">June 2026 Calendar</h3>
              <div className="flex items-center gap-3 text-xs">
                {[["bg-emerald-500", "Present"], ["bg-amber-400", "Late"], ["bg-red-400", "Absent"], ["bg-gray-100", "Weekend"]].map(([c, l]) => (
                  <span key={l} className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-sm ${c}`} />
                    <span className="text-muted-foreground">{l}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => (
                <div key={d} className="text-xs font-medium text-muted-foreground py-1">{d}</div>
              ))}
              {/* Offset */}
              {[0,1].map(i => <div key={i} />)}
              {monthData.map((d) => (
                <div key={d.day} className={`relative rounded-lg p-1.5 text-xs font-medium cursor-pointer transition-transform hover:scale-110 ${
                  d.status === "weekend" ? "bg-gray-100 text-gray-300" :
                  d.status === "present" ? "bg-emerald-100 text-emerald-700" :
                  d.status === "late" ? "bg-amber-100 text-amber-700" :
                  "bg-red-100 text-red-700"
                }`}>
                  {d.day}
                  {d.status !== "weekend" && (
                    <div className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${statusColor[d.status]}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
