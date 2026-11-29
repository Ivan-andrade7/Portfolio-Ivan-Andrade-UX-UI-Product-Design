import { HomeNavbar, HomeFooter } from "@/components/HomeChrome";
import { CaseProgress } from "@/components/CaseShell";
import "../home.css";
import "./case-system.css";
import "./case-interactions.css";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="portfolio-home portfolio-case">
      <CaseProgress />
      <HomeNavbar caseMode />
      {children}
      <HomeFooter caseMode />
    </div>
  );
}
