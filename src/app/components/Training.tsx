import { useState } from "react";
import { GraduationCap, Award, CheckCircle, Clock, BookOpen, Star, ChevronRight } from "lucide-react";

const programs = [
  { id: 1, name: "Advanced Public Administration", type: "Mandatory", provider: "LBSNAA", duration: "5 days", status: "Enrolled", progress: 60, deadline: "Jul 30", seats: 30 },
  { id: 2, name: "Digital Governance & e-Procurement", type: "Elective", provider: "NIC India", duration: "3 days", status: "Completed", progress: 100, deadline: "Apr 20", seats: 25 },
  { id: 3, name: "RTI Act & Transparency Norms", type: "Mandatory", provider: "DoPT", duration: "2 days", status: "Not Started", progress: 0, deadline: "Sep 15", seats: 50 },
  { id: 4, name: "Financial Management for Officers", type: "Elective", provider: "NIPFP", duration: "4 days", status: "Enrolled", progress: 30, deadline: "Aug 10", seats: 20 },
  { id: 5, name: "Leadership & Team Building", type: "Elective", provider: "ISTM", duration: "3 days", status: "Completed", progress: 100, deadline: "Mar 05", seats: 15 },
];

const certifications = [
  { name: "Advanced Public Admin", issued: "Sep 2019", expiry: "Never", issuer: "LBSNAA", id: "LBSNAA-2019-4521" },
  { name: "Digital Governance", issued: "Apr 2026", expiry: "Apr 2029", issuer: "NIC India", id: "NIC-2026-0892" },
  { name: "Leadership Excellence", issued: "Mar 2026", expiry: "Mar 2028", issuer: "ISTM", id: "ISTM-2026-1231" },
];

const skillMatrix = [
  { skill: "Government Policy & Law", rating: 4.5 },
  { skill: "Digital Tools & HRMS", rating: 3.8 },
  { skill: "Financial Management", rating: 3.2 },
  { skill: "Project Management", rating: 4.0 },
  { skill: "Communication", rating: 4.8 },
  { skill: "Data Analysis", rating: 3.5 },
];

const statusColor: Record<string, string> = {
  Enrolled: "bg-blue-100 text-blue-700",
  Completed: "bg-emerald-100 text-emerald-700",
  "Not Started": "bg-gray-100 text-gray-600",
};

export function Training() {
  const [tab, setTab] = useState("programs");
  const [enrolledId, setEnrolledId] = useState<number | null>(null);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-foreground">Training & Development</h2>
        <p className="text-muted-foreground text-sm">Programs, Certifications & Skill Matrix</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Trainings Completed", value: "7", icon: <CheckCircle size={16} />, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Currently Enrolled", value: "2", icon: <BookOpen size={16} />, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Certifications", value: "3", icon: <Award size={16} />, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Hours Trained", value: "142h", icon: <Clock size={16} />, color: "text-purple-600", bg: "bg-purple-50" },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-xl border border-border shadow-sm p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${s.bg} ${s.color} flex items-center justify-center`}>{s.icon}</div>
            <div>
              <div className="text-xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-1 bg-white border border-border rounded-xl p-1 w-fit">
        {["programs", "certifications", "skill matrix"].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${tab === t ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"}`}>{t}</button>
        ))}
      </div>

      {tab === "programs" && (
        <div className="space-y-3">
          {programs.map(p => (
            <div key={p.id} className="bg-white rounded-xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <GraduationCap size={15} className="text-blue-600 shrink-0" />
                    <span className="font-medium text-foreground">{p.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${p.type === "Mandatory" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"}`}>{p.type}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[p.status]}`}>{p.status}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{p.provider} · {p.duration} · Deadline: {p.deadline} · {p.seats} seats</div>
                </div>
                {p.status === "Not Started" && (
                  <button
                    onClick={() => setEnrolledId(p.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors shrink-0 ml-3 ${enrolledId === p.id ? "bg-emerald-100 text-emerald-700" : "bg-blue-600 text-white hover:bg-blue-700"}`}
                  >
                    {enrolledId === p.id ? "✓ Enrolled!" : "Enroll Now"}
                  </button>
                )}
              </div>
              {p.progress > 0 && (
                <div>
                  <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                    <span>Progress</span>
                    <span>{p.progress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${p.progress === 100 ? "bg-emerald-500" : "bg-blue-500"}`} style={{ width: `${p.progress}%` }} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "certifications" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {certifications.map((c, i) => (
            <div key={i} className="bg-white rounded-xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shrink-0">
                  <Award size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-foreground">{c.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">Issued by: {c.issuer}</div>
                  <div className="text-xs text-muted-foreground">ID: {c.id}</div>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="text-xs"><span className="text-muted-foreground">Issued: </span><span className="text-foreground">{c.issued}</span></div>
                    <div className="text-xs"><span className="text-muted-foreground">Valid: </span><span className={c.expiry === "Never" ? "text-emerald-600" : "text-foreground"}>{c.expiry}</span></div>
                  </div>
                </div>
                <button className="text-xs text-blue-600 hover:underline">Download</button>
              </div>
            </div>
          ))}
          <div className="border-2 border-dashed border-border rounded-xl p-5 flex flex-col items-center justify-center text-center text-muted-foreground cursor-pointer hover:border-blue-400 transition-colors">
            <Award size={24} className="mb-2 opacity-40" />
            <div className="text-sm">Upload New Certificate</div>
          </div>
        </div>
      )}

      {tab === "skill matrix" && (
        <div className="bg-white rounded-xl border border-border shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-5">Skill Proficiency Matrix</h3>
          <div className="space-y-5">
            {skillMatrix.map((s, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-foreground">{s.skill}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(r => (
                      <Star key={r} size={14} className={r <= Math.round(s.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"} />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">{s.rating}/5</span>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full" style={{ width: `${(s.rating / 5) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="text-sm font-medium text-blue-700">Skill Gap Analysis</div>
            <div className="text-xs text-blue-600 mt-1">Financial Management and Data Analysis are below the recommended proficiency level (4.0). Recommended trainings have been automatically suggested.</div>
          </div>
        </div>
      )}
    </div>
  );
}
