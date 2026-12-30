import { RasatNavigation } from "./rasat-navigation";
import "./rasat-shell.css";
import {RasatLanguageProvider} from "./rasat-language";

export default function RasatLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="rasat-shell">
    <RasatLanguageProvider>
      <RasatNavigation />
      {children}
    </RasatLanguageProvider>
  </div>;
}
