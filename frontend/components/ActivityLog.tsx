"use client";

import { useMigrationStore } from "@/store/useMigrationStore";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";
import { useEffect, useRef } from "react";

export function ActivityLog() {
  const logs = useMigrationStore((state) => state.logs);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  return (
    <div className="h-48 border-t border-border/40 glass-panel flex flex-col items-start w-full relative z-20 overflow-hidden shrink-0">
      <div className="w-full px-4 py-2 border-b border-border/20 bg-background/50 backdrop-blur text-xs font-semibold uppercase tracking-wider text-muted-foreground flex justify-between items-center">
        <span>Activity Log</span>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
      </div>
      <ScrollArea className="flex-1 w-full relative">
        <div className="p-4 space-y-3 font-mono text-sm max-h-full">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-3 group items-start animate-in slide-in-from-left-2 duration-300">
              <div className="mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity whitespace-nowrap text-xs text-muted-foreground">
                [{log.timestamp}]
              </div>
              <div className="flex gap-2 items-start w-full text-zinc-300">
                {log.type === "info" && <Info className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />}
                {log.type === "success" && <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />}
                {log.type === "warning" && <AlertCircle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />}
                {log.type === "error" && <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />}
                <span className="leading-snug break-all">{log.message}</span>
              </div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>
    </div>
  );
}
