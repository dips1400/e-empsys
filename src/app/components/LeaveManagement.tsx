import { useState } from "react";
import { Plus, Check, X, Clock, Calendar, ChevronRight, FileText } from "lucide-react";

const leaveHistory = [
  { id: "LV-2026-001", type: "Casual Leave", from: "2026-05-10", to: "2026-05-12", days: 3, reason: "Family function", status: "Approved", approver: "S.K. Mehta" },
  { id: "LV-2026-002", type: "Sick Leave", from: "2026-04-22", to: "2026-04-22", days: 1, reason: "Medical appointment", status: "Approved", approver: "S.K. Mehta" },
  { id: "LV-2026-003", type: "Earned Leave", from: "2026-06-20", to: "2026-06-25", days: 6, reason: "Annual vacation", status: "Pending", approver: "S.K. Mehta" },
  { id: "LV-2026-004", type: "Casual Leave", from: "2026-03-08", to: "2026-03-08", days: 1, reason: "Personal work", status: "Approved", approver: "S.K. Mehta" },
  { id: "LV-2026-005", type: "Sick Leave", from: "2026-02-14", to: "2026-02-15", days: 2, reason: "Flu", status: "Rejected", approver: "S.K. Mehta" },
];

const leaveBalance = [
  { type: "Casual Leave", total: 12, used: 4, color: "#1e40af" },
  { type: "Sick Leave", total: 10, used: 3, color: "#059669" },
  { type: "Earned Leave", total: 30, used: 8, color: "#4338ca" },
  { type: "Compensatory", total: 5, used: 1, color: "#f59e0b" },
  { type: "Maternity/Paternity", total: 180, used: 0, color: "#7c3aed" },
];

const statusColor: Record<string, string> = {
  Approved: "bg-emerald-100 text-emerald-700",
  Pending: "bg-amber-100 text-amber-700",
  Rejected: "bg-red-100 text-red-700",
};

export function LeaveManagement() {
  const [view, setView] = useState<"balance" | "apply" | "history">("balance");
  const [form, setForm] = useState({ type: "", from: "", to: "", reason: "", urgent: false });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setView("history"); }, 1500);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground">Leave Management</h2>
          <p className="text-muted-foreground text-sm">Apply and track your leave requests</p>
        </div>
        <button onClick={() => setView("apply")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          <Plus size={14} /> Apply Leave
        </button>
      </div>

      {/* Tab Nav */}
      <div className="flex gap-1 bg-white border border-border rounded-xl p-1 w-fit">
        {(["balance", "apply", "history"] as const).map(v => (
          <button key={v} onClick={() => setView(v)} className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${view === v ? "bg-blue-600 text-white" : "text-muted-foreground hover:text-foreground"}`}>
            {v === "balance" ? "Leave Balance" : v === "apply" ? "Apply Leave" : "History"}
          </button>
        ))}
      </div>

      {view === "balance" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {leaveBalance.map((lb, i) => (
              <div key={i} className="bg-white rounded-xl border border-border shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-foreground">{lb.type}</span>
                  <span className="text-xs text-muted-foreground">{lb.total - lb.used} remaining</span>
                </div>
                <div className="flex items-end gap-2 mb-3">
                  <span className="text-3xl font-bold" style={{ color: lb.color }}>{lb.total - lb.used}</span>
                  <span className="text-muted-foreground text-sm mb-1">/ {lb.total} days</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${(lb.used / lb.total) * 100}%`, background: lb.color }} />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Used: {lb.used}</span>
                  <span>Available: {lb.total - lb.used}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Approval workflow visual */}
          <div className="bg-white rounded-xl border border-border shadow-sm p-5">
            <h3 className="font-semibold text-foreground mb-4">Leave Approval Workflow</h3>
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {["Employee Applies", "Manager Review", "HR Verification", "Final Approval", "Implemented"].map((s, i, arr) => (
                <>
                  <div key={s} className={`flex flex-col items-center shrink-0 ${i <= 2 ? "opacity-100" : "opacity-40"}`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${i <= 2 ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"}`}>
                      {i <= 2 ? <Check size={16} /> : i + 1}
                    </div>
                    <div className="text-xs text-center mt-2 text-muted-foreground w-20 leading-tight">{s}</div>
                  </div>
                  {i < arr.length - 1 && <div className={`flex-1 h-0.5 ${i < 2 ? "bg-blue-600" : "bg-gray-200"} min-w-8`} />}
                </>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === "apply" && (
        <div className="bg-white rounded-xl border border-border shadow-sm p-6 max-w-2xl">
          <h3 className="font-semibold text-foreground mb-5">Apply for Leave</h3>
          {submitted ? (
            <div className="flex flex-col items-center py-12">
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Check size={24} className="text-emerald-600" />
              </div>
              <div className="font-semibold text-foreground">Leave Application Submitted!</div>
              <div className="text-muted-foreground text-sm mt-1">Your request has been sent to your reporting officer.</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Leave Type *</label>
                <select required value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-background">
                  <option value="">Select leave type</option>
                  <option>Casual Leave</option>
                  <option>Sick Leave</option>
                  <option>Earned Leave</option>
                  <option>Compensatory Leave</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">From Date *</label>
                  <input type="date" required value={form.from} onChange={e => setForm(f => ({ ...f, from: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-background" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">To Date *</label>
                  <input type="date" required value={form.to} onChange={e => setForm(f => ({ ...f, to: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-background" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Reason *</label>
                <textarea required rows={3} value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))}
                  placeholder="Briefly describe the reason for leave..."
                  className="w-full px-3 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-background resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Supporting Document (optional)</label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center text-muted-foreground text-sm cursor-pointer hover:border-blue-400 transition-colors">
                  <FileText size={20} className="mx-auto mb-2 opacity-50" />
                  Click to upload medical certificate or supporting document
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.urgent} onChange={e => setForm(f => ({ ...f, urgent: e.target.checked }))} className="rounded" />
                <span className="text-sm text-foreground">Mark as urgent (requires immediate attention)</span>
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setView("balance")} className="px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">Submit Application</button>
              </div>
            </form>
          )}
        </div>
      )}

      {view === "history" && (
        <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">ID</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Type</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Duration</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Days</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Reason</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Approver</th>
                </tr>
              </thead>
              <tbody>
                {leaveHistory.map((r, i) => (
                  <tr key={r.id} className="border-b border-border hover:bg-blue-50/30 transition-colors">
                    <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{r.id}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{r.type}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{r.from} → {r.to}</td>
                    <td className="px-4 py-3 text-sm font-medium text-foreground">{r.days}d</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground max-w-36 truncate">{r.reason}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[r.status]}`}>{r.status}</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{r.approver}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
