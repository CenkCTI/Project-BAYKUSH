import { RasatNavigation } from "./rasat-navigation";
import "./rasat-shell.css";

export default function RasatLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="rasat-shell">
    <RasatNavigation />
    {children}
  </div>;
}
