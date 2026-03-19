"use client";
import { Card } from "@/components/ui/card";
import { FileCode2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function HistoryPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Migration History</h1>
        <p className="text-muted-foreground text-sm">Review past XML migrations and associated logs.</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative w-full max-w-sm">
           <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
           <Input placeholder="Search historical logs..." className="pl-9 glass-panel bg-background/50 border-border/50" />
        </div>
      </div>
      <Card className="glass-card">
        <div className="divide-y divide-border/50">
          {[
            { id: "MIG-9281", name: "Legacy_Billing_Core.xml", status: "Completed", time: "2 hours ago" },
            { id: "MIG-9280", name: "Legacy_Auth_Policies.xml", status: "Completed", time: "5 hours ago" },
            { id: "MIG-9279", name: "Legacy_Settings.xml", status: "Failed", time: "1 day ago" },
            { id: "MIG-9278", name: "Old_Database_Config.xml", status: "Completed", time: "2 days ago" },
          ].map((item, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-secondary/20 transition-colors">
              <div className="flex items-center gap-4">
                <FileCode2 className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-primary/70">{item.id}</span>
                    <p className="font-medium text-sm text-zinc-200">{item.name}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                </div>
              </div>
              <div className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${item.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'}`}>
                {item.status}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
