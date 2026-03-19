import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, FileCode2, Route, Activity } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        <p className="text-muted-foreground text-sm">Monitor your XML migration tasks and analytics.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Migrations</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">12</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <ArrowUpRight className="h-3 w-3 text-emerald-500 mr-1" />
              +2% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Nodes Processed</CardTitle>
            <FileCode2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">54,231</div>
            <p className="text-xs text-muted-foreground mt-1">Across 14 projects</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Conflicts Resolved</CardTitle>
            <Route className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">1,429</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <span className="text-emerald-500 font-medium mr-1">98%</span> AI automated
            </p>
          </CardContent>
        </Card>
      </div>
      
      <h2 className="text-xl font-bold tracking-tight mt-8 mb-4">Recent Migrations</h2>
      
      <Card className="glass-card">
        <div className="divide-y divide-border/50">
          {[
            { name: "Legacy_Billing_Core.xml", status: "Completed", time: "2 hours ago" },
            { name: "Legacy_Auth_Policies.xml", status: "Completed", time: "5 hours ago" },
            { name: "Legacy_Settings.xml", status: "Failed", time: "1 day ago" },
            { name: "Old_Database_Config.xml", status: "Completed", time: "2 days ago" },
          ].map((item, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-secondary/20 transition-colors">
              <div className="flex items-center gap-4">
                <FileCode2 className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm text-zinc-200">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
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
