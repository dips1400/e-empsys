import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";
import { Download, TrendingUp, Users, Award, Activity } from "lucide-react";

const ageData = [
  { range: "20-25", count: 420 }, { range: "26-30", count: 1850 }, { range: "31-35", count: 2340 },
  { range: "36-40", count: 2100 }, { range: "41-45", count: 1980 }, { range: "46-50", count: 1540 },
  { range: "51-55", count: 1220 }, { range: "56-60", count: 800 },
];

const genderData = [
  { name: "Male", value: 7450, color: "#1e40af" },
  { name: "Female", value: 4650, color: "#4338ca" },
  { name: "Other", value: 350, color: "#059669" },
];

const deptStrength = [
  { dept: "Education", strength: 445, target: 500 },
  { dept: "Health", strength: 412, target: 450 },
  { dept: "Admin", strength: 320, target: 300 },
  { dept: "Finance", strength: 248, target: 280 },
  { dept: "Public Works", strength: 290, target: 320 },
  { dept: "IT", strength: 185, target: 200 },
];

const attendanceTrend = [
  { month: "Jan", rate: 94.2 }, { month: "Feb", rate: 95.8 }, { month: "Mar", rate: 93.1 },
  { month: "Apr", rate: 96.4 }, { month: "May", rate: 97.2 }, { month: "Jun", rate: 95.1 },
];

const kpiRadar = [
  { metric: "Attendance", score: 95 }, { metric: "Performance", score: 82 },
  { metric: "Training", score: 78 }, { metric: "Productivity", score: 87 },
  { metric: "Satisfaction", score: 74 }, { metric: "Retention", score: 91 },
];

const topPerformers = [
  { name: "Dr. Amit Verma", dept: "Health", score: 96, rank: 1 },
  { name: "Rajesh Kumar", dept: "Administration", score: 94, rank: 2 },
  { name: "Meera Krishnan", dept: "IT", score: 92, rank: 3 },
  { name: "Suresh Reddy", dept: "Public Works", score: 91, rank: 4 },
  { name: "Priya Sharma", dept: "Finance", score: 89, rank: 5 },
];

const tabs = ["Workforce", "Attendance", "Performance", "Training"];

