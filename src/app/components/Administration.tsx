import { useState } from "react";
import { Plus, Search, Shield, Users, Building2, Settings, Bell, FileText, Edit2, Trash2 } from "lucide-react";

const departments = [
  { id: "D001", name: "Department of Administration", head: "Mr. S.K. Mehta", employees: 320, budget: "₹45 Cr", status: "Active" },
  { id: "D002", name: "Department of Finance", head: "Ms. Kamla Rao", employees: 248, budget: "₹82 Cr", status: "Active" },
  { id: "D003", name: "Department of Information Technology", head: "Mr. Vinod Gupta", employees: 185, budget: "₹28 Cr", status: "Active" },
  { id: "D004", name: "Department of Public Health", head: "Dr. Sunita Agarwal", employees: 412, budget: "₹124 Cr", status: "Active" },
  { id: "D005", name: "Department of Public Works", head: "Mr. Rajan Pillai", employees: 290, budget: "₹95 Cr", status: "Active" },
];

const auditLogs = [
  { ts: "2026-06-15 09:34:12", user: "Sarah Williams", action: "Employee record updated", resource: "GOV-007", ip: "10.1.2.45" },
  { ts: "2026-06-15 09:12:02", user: "Rajesh Kumar", action: "Leave application approved", resource: "LV-2026-003", ip: "10.1.2.12" },
  { ts: "2026-06-15 08:55:30", user: "System", action: "Attendance sync completed", resource: "Biometric Device #12", ip: "10.1.5.1" },
  { ts: "2026-06-14 17:45:10", user: "Priya Sharma", action: "Payroll report downloaded", resource: "May-2026-Payroll", ip: "10.1.2.98" },
  { ts: "2026-06-14 16:22:00", user: "Admin", action: "User role modified", resource: "GOV-010", ip: "10.1.1.1" },
];

const users = [
  { id: "GOV-001", name: "Rajesh Kumar", role: "HR Officer", dept: "Administration", lastLogin: "Today 09:02", status: "Active" },
  { id: "GOV-002", name: "Priya Sharma", role: "Finance Officer", dept: "Finance", lastLogin: "Today 08:45", status: "Active" },
  { id: "GOV-003", name: "Mohammed Iqbal", role: "IT Admin", dept: "IT", lastLogin: "Yesterday", status: "Active" },
  { id: "GOV-007", name: "Deepak Singh", role: "Employee", dept: "Administration", lastLogin: "Today 09:15", status: "Active" },
  { id: "GOV-010", name: "Meera Krishnan", role: "Employee", dept: "IT", lastLogin: "3 days ago", status: "Inactive" },
];

export function Administration() {
  const [tab, setTab] = useState("departments");
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-foreground">Administration</h2>
        <p className="text-muted-foreground text-sm">System configuration, user management & audit logs</p>
      </div>

      <div className="flex gap-1 bg-white border border-border rounded-xl p-1 w-fit flex-wrap">
        {["departments", "user access", "audit logs", "settings"].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${tab === t ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"}`}>{t}</button>
        ))}
      </div>

      {tab === "departments" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">{departments.length} departments registered</div>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
              <Plus size={14} /> Add Department
            </button>
          </div>
          {departments.map((d, i) => (
            <div key={i} className="bg-white rounded-xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                    <Building2 size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{d.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">Head: {d.head} · ID: {d.id}</div>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs text-foreground"><span className="text-muted-foreground">Employees: </span>{d.employees}</span>
                      <span className="text-xs text-foreground"><span className="text-muted-foreground">Budget: </span>{d.budget}</span>
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">{d.status}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-1.5 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={14} /></button>
                  <button className="p-1.5 text-muted-foreground hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "user access" && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="p-4 border-b border-border flex items-center gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
                  className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-muted/30" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-border">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">User</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Role</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Department</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Last Login</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Status</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {users.filter(u => !search || u.name.toLowerCase().includes(search.toLowerCase())).map((u, i) => (
                    <tr key={i} className="border-b border-border hover:bg-blue-50/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-semibold">
                            {u.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-foreground">{u.name}</div>
                            <div className="text-xs text-muted-foreground">{u.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md">{u.role}</span>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{u.dept}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{u.lastLogin}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${u.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>{u.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="p-1.5 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === "audit logs" && (
        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">System Audit Trail</h3>
            <p className="text-xs text-muted-foreground mt-0.5">All system activities are logged for security and compliance</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Timestamp</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">User</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Action</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Resource</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log, i) => (
                  <tr key={i} className="border-b border-border hover:bg-blue-50/30 transition-colors">
                    <td className="px-4 py-3 text-xs font-mono text-muted-foreground">{log.ts}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{log.user}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{log.action}</td>
                    <td className="px-4 py-3 text-xs font-mono text-blue-600">{log.resource}</td>
                    <td className="px-4 py-3 text-xs font-mono text-muted-foreground">{log.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {[
            {
              title: "Notification Settings",
              icon: <Bell size={18} className="text-blue-600" />,
              items: [
                { label: "Leave Approval Alerts", desc: "Notify when leave is approved/rejected", enabled: true },
                { label: "Attendance Reminders", desc: "Daily punch-in/out reminders", enabled: true },
                { label: "Training Reminders", desc: "Upcoming training notifications", enabled: false },
                { label: "Promotion Updates", desc: "Notify on promotion status changes", enabled: true },
              ]
            },
            {
              title: "Security Settings",
              icon: <Shield size={18} className="text-blue-600" />,
              items: [
                { label: "Two-Factor Authentication", desc: "Require OTP on every login", enabled: true },
                { label: "Session Timeout (30 min)", desc: "Auto logout after inactivity", enabled: true },
                { label: "IP Whitelisting", desc: "Restrict access to government IPs", enabled: false },
                { label: "Audit Logging", desc: "Log all system activities", enabled: true },
              ]
            }
          ].map((section, si) => (
            <div key={si} className="bg-white rounded-xl border border-border shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                {section.icon}
                <h3 className="font-semibold text-foreground">{section.title}</h3>
              </div>
              <div className="space-y-4">
                {section.items.map((item, ii) => (
                  <ToggleRow key={ii} label={item.label} desc={item.desc} defaultEnabled={item.enabled} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ToggleRow({ label, desc, defaultEnabled }: { label: string; desc: string; defaultEnabled: boolean }) {
  const [enabled, setEnabled] = useState(defaultEnabled);
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
      <div>
        <div className="text-sm font-medium text-foreground">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <button onClick={() => setEnabled(!enabled)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? "bg-blue-600" : "bg-gray-200"}`}>
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow ${enabled ? "translate-x-6" : "translate-x-1"}`} />
      </button>
    </div>
  );
}
