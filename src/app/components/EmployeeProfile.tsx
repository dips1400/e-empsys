import { useState } from "react";
import { Mail, Phone, MapPin, Calendar, Award, ArrowRightLeft, BookOpen, Star, Edit2, Download } from "lucide-react";

const timeline = [
  { year: "2013", event: "Joined Service", detail: "Appointed as Junior Engineer, Dept. of Public Works", type: "join", color: "bg-emerald-500" },
  { year: "2015", event: "Transfer", detail: "Transferred to Dept. of Administration, New Delhi", type: "transfer", color: "bg-amber-500" },
  { year: "2017", event: "Promotion", detail: "Promoted to Section Officer (Grade B)", type: "promotion", color: "bg-blue-500" },
  { year: "2019", event: "Training", detail: "Completed Advanced Public Admin course, LBSNAA", type: "training", color: "bg-purple-500" },
  { year: "2021", event: "Award", detail: "Excellence in Public Service Award – Ministry of Personnel", type: "award", color: "bg-amber-500" },
  { year: "2023", event: "Promotion", detail: "Promoted to Deputy Section Officer (Grade A)", type: "promotion", color: "bg-blue-500" },
];

const serviceBook = [
  { date: "2013-06-01", event: "Appointment", detail: "Initial appointment as Jr. Engineer", authority: "DPC Order #123/2013" },
  { date: "2015-01-15", event: "Transfer", detail: "Transfer to Admin Dept.", authority: "Transfer Order #45/2015" },
  { date: "2017-04-01", event: "Promotion", detail: "Promoted to Section Officer", authority: "DPC Order #89/2017" },
  { date: "2019-08-20", event: "Training", detail: "LBSNAA Advanced Course", authority: "Training Deputation #12/2019" },
  { date: "2021-08-15", event: "Award", detail: "Excellence Award", authority: "Ministry Order #200/2021" },
  { date: "2023-01-01", event: "Pay Revision", detail: "7th Pay Commission revision", authority: "Finance Dept. Order #5/2023" },
];

