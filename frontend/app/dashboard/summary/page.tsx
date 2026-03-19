"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, FileType2, Download, Terminal, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMigrationStore } from "@/store/useMigrationStore";

export default function SummaryPage() {
  const router = useRouter();
  const newXmlContent = useMigrationStore((state) => state.newXmlContent);

  const handleDownloadOutput = () => {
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto py-12">
      <div className="flex flex-col items-center text-center space-y-4 mb-8">
        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20 mb-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-500" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Migration Successful</h1>
        <p className="text-muted-foreground">The legacy configuration has been fully mapped and validated against the target schema.</p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {[
          { label: "Nodes Updated", value: "342" },
          { label: "Nodes Moved", value: "89" },
          { label: "Deprecated", value: "12" },
          { label: "Conflicts Fixed", value: "2" },
          { label: "Validations", value: "100%" },
        ].map((stat, i) => (
          <Card key={i} className="glass-card text-center p-4 border-primary/20 bg-primary/5">
            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wider">{stat.label}</div>
          </Card>
        ))}
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-border/40 space-y-4">
        <h3 className="font-semibold text-lg flex items-center gap-2 mb-6">
          <Download className="w-5 h-5 text-primary" />
          Download Assets
        </h3>
        
        <div className="grid gap-4 sm:grid-cols-3">
          <Button onClick={handleDownloadOutput} variant="outline" className="h-auto p-4 flex flex-col items-start gap-3 bg-black/20 hover:bg-primary/10 hover:border-primary/50 transition-all border-white/5 group">
            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary mb-2 overflow-hidden relative">
              <FileType2 className="w-4 h-4 relative z-10" />
            </div>
            <div className="text-left space-y-1">
              <div className="font-semibold text-sm group-hover:text-primary transition-colors">Target XML File</div>
              <div className="text-xs text-muted-foreground">Generated site.xml</div>
            </div>
          </Button>

          <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-3 bg-black/20 hover:bg-secondary/50 transition-all border-white/5">
            <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center text-foreground mb-2">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="text-left space-y-1">
              <div className="font-semibold text-sm">Migration Report</div>
              <div className="text-xs text-muted-foreground">Full diff mapping logic</div>
            </div>
          </Button>

          <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-3 bg-black/20 hover:bg-secondary/50 transition-all border-white/5">
            <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center text-foreground mb-2">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-left space-y-1">
              <div className="font-semibold text-sm">Validation Log</div>
              <div className="text-xs text-muted-foreground">XSD validation traces</div>
            </div>
          </Button>
        </div>
      </div>

      <div className="flex justify-center mt-8 pt-4">
        <Button onClick={() => router.push('/dashboard')} variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
          Return to Dashboard <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
