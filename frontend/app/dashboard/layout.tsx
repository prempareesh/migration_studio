import { Sidebar } from "@/components/Sidebar";
import { TopNavbar } from "@/components/TopNavbar";
import { ActivityLog } from "@/components/ActivityLog";
import { AIChatAssistant } from "@/components/AIChatAssistant";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <TopNavbar />
        <main className="flex-1 flex overflow-hidden relative">
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 relative bg-black/20">
              {children}
            </div>
            <ActivityLog />
          </div>
          <AIChatAssistant />
        </main>
      </div>
    </div>
  );
}
