import { HomeNavbar, HomeFooter } from "@/components/HomeChrome";
import { CaseProgress } from "@/components/CaseShell";
import WindowName from "@/components/WindowName";
import "../home.css";
import "./case-system.css";
import "./case-interactions.css";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="portfolio-home portfolio-case">
      <WindowName name="ivan-portfolio" />
      <CaseProgress />
      <HomeNavbar caseMode />
      {children}
      <HomeFooter caseMode />
    </div>
  );
}
