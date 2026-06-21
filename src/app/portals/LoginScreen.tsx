import { useState } from "react";
import { Shield, Users, Building2, UserCog, Eye, EyeOff, LogIn, ChevronRight } from "lucide-react";

export type PortalType = "employee" | "department" | "hr" | "admin";

type RoleOption = {
  id: PortalType;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  demo: { email: string; name: string };
};

const roles: RoleOption[] = [
  {
    id: "employee",
    label: "Employee",
    description: "Access your profile, attendance, leave & tasks",
    icon: <Users size={22} />,
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-200",
    demo: { email: "rajesh.kumar@company.gov", name: "Rajesh Kumar" },
  },
  {
    id: "department",
    label: "Department Head",
    description: "Manage team, assign tasks, approve leaves",
    icon: <Building2 size={22} />,
    color: "text-emerald-600",
    bg: "bg-emerald-50 border-emerald-200",
    demo: { email: "s.mehta@company.gov", name: "S.K. Mehta" },
  },
  {
    id: "hr",
    label: "HR Officer",
    description: "Employee lifecycle, recruitment, payroll & training",
    icon: <UserCog size={22} />,
    color: "text-purple-600",
    bg: "bg-purple-50 border-purple-200",
    demo: { email: "sarah.williams@company.gov", name: "Sarah Williams" },
  },
  {
    id: "admin",
    label: "System Admin",
    description: "Full system access, configuration & audit",
    icon: <Shield size={22} />,
    color: "text-orange-600",
    bg: "bg-orange-50 border-orange-200",
    demo: { email: "admin@company.gov", name: "System Administrator" },
  },
];

type Props = { onLogin: (portal: PortalType, name: string) => void };

export function LoginScreen({ onLogin }: Props) {
  const [selectedRole, setSelectedRole] = useState<PortalType | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"select" | "login">("select");

  const selected = roles.find(r => r.id === selectedRole);

  const handleRoleSelect = (role: PortalType) => {
    setSelectedRole(role);
    const r = roles.find(x => x.id === role);
    if (r) setEmail(r.demo.email);
    setStep("login");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole || !selected) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(selectedRole, selected.demo.name);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d1b2e] via-[#1a2d48] to-[#1976D2] flex">
      {/* Left branding */}
      <div className="hidden lg:flex flex-col justify-between w-[420px] p-12 text-white">
        <div>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl">Gov. EMS</span>
          </div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Employee Management<br />System
          </h1>
          <p className="text-blue-200 text-base leading-relaxed">
            A unified platform for government employees, department heads, HR officers, and administrators to manage the complete employee lifecycle.
          </p>
        </div>

        <div className="space-y-4">
          {[
            { label: "Attendance Tracking", sub: "Real-time punch in/out" },
            { label: "Leave Management", sub: "Apply and track leaves" },
            { label: "Performance Analytics", sub: "KPIs and appraisals" },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                <ChevronRight size={14} />
              </div>
              <div>
                <div className="text-sm font-medium">{f.label}</div>
                <div className="text-xs text-blue-300">{f.sub}</div>
              </div>
            </div>
          ))}
          <p className="text-blue-400 text-xs mt-6">© 2026 Government of India · Department of Personnel</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-[#1976D2] px-8 py-6 text-white">
              <div className="text-xl font-semibold">Welcome Back</div>
              <div className="text-blue-200 text-sm mt-0.5">
                {step === "select" ? "Select your role to continue" : `Logging in as ${selected?.label}`}
              </div>
            </div>

            <div className="p-8">
              {step === "select" ? (
                <div className="space-y-3">
                  <div className="text-sm font-medium text-[#1a2332] mb-4">Choose your portal</div>
                  {roles.map(role => (
                    <button
                      key={role.id}
                      onClick={() => handleRoleSelect(role.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all hover:scale-[1.01] text-left ${role.bg}`}
                    >
                      <div className={`w-11 h-11 rounded-xl bg-white flex items-center justify-center shadow-sm ${role.color}`}>
                        {role.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[#1a2332]">{role.label}</div>
                        <div className="text-xs text-[#6b7a8d] mt-0.5">{role.description}</div>
                      </div>
                      <ChevronRight size={16} className="text-[#6b7a8d]" />
                    </button>
                  ))}
                </div>
              ) : (
                <form onSubmit={handleLogin} className="space-y-5">
                  {/* Role badge */}
                  <div className={`flex items-center gap-3 p-3 rounded-xl border ${selected?.bg}`}>
                    <div className={`${selected?.color}`}>{selected?.icon}</div>
                    <div>
                      <div className="text-sm font-medium text-[#1a2332]">{selected?.label}</div>
                      <div className="text-xs text-[#6b7a8d]">{selected?.description}</div>
                    </div>
                    <button type="button" onClick={() => setStep("select")} className="ml-auto text-xs text-[#1976D2] hover:underline">Change</button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-[#e2e8f0] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20 focus:border-[#1976D2] bg-[#F5F7FA]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <label className="text-sm font-medium text-[#1a2332]">Password</label>
                      <button type="button" className="text-xs text-[#1976D2] hover:underline">Forgot password?</button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPwd ? "text" : "password"}
                        required
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter password (demo: any)"
                        className="w-full px-4 py-3 pr-11 border border-[#e2e8f0] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1976D2]/20 focus:border-[#1976D2] bg-[#F5F7FA]"
                      />
                      <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7a8d]">
                        {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-[#1976D2] hover:bg-[#1565C0] text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <><LogIn size={16} /> Sign In to {selected?.label} Portal</>
                    )}
                  </button>

                  <div className="text-center text-xs text-[#6b7a8d]">
                    Demo: enter any password to login
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
