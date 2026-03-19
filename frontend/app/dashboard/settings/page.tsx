"use client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Workspace Settings</h1>
        <p className="text-muted-foreground text-sm">Manage API keys, user preferences, and enterprise integrations.</p>
      </div>
      
      <Card className="glass-card p-6 space-y-6">
        <div>
          <h3 className="font-semibold text-lg">AI Configuration</h3>
          <p className="text-sm text-muted-foreground mb-4">Set the model context and tuning parameters.</p>
          <div className="space-y-4 max-w-md">
            <div className="space-y-2">
              <Label>Model Provider</Label>
              <Input disabled placeholder="KRIPYA Enterprise Engine (v2.1)" className="bg-background/40 border-border/30 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <Label>OpenAI Fallback Key (Optional)</Label>
              <Input type="password" placeholder="sk-..." className="bg-background/50 border-border/50" />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border/40">
           <h3 className="font-semibold text-lg">Knowledge Base</h3>
           <p className="text-sm text-muted-foreground mb-4">Manage the ChromaDB vector collections.</p>
           <Button variant="outline" className="border-rose-500/20 text-rose-500 hover:bg-rose-500/10">Purge Vector Store</Button>
        </div>
      </Card>
    </div>
  );
}
