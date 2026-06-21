import { useState } from "react";
import { LoginScreen, type PortalType } from "./portals/LoginScreen";
import { EmployeePortal } from "./portals/EmployeePortal";
import { DepartmentPortal } from "./portals/DepartmentPortal";
import { HRPortal } from "./portals/HRPortal";
import { AdminPortal } from "./portals/AdminPortal";

export default function App() {
  const [portal, setPortal] = useState<PortalType | null>(null);
  const [userName, setUserName] = useState("");

  const handleLogin = (type: PortalType, name: string) => {
    setPortal(type);
    setUserName(name);
  };

  const handleLogout = () => {
    setPortal(null);
    setUserName("");
  };

  if (!portal) return <LoginScreen onLogin={handleLogin} />;

  switch (portal) {
    case "employee":
      return <EmployeePortal userName={userName} onLogout={handleLogout} />;
    case "department":
      return <DepartmentPortal userName={userName} onLogout={handleLogout} />;
    case "hr":
      return <HRPortal userName={userName} onLogout={handleLogout} />;
    case "admin":
      return <AdminPortal userName={userName} onLogout={handleLogout} />;
    default:
      return <LoginScreen onLogin={handleLogin} />;
  }
}
