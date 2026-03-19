"use client";

import { useMigrationStore } from "@/store/useMigrationStore";
import { DiffEditor } from "@monaco-editor/react";
import { ConflictPanel } from "@/components/ConflictPanel";
import { Badge } from "@/components/ui/badge";
import { FileCode2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function DiffWorkspace() {
  const { oldXmlContent, newXmlContent } = useMigrationStore();
  const conflicts = useMigrationStore(state => state.conflicts);
  const pendingCount = conflicts.filter(c => !c.resolvedWith).length;
  const router = useRouter();

  return (
    <div className="h-full flex flex-col md:flex-row -m-4 md:-m-6 lg:-m-8">
      {/* Editor Section */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#1e1e1e] border-r border-border/20 z-10 relative shadow-2xl">
        <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 shrink-0 bg-black/40">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-zinc-300 font-mono">
              <FileCode2 className="w-4 h-4 text-muted-foreground" />
              site.xml <Badge variant="outline" className="text-[10px] h-5 opacity-60 ml-1 rounded-sm border-white/10 uppercase tracking-wider bg-transparent">Old</Badge>
            </div>
            <div className="text-zinc-600 text-xs">→</div>
            <div className="flex items-center gap-2 text-sm text-zinc-300 font-mono">
              <FileCode2 className="w-4 h-4 text-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.5)]" />
              site.xml <Badge className="text-[10px] h-5 bg-primary/20 text-primary hover:bg-primary/20 ml-1 rounded-sm border border-primary/30 uppercase tracking-wider">New</Badge>
            </div>
          </div>
          <Button 
            size="sm" 
            variant="default" 
            className="h-8 text-xs gap-2 font-semibold shadow-[0_0_15px_rgba(var(--primary),0.4)] transition-all hover:scale-105" 
            disabled={pendingCount > 0 || !newXmlContent} 
            onClick={() => {
              if (newXmlContent) {
                const blob = new Blob([newXmlContent], { type: "text/xml" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "migrated_site.xml";
                a.click();
                URL.revokeObjectURL(url);
              }
              router.push('/dashboard/summary');
            }}
          >
            <Download className="w-3.5 h-3.5" />
            Download Output
          </Button>
        </div>
        
        <div className="flex-1 overflow-hidden relative">
          <DiffEditor
            original={oldXmlContent}
            modified={newXmlContent}
            language="xml"
            theme="vs-dark"
            options={{
              renderSideBySide: true,
              readOnly: true,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              wordWrap: "on",
              padding: { top: 16 },
              fontFamily: "var(--font-mono), monospace",
              fontSize: 13,
              diffAlgorithm: "advanced",
              ignoreTrimWhitespace: false,
            }}
          />
        </div>
      </div>

      {/* Conflict Resolution Panel */}
      <ConflictPanel />
    </div>
  );
}
