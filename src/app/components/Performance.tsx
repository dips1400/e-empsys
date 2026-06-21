import { useState } from "react";
import { Plus, Target, TrendingUp, Star, Award, ChevronRight } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const goals = [
  { id: 1, title: "Reduce Pending Cases by 30%", category: "Service Delivery", progress: 68, deadline: "Sep 2026", priority: "High" },
  { id: 2, title: "Complete Advanced Management Training", category: "Professional Development", progress: 45, deadline: "Aug 2026", priority: "Medium" },
  { id: 3, title: "Digitize 100% of Records", category: "Digital Transformation", progress: 82, deadline: "Dec 2026", priority: "High" },
  { id: 4, title: "Mentor 3 Junior Officers", category: "Leadership", progress: 33, deadline: "Dec 2026", priority: "Low" },
];

const kpis = [
  { name: "File Disposal Rate", value: 87, target: 90, color: "#1e40af" },
  { name: "Citizen Satisfaction", value: 82, target: 85, color: "#059669" },
  { name: "Training Completion", value: 75, target: 80, color: "#4338ca" },
  { name: "Team Performance", value: 91, target: 88, color: "#f59e0b" },
  { name: "Attendance Rate", value: 96, target: 95, color: "#7c3aed" },
];

const radarData = [
  { subject: "Leadership", score: 82 },
  { subject: "Communication", score: 78 },
  { subject: "Technical Skills", score: 90 },
  { subject: "Problem Solving", score: 85 },
  { subject: "Teamwork", score: 88 },
  { subject: "Initiative", score: 74 },
];

const promotions = [
  { name: "Rajesh Kumar", from: "Section Officer", to: "Deputy Director", dept: "Administration", status: "Approved", date: "2023-01-01" },
  { name: "Priya Sharma", from: "Asst. Accounts Officer", to: "Accounts Officer", dept: "Finance", status: "Under Review", date: "2026-04-15" },
  { name: "Deepak Singh", from: "Assistant", to: "Section Officer", dept: "Administration", status: "Pending", date: "2026-05-20" },
];

export function Performance() {
  const [tab, setTab] = useState("goals");

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground">Performance Management</h2>
          <p className="text-muted-foreground text-sm">Goals, KPIs, Reviews & Promotions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          <Plus size={14} /> Add Goal
        </button>
      </div>

      <div className="flex gap-1 bg-white border border-border rounded-xl p-1 w-fit">
        {["goals", "kpis", "reviews", "promotions"].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${tab === t ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"}`}>{t}</button>
        ))}
      </div>

      {tab === "goals" && (
        <div className="space-y-4">
          {goals.map(g => (
            <div key={g.id} className="bg-white rounded-xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Target size={15} className="text-blue-600" />
                    <span className="font-medium text-foreground">{g.title}</span>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${g.priority === "High" ? "bg-red-100 text-red-600" : g.priority === "Medium" ? "bg-amber-100 text-amber-600" : "bg-gray-100 text-gray-500"}`}>{g.priority}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{g.category} · Due {g.deadline}</div>
                </div>
                <span className="text-lg font-bold text-blue-600">{g.progress}%</span>
              </div>
              <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all" style={{ width: `${g.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "kpis" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">KPI Achievement</h3>
            <div className="space-y-5">
              {kpis.map((k, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-foreground">{k.name}</span>
                    <span className="font-medium" style={{ color: k.color }}>{k.value}% <span className="text-muted-foreground font-normal text-xs">/ {k.target}% target</span></span>
                  </div>
                  <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                    <div className="absolute h-full rounded-full" style={{ width: `${k.value}%`, background: k.color }} />
                    <div className="absolute h-full w-0.5 bg-gray-400" style={{ left: `${k.target}%` }} />
                  </div>
                  <div className="text-xs mt-1" style={{ color: k.value >= k.target ? "#059669" : "#f59e0b" }}>
                    {k.value >= k.target ? `▲ ${k.value - k.target}% above target` : `▼ ${k.target - k.value}% below target`}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Competency Radar</h3>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                <Radar name="Score" dataKey="score" stroke="#1e40af" fill="#1e40af" fillOpacity={0.25} strokeWidth={2} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {tab === "reviews" && (
        <div className="bg-white rounded-xl border border-border shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-5">Annual Performance Review 2025-26</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <div className="p-5 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl text-white mb-4">
                <div className="text-sm opacity-80 mb-1">Overall Score</div>
                <div className="text-5xl font-bold">88</div>
                <div className="text-sm opacity-80 mt-1">/ 100 · Grade A</div>
                <div className="text-xs opacity-70 mt-3">Reviewed by: S.K. Mehta, Director<br/>Date: 15 March 2026</div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Work Quality", score: 90 },
                  { label: "Punctuality", score: 95 },
                  { label: "Initiative", score: 82 },
                  { label: "Team Collaboration", score: 88 },
                  { label: "Target Achievement", score: 85 },
                ].map((r, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm text-foreground w-40">{r.label}</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${r.score}%` }} />
                    </div>
                    <span className="text-sm font-medium text-foreground w-8 text-right">{r.score}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-4">
                <div className="text-sm font-medium text-foreground mb-2">Reviewer Comments</div>
                <div className="p-4 bg-gray-50 rounded-xl border border-border text-sm text-muted-foreground leading-relaxed">
                  "Rajesh has demonstrated exceptional leadership in managing the department's digitization initiative. His ability to coordinate across multiple departments while maintaining service delivery standards is commendable. Recommended for fast-track promotion consideration."
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-foreground mb-2">Review History</div>
                <div className="space-y-2">
                  {[
                    { year: "2025-26", score: 88, grade: "A" },
                    { year: "2024-25", score: 84, grade: "A" },
                    { year: "2023-24", score: 79, grade: "B+" },
                    { year: "2022-23", score: 82, grade: "A" },
                  ].map((h, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                      <span className="text-sm text-foreground">{h.year}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${h.score}%` }} />
                        </div>
                        <span className="text-sm font-medium text-foreground">{h.score}/100</span>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{h.grade}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "promotions" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">Promotion Workflow Tracker</h3>
            </div>
            {promotions.map((p, i) => (
              <div key={i} className="p-4 border-b border-border last:border-0 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-medium text-foreground">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.dept} · Applied: {p.date}</div>
                    <div className="text-sm text-muted-foreground mt-1">{p.from} → <span className="text-blue-600 font-medium">{p.to}</span></div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    p.status === "Approved" ? "bg-emerald-100 text-emerald-700" :
                    p.status === "Under Review" ? "bg-blue-100 text-blue-700" :
                    "bg-amber-100 text-amber-700"
                  }`}>{p.status}</span>
                </div>
                {/* Workflow steps */}
                <div className="flex items-center gap-1 overflow-x-auto">
                  {["Submitted", "HR Review", "Dept. Approval", "Finance", "Final Approval", "Implemented"].map((s, si, arr) => {
                    const activeIdx = p.status === "Approved" ? 5 : p.status === "Under Review" ? 2 : 1;
                    return (
                      <>
                        <div key={s} className={`shrink-0 flex flex-col items-center`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${si <= activeIdx ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"}`}>
                            {si <= activeIdx ? "✓" : si + 1}
                          </div>
                          <div className="text-xs text-center mt-1 text-muted-foreground w-16 leading-tight">{s}</div>
                        </div>
                        {si < arr.length - 1 && <div className={`flex-1 h-0.5 ${si < activeIdx ? "bg-blue-600" : "bg-gray-200"} min-w-4`} />}
                      </>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