export function EmployeeProfile() {
  const [activeTab, setActiveTab] = useState("overview");
  const tabs = ["overview", "timeline", "service book", "documents"];

  return (
    <div className="space-y-5">
      {/* Profile Header */}
      <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-[#1e40af] to-[#4338ca] h-28 relative">
          <div className="absolute -bottom-10 left-6 w-20 h-20 rounded-xl bg-white border-4 border-white shadow-md flex items-center justify-center">
            <div className="w-full h-full rounded-lg bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-bold text-xl">RK</div>
          </div>
          <div className="absolute top-3 right-4 flex gap-2">
            <button className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white text-xs rounded-lg flex items-center gap-1 transition-colors">
              <Edit2 size={12} /> Edit Profile
            </button>
            <button className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white text-xs rounded-lg flex items-center gap-1 transition-colors">
              <Download size={12} /> Download
            </button>
          </div>
        </div>
        <div className="pt-12 px-6 pb-5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-foreground">Rajesh Kumar</h2>
              <p className="text-muted-foreground text-sm">Deputy Director · Grade A · Employee ID: GOV-001</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="flex items-center gap-1 text-sm text-muted-foreground"><Mail size={13} /> r.kumar@gov.in</span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground"><Phone size={13} /> +91-9812345678</span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin size={13} /> New Delhi</span>
              </div>
            </div>
            <span className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1.5 rounded-full font-medium">● Active</span>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-5 border-b border-border">
            {tabs.map(t => (
              <button key={t} onClick={() => setActiveTab(t)} className={`px-4 py-2 text-sm capitalize transition-colors border-b-2 -mb-px ${activeTab === t ? "border-blue-600 text-blue-600 font-medium" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Personal Info */}
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Personal Information</h3>
            <div className="space-y-3">
              {[
                { label: "Full Name", value: "Rajesh Kumar" },
                { label: "Date of Birth", value: "14 August 1985" },
                { label: "Gender", value: "Male" },
                { label: "Nationality", value: "Indian" },
                { label: "PAN Number", value: "ABCPK1234D" },
                { label: "Aadhar No.", value: "XXXX-XXXX-5678" },
                { label: "Address", value: "45, Sector 12, Noida, UP - 201301" },
                { label: "Emergency Contact", value: "Sunita Kumar · +91-9898989898" },
              ].map((f, i) => (
                <div key={i} className="flex items-start justify-between py-2 border-b border-border/50 last:border-0">
                  <span className="text-xs text-muted-foreground w-36 shrink-0">{f.label}</span>
                  <span className="text-sm text-foreground text-right">{f.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Service Info */}
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Service Information</h3>
            <div className="space-y-3">
              {[
                { label: "Department", value: "Department of Administration" },
                { label: "Designation", value: "Deputy Director" },
                { label: "Grade Pay", value: "Grade A · ₹56,100" },
                { label: "Joining Date", value: "01 June 2013" },
                { label: "Years of Service", value: "13 Years, 2 Months" },
                { label: "Reporting Officer", value: "Mr. S.K. Mehta, Director" },
                { label: "Work Location", value: "Central Secretariat, New Delhi" },
                { label: "Retirement Date", value: "31 August 2045" },
              ].map((f, i) => (
                <div key={i} className="flex items-start justify-between py-2 border-b border-border/50 last:border-0">
                  <span className="text-xs text-muted-foreground w-36 shrink-0">{f.label}</span>
                  <span className="text-sm text-foreground text-right">{f.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-xl border border-border shadow-sm p-5 lg:col-span-2">
            <h3 className="font-semibold text-foreground mb-4">Performance Overview</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Attendance Rate", value: "96.2%", color: "text-emerald-600", sub: "This year" },
                { label: "Performance Score", value: "88/100", color: "text-blue-600", sub: "Last appraisal" },
                { label: "Trainings Done", value: "14", color: "text-purple-600", sub: "Total" },
                { label: "Awards", value: "3", color: "text-amber-600", sub: "Career total" },
              ].map((s, i) => (
                <div key={i} className="text-center p-4 rounded-xl bg-gray-50 border border-border">
                  <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-sm font-medium text-foreground mt-1">{s.label}</div>
                  <div className="text-xs text-muted-foreground">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "timeline" && (
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h3 className="font-semibold text-foreground mb-6">Career Timeline</h3>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
            <div className="space-y-6">
              {timeline.map((t, i) => (
                <div key={i} className="flex gap-5 relative">
                  <div className={`w-12 h-12 rounded-xl ${t.color} text-white flex items-center justify-center shrink-0 text-xs font-bold shadow-sm z-10`}>
                    {t.year.slice(2)}
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-xl p-4 border border-border hover:border-blue-200 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground text-sm">{t.event}</span>
                      <span className="text-xs text-muted-foreground">· {t.year}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{t.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "service book" && (
        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Digital Service Book</h3>
            <button className="flex items-center gap-2 text-sm text-blue-600 hover:underline"><Download size={13} /> Download PDF</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Event</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Details</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Authority</th>
                </tr>
              </thead>
              <tbody>
                {serviceBook.map((r, i) => (
                  <tr key={i} className="border-b border-border hover:bg-blue-50/30 transition-colors">
                    <td className="px-4 py-3 text-sm text-muted-foreground">{r.date}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-md font-medium ${
                        r.event === "Promotion" ? "bg-blue-100 text-blue-700" :
                        r.event === "Transfer" ? "bg-amber-100 text-amber-700" :
                        r.event === "Training" ? "bg-purple-100 text-purple-700" :
                        r.event === "Award" ? "bg-yellow-100 text-yellow-700" :
                        r.event === "Appointment" ? "bg-emerald-100 text-emerald-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>{r.event}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground">{r.detail}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{r.authority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "documents" && (
        <div className="bg-white rounded-xl border border-border shadow-sm p-5">
          <h3 className="font-semibold text-foreground mb-4">Employee Documents</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {[
              { name: "Appointment Order", date: "2013-06-01", size: "245 KB", type: "PDF" },
              { name: "Promotion Order – 2017", date: "2017-04-01", size: "128 KB", type: "PDF" },
              { name: "Transfer Order – 2015", date: "2015-01-15", size: "98 KB", type: "PDF" },
              { name: "Training Certificate – LBSNAA", date: "2019-09-15", size: "512 KB", type: "PDF" },
              { name: "Service Certificate", date: "2024-01-01", size: "185 KB", type: "PDF" },
              { name: "Character Certificate", date: "2023-12-01", size: "76 KB", type: "PDF" },
            ].map((doc, i) => (
              <div key={i} className="flex items-center gap-4 p-3 border border-border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <BookOpen size={16} className="text-red-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">{doc.name}</div>
                  <div className="text-xs text-muted-foreground">{doc.date} · {doc.size}</div>
                </div>
                <button className="text-sm text-blue-600 hover:underline shrink-0">View</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
