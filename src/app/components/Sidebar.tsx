import { useState } from "react";
import {
  LayoutDashboard, Users, Clock, Calendar, BarChart3, BookOpen,
  DollarSign, ArrowRightLeft, Activity, FileText, Settings,
  ChevronDown, ChevronRight, LogOut, Bell, Shield, Award,
  Briefcase, UserCheck, TrendingUp, GraduationCap, Building2,
  Menu, X
} from "lucide-react";

type NavItem = {
  label: string;
  icon: React.ReactNode;
  id: string;
  children?: { label: string; id: string }[];
};

const navItems: NavItem[] = [
  { label: "Dashboard", icon: <LayoutDashboard size={18} />, id: "dashboard" },
  {
    label: "Employee Management", icon: <Users size={18} />, id: "employees",
    children: [
      { label: "Employee Directory", id: "emp-directory" },
      { label: "Employee Profile", id: "emp-profile" },
      { label: "Service Book", id: "service-book" },
    ]
  },
  {
    label: "Attendance", icon: <Clock size={18} />, id: "attendance",
    children: [
      { label: "Punch In / Out", id: "punch" },
      { label: "Attendance Calendar", id: "att-calendar" },
      { label: "Overtime Tracking", id: "overtime" },
    ]
  },
  {
    label: "Leave Management", icon: <Calendar size={18} />, id: "leave",
    children: [
      { label: "Apply Leave", id: "apply-leave" },
      { label: "Leave Balance", id: "leave-balance" },
      { label: "Approval Workflow", id: "leave-approval" },
    ]
  },
  {
    label: "Performance", icon: <TrendingUp size={18} />, id: "performance",
    children: [
      { label: "Goals & KPIs", id: "goals" },
      { label: "Reviews & Appraisals", id: "reviews" },
      { label: "Promotions", id: "promotions" },
    ]
  },
  {
    label: "Recruitment", icon: <Briefcase size={18} />, id: "recruitment",
    children: [
      { label: "Job Requisitions", id: "job-req" },
      { label: "Candidate Pipeline", id: "candidates" },
    ]
  },
  {
    label: "Training & Development", icon: <GraduationCap size={18} />, id: "training",
    children: [
      { label: "Training Programs", id: "training-programs" },
      { label: "Certifications", id: "certifications" },
      { label: "Skill Matrix", id: "skill-matrix" },
    ]
  },
  {
    label: "Payroll & Benefits", icon: <DollarSign size={18} />, id: "payroll",
    children: [
      { label: "Salary Structure", id: "salary" },
      { label: "Allowances", id: "allowances" },
      { label: "Reimbursements", id: "reimbursements" },
    ]
  },
  {
    label: "Daily Activities", icon: <Activity size={18} />, id: "activities",
    children: [
      { label: "Work Log", id: "work-log" },
      { label: "Task Board", id: "task-board" },
    ]
  },
  {
    label: "Reports & Analytics", icon: <BarChart3 size={18} />, id: "reports",
    children: [
      { label: "Workforce Analytics", id: "workforce-analytics" },
      { label: "Attendance Analytics", id: "att-analytics" },
      { label: "Performance Analytics", id: "perf-analytics" },
    ]
  },
  { label: "Documents", icon: <FileText size={18} />, id: "documents" },
  {
    label: "Administration", icon: <Settings size={18} />, id: "admin",
    children: [
      { label: "Departments", id: "departments" },
      { label: "User Access", id: "user-access" },
      { label: "Audit Logs", id: "audit-logs" },
    ]
  },
];

type SidebarProps = {
  activeSection: string;
  onNavigate: (id: string) => void;
};

export function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ employees: true });
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = (id: string) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const isActive = (item: NavItem) => {
    if (item.id === activeSection) return true;
    if (item.children) return item.children.some(c => c.id === activeSection);
    return false;
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-500 flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm leading-tight">Gov. E-HRMS</div>
            <div className="text-blue-300 text-xs">Human Resource System</div>
          </div>
        </div>
      </div>

      {/* User */}
      <div className="px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm">SW</div>
          <div>
            <div className="text-white text-sm font-medium">Sarah Williams</div>
            <div className="text-blue-300 text-xs">HR Officer · Dept. Admin</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5 scrollbar-thin scrollbar-thumb-white/10">
        {navItems.map(item => (
          <div key={item.id}>
            {item.children ? (
              <>
                <button
                  onClick={() => {
                    toggle(item.id);
                    onNavigate(item.id);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                    isActive(item)
                      ? "bg-blue-600/30 text-white"
                      : "text-blue-200 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <span className={isActive(item) ? "text-blue-300" : "text-blue-400"}>{item.icon}</span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {expanded[item.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {expanded[item.id] && (
                  <div className="ml-8 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
                    {item.children.map(child => (
                      <button
                        key={child.id}
                        onClick={() => onNavigate(child.id)}
                        className={`w-full text-left px-2 py-2 rounded-md text-xs transition-all ${
                          activeSection === child.id
                            ? "text-white bg-blue-500/25 font-medium"
                            : "text-blue-300 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  activeSection === item.id
                    ? "bg-blue-600/30 text-white"
                    : "text-blue-200 hover:bg-white/8 hover:text-white"
                }`}
              >
                <span className={activeSection === item.id ? "text-blue-300" : "text-blue-400"}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/10 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-blue-300 hover:text-white text-sm rounded-lg hover:bg-white/8 transition-all">
          <Bell size={16} />
          <span>Notifications</span>
          <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">4</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-blue-300 hover:text-red-300 text-sm rounded-lg hover:bg-white/8 transition-all">
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-9 h-9 bg-[#1e2d5a] text-white rounded-lg flex items-center justify-center"
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-[#1e2d5a] z-40 flex flex-col
        transition-transform duration-300
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        {sidebarContent}
      </aside>
    </>
  );
}
