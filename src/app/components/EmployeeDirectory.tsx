import { useState } from "react";
import { Search, Filter, Download, Plus, ChevronDown, Eye, Edit2, MoreHorizontal, Mail, Phone } from "lucide-react";

const employees = [
  { id: "GOV-001", name: "Rajesh Kumar", dept: "Administration", designation: "Deputy Director", grade: "A", joined: "2015-03-12", status: "Active", phone: "+91-9812345678", email: "r.kumar@gov.in" },
  { id: "GOV-002", name: "Priya Sharma", dept: "Finance", designation: "Accounts Officer", grade: "B", joined: "2018-07-22", status: "Active", phone: "+91-9823456789", email: "p.sharma@gov.in" },
  { id: "GOV-003", name: "Mohammed Iqbal", dept: "IT", designation: "System Analyst", grade: "B", joined: "2019-11-05", status: "Active", phone: "+91-9834567890", email: "m.iqbal@gov.in" },
  { id: "GOV-004", name: "Sunita Patel", dept: "Public Works", designation: "Junior Engineer", grade: "C", joined: "2021-01-15", status: "On Leave", phone: "+91-9845678901", email: "s.patel@gov.in" },
  { id: "GOV-005", name: "Amit Verma", dept: "Health", designation: "Medical Officer", grade: "A", joined: "2013-06-30", status: "Active", phone: "+91-9856789012", email: "a.verma@gov.in" },
  { id: "GOV-006", name: "Lakshmi Nair", dept: "Education", designation: "Education Inspector", grade: "B", joined: "2016-09-14", status: "Training", phone: "+91-9867890123", email: "l.nair@gov.in" },
  { id: "GOV-007", name: "Deepak Singh", dept: "Administration", designation: "Section Officer", grade: "B", joined: "2017-04-20", status: "Active", phone: "+91-9878901234", email: "d.singh@gov.in" },
  { id: "GOV-008", name: "Anita Gupta", dept: "Finance", designation: "Budget Analyst", grade: "C", joined: "2020-08-10", status: "Active", phone: "+91-9889012345", email: "a.gupta@gov.in" },
  { id: "GOV-009", name: "Suresh Reddy", dept: "Public Works", designation: "Executive Engineer", grade: "A", joined: "2012-02-28", status: "Active", phone: "+91-9890123456", email: "s.reddy@gov.in" },
  { id: "GOV-010", name: "Meera Krishnan", dept: "IT", designation: "Database Admin", grade: "B", joined: "2020-12-01", status: "Remote", phone: "+91-9801234567", email: "m.krishnan@gov.in" },
];

const depts = ["All", "Administration", "Finance", "IT", "Public Works", "Health", "Education"];
const statuses = ["All", "Active", "On Leave", "Training", "Remote"];

const statusColor: Record<string, string> = {
  "Active": "bg-emerald-100 text-emerald-700",
  "On Leave": "bg-amber-100 text-amber-700",
  "Training": "bg-blue-100 text-blue-700",
  "Remote": "bg-purple-100 text-purple-700",
};

const gradeColor: Record<string, string> = {
  "A": "bg-indigo-100 text-indigo-700",
  "B": "bg-blue-100 text-blue-700",
  "C": "bg-slate-100 text-slate-600",
};

type Props = { onSelectEmployee?: (id: string) => void };

export function EmployeeDirectory({ onSelectEmployee }: Props) {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");
  const [status, setStatus] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = employees.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.id.toLowerCase().includes(search.toLowerCase()) ||
      e.designation.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === "All" || e.dept === dept;
    const matchStatus = status === "All" || e.status === status;
    return matchSearch && matchDept && matchStatus;
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground">Employee Directory</h2>
          <p className="text-muted-foreground text-sm mt-0.5">{filtered.length} employees found</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
            <Download size={14} /> Export
          </button>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2 bg-[#1e40af] text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
            <Plus size={14} /> Add Employee
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-border p-4 flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, ID, designation..."
            className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm bg-muted/30 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
          />
        </div>
        <select value={dept} onChange={e => setDept(e.target.value)} className="px-3 py-2 border border-border rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-blue-500/20">
          {depts.map(d => <option key={d}>{d}</option>)}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)} className="px-3 py-2 border border-border rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-blue-500/20">
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Employee</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Dept / Designation</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Grade</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Joined</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Contact</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp, i) => (
                <tr key={emp.id} className={`border-b border-border hover:bg-blue-50/30 transition-colors ${i % 2 === 0 ? "" : "bg-gray-50/30"}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
                        {emp.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">{emp.name}</div>
                        <div className="text-xs text-muted-foreground">{emp.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm text-foreground">{emp.designation}</div>
                    <div className="text-xs text-muted-foreground">{emp.dept}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-md font-medium ${gradeColor[emp.grade]}`}>Grade {emp.grade}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{emp.joined}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[emp.status]}`}>{emp.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <a href={`mailto:${emp.email}`} className="text-muted-foreground hover:text-blue-600 transition-colors"><Mail size={13} /></a>
                      <a href={`tel:${emp.phone}`} className="text-muted-foreground hover:text-blue-600 transition-colors"><Phone size={13} /></a>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => onSelectEmployee?.(emp.id)} className="p-1.5 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={14} /></button>
                      <button className="p-1.5 text-muted-foreground hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing {filtered.length} of {employees.length} employees</span>
          <div className="flex items-center gap-1">
            {[1,2,3].map(p => (
              <button key={p} className={`w-8 h-8 rounded-lg text-sm ${p === 1 ? "bg-blue-600 text-white" : "hover:bg-muted"}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-lg mx-4">
            <h3 className="font-semibold text-foreground mb-4">Add New Employee</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Full Name", ph: "e.g. Ramesh Kumar" },
                { label: "Employee ID", ph: "e.g. GOV-011" },
                { label: "Department", ph: "Select..." },
                { label: "Designation", ph: "e.g. Section Officer" },
                { label: "Date of Joining", ph: "YYYY-MM-DD" },
                { label: "Grade", ph: "A / B / C" },
                { label: "Email", ph: "name@gov.in" },
                { label: "Phone", ph: "+91-XXXXXXXXXX" },
              ].map((f, i) => (
                <div key={i}>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">{f.label}</label>
                  <input placeholder={f.ph} className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">Save Employee</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
