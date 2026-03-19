"use client";

import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Download, Play, ChevronRight, Zap } from "lucide-react";
import { useMigrationStore } from "@/store/useMigrationStore";

export function TopNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const newXmlContent = useMigrationStore((state) => state.newXmlContent);

  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Overview";
    if (pathname.includes("workspace")) return "Migration Workspace";
    if (pathname.includes("diff")) return "XML Diff Resolution";
    return "Dashboard";
  };

  const handleDownloadXML = () => {
    if (!newXmlContent) return;
    const blob = new Blob([newXmlContent], { type: "text/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "migrated_site.xml";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="h-16 glass-panel-top border-b border-border/40 px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground font-medium">Projects</span>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-secondary/50 border border-border/50">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="font-semibold text-primary">Legacy → Target</span>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
        <span className="font-semibold text-foreground tracking-tight">{getPageTitle()}</span>
      </div>

      <div className="flex items-center gap-3">
        <Button 
          variant="outline" 
          size="sm" 
          className="hidden sm:flex gap-2 text-xs font-semibold h-9 transition-all"
          onClick={handleDownloadXML}
          disabled={!newXmlContent}
        >
          <Download className="w-3.5 h-3.5" />
          Download XML
        </Button>
        <Button onClick={() => router.push('/dashboard/workspace')} size="sm" className="gap-2 text-xs font-semibold shadow-[0_0_15px_rgba(var(--primary),0.5)] h-9 transition-all hover:scale-105">
          <Play className="w-3.5 h-3.5 fill-current" />
          Run Migration
        </Button>
      </div>
    </header>
  );
}
