"use client";

import { useMigrationStore } from "@/store/useMigrationStore";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle2, Map } from "lucide-react";
import { toast } from "sonner";

export function ConflictPanel() {
  const conflicts = useMigrationStore((state) => state.conflicts);
  const resolveConflict = useMigrationStore((state) => state.resolveConflict);

  const pendingConflicts = conflicts.filter(c => !c.resolvedWith);
  const resolvedCount = conflicts.length - pendingConflicts.length;

  const handleResolve = async (id: string, option: string) => {
    try {
      const formData = new URLSearchParams();
      formData.append('conflict_id', id);
      formData.append('resolution', option);
      
      const res = await fetch('http://localhost:8000/resolve-conflict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString()
      });
      
      if (!res.ok) throw new Error("Failed to resolve via API");
      
      resolveConflict(id, option);
      toast.success("Conflict Resolved", { description: `Mapped to ${option}` });
    } catch(e: any) {
      toast.error("Error connecting to Migration Engine", { description: e.message });
    }
  };

  return (
    <div className="w-80 md:w-96 border-l border-border/40 glass-panel h-full flex flex-col shrink-0 z-10 relative">
      <div className="p-4 border-b border-border/30 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <h2 className="font-semibold text-sm">Conflicts ({pendingConflicts.length})</h2>
        </div>
        <Badge variant="secondary" className="text-[10px] bg-emerald-500/10 text-emerald-500 border-none font-bold">
          {resolvedCount}/{conflicts.length} Resolved
        </Badge>
      </div>
      
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {conflicts.map(conflict => (
          <Card key={conflict.id} className={`p-4 ${conflict.resolvedWith ? 'opacity-50 border-emerald-500/30' : 'border-amber-500/30'} glass-card transition-all`}>
            <div className="flex items-center gap-2 mb-3 text-xs text-muted-foreground font-mono bg-black/20 p-2 rounded-md border border-white/5">
              <Map className="w-3.5 h-3.5" />
              <span>{conflict.legacyAttribute} <span className="opacity-50 mx-1">→</span> ?</span>
              {conflict.resolvedWith && <CheckCircle2 className="w-4 h-4 text-emerald-500 ml-auto" />}
            </div>
            
            <div className="space-y-2">
              {conflict.options.map(opt => (
                <Button 
                  key={opt}
                  variant={conflict.resolvedWith === opt ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleResolve(conflict.id, opt)}
                  className={`w-full justify-between text-xs font-mono h-8 ${conflict.recommended === opt && !conflict.resolvedWith ? 'border-primary/50 bg-primary/5 hover:bg-primary/20' : ''}`}
                  disabled={!!conflict.resolvedWith}
                >
                  {opt}
                  {conflict.recommended === opt && !conflict.resolvedWith && (
                    <Badge variant="secondary" className="text-[9px] h-4 leading-4 px-1 py-0 bg-primary/20 text-primary uppercase border border-primary/20">Recommended</Badge>
                  )}
                </Button>
              ))}
            </div>
          </Card>
        ))}
        
        {pendingConflicts.length === 0 && (
          <div className="flex flex-col items-center justify-center p-8 text-center gap-3 animate-in fade-in zoom-in duration-500">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-emerald-500">All Conflicts Resolved</p>
              <p className="text-xs text-muted-foreground">The generated XML is now verified and ready for deployment.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
