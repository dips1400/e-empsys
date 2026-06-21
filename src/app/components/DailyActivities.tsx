import { useState } from "react";
import { Plus, Trash2, Check, Clock, AlertTriangle, ChevronDown } from "lucide-react";

type Task = {
  id: number;
  name: string;
  desc: string;
  priority: "High" | "Medium" | "Low";
  category: string;
  startTime: string;
  endTime: string;
  status: "Planned" | "In Progress" | "Completed" | "Blocked";
};

const initialTasks: Task[] = [
  { id: 1, name: "Review Policy Amendments", desc: "Review and annotate 2026 policy amendments for Dept Admin", priority: "High", category: "Administrative", startTime: "09:00", endTime: "10:30", status: "Completed" },
  { id: 2, name: "Citizen Grievance Processing", desc: "Process and respond to pending citizen requests – batch 2", priority: "High", category: "Public Service", startTime: "10:30", endTime: "12:30", status: "In Progress" },
  { id: 3, name: "Monthly Attendance Report", desc: "Compile and verify June attendance data for payroll", priority: "Medium", category: "HR", startTime: "14:00", endTime: "15:30", status: "Planned" },
  { id: 4, name: "Coordinate Training Session", desc: "Prepare materials and venue for new batch HRMS training", priority: "Medium", category: "Training", startTime: "15:30", endTime: "17:00", status: "Blocked" },
  { id: 5, name: "Transfer Order Follow-up", desc: "Follow up on 3 pending transfer orders with receiving depts", priority: "Low", category: "Administrative", startTime: "11:00", endTime: "11:30", status: "Completed" },
];

const statusConfig = {
  Planned: { color: "bg-gray-100 border-gray-200", badge: "bg-gray-200 text-gray-700", icon: <Clock size={13} /> },
  "In Progress": { color: "bg-blue-50 border-blue-200", badge: "bg-blue-100 text-blue-700", icon: <Clock size={13} className="text-blue-500 animate-spin" /> },
  Completed: { color: "bg-emerald-50 border-emerald-200", badge: "bg-emerald-100 text-emerald-700", icon: <Check size={13} /> },
  Blocked: { color: "bg-red-50 border-red-200", badge: "bg-red-100 text-red-700", icon: <AlertTriangle size={13} /> },
};

const priorityColor: Record<string, string> = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-amber-100 text-amber-600",
  Low: "bg-gray-100 text-gray-500",
};

const columns: Task["status"][] = ["Planned", "In Progress", "Completed", "Blocked"];

export function DailyActivities() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState<Partial<Task>>({ priority: "Medium", status: "Planned", category: "Administrative" });
  const [dragging, setDragging] = useState<number | null>(null);

  const addTask = () => {
    if (!newTask.name) return;
    const t: Task = {
      id: Date.now(),
      name: newTask.name || "",
      desc: newTask.desc || "",
      priority: newTask.priority as Task["priority"] || "Medium",
      category: newTask.category || "Administrative",
      startTime: newTask.startTime || "09:00",
      endTime: newTask.endTime || "10:00",
      status: newTask.status as Task["status"] || "Planned",
    };
    setTasks(prev => [...prev, t]);
    setNewTask({ priority: "Medium", status: "Planned", category: "Administrative" });
    setShowAdd(false);
  };

  const moveTask = (id: number, newStatus: Task["status"]) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const deleteTask = (id: number) => setTasks(prev => prev.filter(t => t.id !== id));

  const productivity = Math.round((tasks.filter(t => t.status === "Completed").length / tasks.length) * 100);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground">Daily Work Activities</h2>
          <p className="text-muted-foreground text-sm">Monday, 15 June 2026</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          <Plus size={14} /> Add Activity
        </button>
      </div>

      {/* Productivity Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Productivity Score", value: `${productivity}%`, color: "text-blue-600" },
          { label: "Tasks Completed", value: tasks.filter(t => t.status === "Completed").length, color: "text-emerald-600" },
          { label: "In Progress", value: tasks.filter(t => t.status === "In Progress").length, color: "text-amber-600" },
          { label: "Blocked", value: tasks.filter(t => t.status === "Blocked").length, color: "text-red-600" },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-xl border border-border p-4">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {columns.map(col => {
          const colTasks = tasks.filter(t => t.status === col);
          const conf = statusConfig[col];
          return (
            <div key={col} className="bg-gray-50 rounded-xl border border-border p-3 min-h-48"
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); if (dragging !== null) moveTask(dragging, col); setDragging(null); }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${conf.badge}`}>{col}</span>
                </div>
                <span className="text-xs text-muted-foreground bg-white border border-border rounded-md px-1.5 py-0.5">{colTasks.length}</span>
              </div>
              <div className="space-y-2">
                {colTasks.map(task => (
                  <div key={task.id}
                    draggable
                    onDragStart={() => setDragging(task.id)}
                    onDragEnd={() => setDragging(null)}
                    className={`border rounded-xl p-3 cursor-grab active:cursor-grabbing bg-white hover:shadow-sm transition-shadow ${conf.color}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-medium text-foreground leading-tight">{task.name}</div>
                      <button onClick={() => deleteTask(task.id)} className="text-muted-foreground hover:text-red-500 transition-colors shrink-0 mt-0.5">
                        <Trash2 size={12} />
                      </button>
                    </div>
                    {task.desc && <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">{task.desc}</p>}
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${priorityColor[task.priority]}`}>{task.priority}</span>
                      <span className="text-xs text-muted-foreground">{task.startTime}–{task.endTime}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">{task.category}</div>
                    {/* Quick status change */}
                    <select
                      value={task.status}
                      onChange={e => moveTask(task.id, e.target.value as Task["status"])}
                      onClick={e => e.stopPropagation()}
                      className="mt-2 w-full text-xs border border-border rounded-md px-1.5 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-blue-400"
                    >
                      {columns.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <div className="text-center text-xs text-muted-foreground py-6 border-2 border-dashed border-border rounded-xl">
                    Drop tasks here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Task Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-lg mx-4">
            <h3 className="font-semibold text-foreground mb-4">Add New Activity</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Task Name *</label>
                <input value={newTask.name || ""} onChange={e => setNewTask(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Review Policy Document"
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Description</label>
                <textarea rows={2} value={newTask.desc || ""} onChange={e => setNewTask(p => ({ ...p, desc: e.target.value }))}
                  placeholder="Brief description..."
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 resize-none" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Priority</label>
                  <select value={newTask.priority} onChange={e => setNewTask(p => ({ ...p, priority: e.target.value as any }))}
                    className="w-full px-2 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                    <option>High</option><option>Medium</option><option>Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Start Time</label>
                  <input type="time" value={newTask.startTime || ""} onChange={e => setNewTask(p => ({ ...p, startTime: e.target.value }))}
                    className="w-full px-2 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">End Time</label>
                  <input type="time" value={newTask.endTime || ""} onChange={e => setNewTask(p => ({ ...p, endTime: e.target.value }))}
                    className="w-full px-2 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Category</label>
                  <select value={newTask.category} onChange={e => setNewTask(p => ({ ...p, category: e.target.value }))}
                    className="w-full px-2 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                    <option>Administrative</option><option>Public Service</option><option>HR</option><option>Training</option><option>Meeting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">Initial Status</label>
                  <select value={newTask.status} onChange={e => setNewTask(p => ({ ...p, status: e.target.value as any }))}
                    className="w-full px-2 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20">
                    {columns.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-5">
              <button onClick={() => setShowAdd(false)} className="px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
              <button onClick={addTask} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">Add Activity</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