export function ReportsAnalytics() {
  const [activeTab, setActiveTab] = useState("Workforce");

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground">Reports & Analytics</h2>
          <p className="text-muted-foreground text-sm">Executive dashboards · June 2026</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
          <Download size={14} /> Export Report
        </button>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Workforce", value: "12,450", sub: "+234 this year", icon: <Users size={18} />, color: "bg-blue-600" },
          { label: "Avg Attendance", value: "95.3%", sub: "+1.2% vs last month", icon: <Activity size={18} />, color: "bg-emerald-600" },
          { label: "Avg Perf Score", value: "84/100", sub: "Team average", icon: <TrendingUp size={18} />, color: "bg-indigo-600" },
          { label: "Training Completion", value: "82%", sub: "Annual target 90%", icon: <Award size={18} />, color: "bg-amber-600" },
        ].map((k, i) => (
          <div key={i} className="bg-white rounded-xl border border-border shadow-sm p-4">
            <div className={`w-9 h-9 rounded-lg ${k.color} text-white flex items-center justify-center mb-3`}>{k.icon}</div>
            <div className="text-2xl font-bold text-foreground">{k.value}</div>
            <div className="text-sm text-muted-foreground">{k.label}</div>
            <div className="text-xs text-emerald-600 mt-0.5">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white border border-border rounded-xl p-1 w-fit">
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} className={`px-4 py-2 rounded-lg text-sm transition-all ${activeTab === t ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"}`}>{t}</button>
        ))}
      </div>

      {activeTab === "Workforce" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Age Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={ageData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" name="Employees" fill="#1e40af" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Gender Ratio</h3>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width="55%" height={220}>
                <PieChart>
                  <Pie data={genderData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value">
                    {genderData.map((g, i) => <Cell key={i} fill={g.color} />)}
                  </Pie>
                  <Tooltip formatter={(v: number) => [v.toLocaleString(), ""]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-4">
                {genderData.map((g, i) => (
                  <div key={i}>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 rounded-full" style={{ background: g.color }} />
                      <span className="text-sm text-foreground">{g.name}</span>
                    </div>
                    <div className="text-xl font-bold text-foreground">{g.value.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">{Math.round((g.value / 12450) * 100)}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border shadow-sm p-5 lg:col-span-2">
            <h3 className="font-semibold text-foreground mb-4">Department Strength vs Target</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={deptStrength} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="dept" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend iconSize={10} />
                <Bar dataKey="strength" name="Current" fill="#1e40af" radius={[3, 3, 0, 0]} />
                <Bar dataKey="target" name="Target" fill="#e2e8f0" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === "Attendance" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Monthly Attendance Rate (%)</h3>
            <ResponsiveContainer width="100%" height={230}>
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis domain={[90, 100]} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => [`${v}%`, "Rate"]} />
                <Line type="monotone" dataKey="rate" stroke="#1e40af" strokeWidth={2.5} dot={{ fill: "#1e40af", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Today's Attendance Breakdown</h3>
            <div className="space-y-3">
              {[
                { label: "Present", count: 11832, pct: 95.1, color: "bg-emerald-500" },
                { label: "On Leave", count: 284, pct: 2.3, color: "bg-amber-500" },
                { label: "Absent", count: 186, pct: 1.5, color: "bg-red-500" },
                { label: "Work From Home", count: 148, pct: 1.1, color: "bg-blue-500" },
              ].map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground">{s.label}</span>
                    <span className="text-muted-foreground">{s.count.toLocaleString()} ({s.pct}%)</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 p-4 bg-blue-50 rounded-xl">
              <div className="text-sm font-medium text-blue-700">Punctuality Score</div>
              <div className="text-3xl font-bold text-blue-800 mt-1">91.4%</div>
              <div className="text-xs text-blue-600 mt-1">Employees who arrived on time today</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Performance" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Performance Radar</h3>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={kpiRadar}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <Radar name="Score" dataKey="score" stroke="#1e40af" fill="#1e40af" fillOpacity={0.2} strokeWidth={2} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Top Performers – June 2026</h3>
            <div className="space-y-3">
              {topPerformers.map((p, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    p.rank === 1 ? "bg-yellow-100 text-yellow-700" :
                    p.rank === 2 ? "bg-gray-200 text-gray-700" :
                    p.rank === 3 ? "bg-orange-100 text-orange-700" :
                    "bg-blue-50 text-blue-600"
                  }`}>{p.rank}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.dept}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600">{p.score}</div>
                    <div className="text-xs text-muted-foreground">/ 100</div>
                  </div>
                  <div className="w-20">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${p.score}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Training" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Training Completion by Department</h3>
            <div className="space-y-4">
              {[
                { dept: "IT", pct: 94, color: "bg-blue-500" },
                { dept: "Finance", pct: 88, color: "bg-indigo-500" },
                { dept: "Administration", pct: 85, color: "bg-purple-500" },
                { dept: "Health", pct: 79, color: "bg-emerald-500" },
                { dept: "Public Works", pct: 72, color: "bg-amber-500" },
                { dept: "Education", pct: 68, color: "bg-red-500" },
              ].map((d, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground">{d.dept}</span>
                    <span className="font-medium text-foreground">{d.pct}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full ${d.color} rounded-full transition-all`} style={{ width: `${d.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Training Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Programs Active", value: "24", color: "text-blue-600" },
                { label: "Employees Enrolled", value: "3,842", color: "text-indigo-600" },
                { label: "Completed This Month", value: "684", color: "text-emerald-600" },
                { label: "Certifications Issued", value: "212", color: "text-amber-600" },
              ].map((s, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4">
                  <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <div className="text-sm font-medium text-indigo-700">Annual Training Target</div>
              <div className="flex items-end gap-2 mt-1">
                <div className="text-3xl font-bold text-indigo-800">82%</div>
                <div className="text-sm text-indigo-600 mb-1">of 90% target</div>
              </div>
              <div className="h-2 bg-indigo-100 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: "82%" }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
