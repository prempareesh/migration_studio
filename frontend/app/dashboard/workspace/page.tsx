"use client";

import { FileUploadCard } from "@/components/FileUploadCard";
import { MigrationPipeline } from "@/components/MigrationPipeline";
import { useMigrationStore } from "@/store/useMigrationStore";
import { Button } from "@/components/ui/button";
import { FileCode, FileText, Database, Play, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { migrateAPI } from "@/services/api";

export default function WorkspacePage() {
  const allFilesUploaded = useMigrationStore((state) => state.allFilesUploaded());
  const setStep = useMigrationStore((state) => state.setStep);
  const addLog = useMigrationStore((state) => state.addLog);
  const { fileObjects, updateFileStatus, setXmlContents, currentStep } = useMigrationStore();
  const [isMigrating, setIsMigrating] = useState(false);
  const router = useRouter();
  
  const filesStatus = useMigrationStore((state) => state.files);

  const handleStartMigration = async () => {
    setIsMigrating(true);
    toast.info("Migration Pipeline Started");
    addLog("Initiating core migration pipeline sequence.", "info");
    
    // Set all to uploading
    (['oldXml', 'oldXsd', 'newXsd', 'changeLog', 'releaseNotes'] as const).forEach(key => updateFileStatus(key, 'uploading'));

    try {
      setStep('upload');
      addLog("Transmitting securely to FastApi Migration Engine...", "info");
      
      const formData = new FormData();
      if (fileObjects.oldXml) formData.append('old_xml', fileObjects.oldXml);
      if (fileObjects.oldXsd) formData.append('old_xsd', fileObjects.oldXsd);
      if (fileObjects.newXsd) formData.append('new_xsd', fileObjects.newXsd);
      if (fileObjects.changeLog) formData.append('changelog', fileObjects.changeLog);
      if (fileObjects.releaseNotes) formData.append('release_notes', fileObjects.releaseNotes);

      // Perform unified upload + migrate
      const migrateData = await migrateAPI(formData);
      
      (['oldXml', 'oldXsd', 'newXsd', 'changeLog', 'releaseNotes'] as const).forEach(key => updateFileStatus(key, 'completed'));
      addLog("Files uploaded successfully. Launching Agent.", "success");
      
      setStep('analyze');
      addLog("Analyzing schema structures for discrepancies.", "info");
      await new Promise(r => setTimeout(r, 1000));
      
      setStep('map');
      addLog("Mapping legacy XML nodes to new schema architecture.", "info");
      await new Promise(r => setTimeout(r, 1000));

      setStep('validate');
      addLog("Validating mapped configuration against strict target rules.", "info");

      setStep('fix');
      addLog("AI resolving schema validation warnings automatically.", "info");
      await new Promise(r => setTimeout(r, 1500));
      
      if (migrateData.result?.final_valid_xml) {
        setXmlContents(
          "<!-- Original legacy XML mapped... -->\n<site version='1.0'></site>", 
          migrateData.result.final_valid_xml
        );
      }

      setStep('completed');
      addLog("Migration successful. Proceed to Diff Viewer.", "success");
      setIsMigrating(false);
      toast.success("Migration complete! Redirecting to Diff Viewer.");
      
      setTimeout(() => {
        router.push('/dashboard/diff');
      }, 1500);

    } catch (e: any) {
      setIsMigrating(false);
      toast.error("Migration Error Pipeline halted", { description: e.message });
      addLog(`Fatal error during pipeline execution: ${e.message}`, "error");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto pb-12">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Migration Workspace</h1>
        <p className="text-muted-foreground text-sm mt-1">
          {currentStep === 'completed' 
            ? "Migration Pipeline completed successfully. Proceeding with results." 
            : "Upload required configuration files to begin the AI migration pipeline."}
        </p>
      </div>

      <div className="glass-card rounded-2xl p-6 lg:p-10 border border-primary/20">
        <MigrationPipeline />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <FileUploadCard id="oldXml" title="Old XML" description="Legacy site.xml configuration" icon={<FileCode className="w-6 h-6" />} />
        <FileUploadCard id="oldXsd" title="Old XSD Schema" description="Legacy validation schema" icon={<Database className="w-6 h-6" />} />
        <FileUploadCard id="newXsd" title="New XSD Schema" description="Target validation schema" icon={<Database className="w-6 h-6 text-primary" />} />
        <FileUploadCard id="changeLog" title="Change Log" description="Version diff reference" icon={<FileText className="w-6 h-6" />} />
        <FileUploadCard id="releaseNotes" title="Release Notes" description="Context for AI resolution" icon={<FileText className="w-6 h-6" />} />
      </div>

      <div className="glass-panel-top rounded-t-2xl p-6 border-x border-border/40 space-y-4">
        <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mr-auto mb-2">Pre-flight Checklist</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
          {Object.entries(filesStatus).map(([key, val]) => (
            <div key={key} className={`flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-md border transition-all ${val === 'completed' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-background/50 border-border/50 text-muted-foreground'}`}>
              <CheckCircle2 className={`w-3.5 h-3.5 ${val === 'completed' ? 'opacity-100' : 'opacity-30'}`} />
              {key === 'oldXml' ? 'Old XML' : key === 'oldXsd' ? 'Old Schema' : key === 'newXsd' ? 'New Schema' : key === 'changeLog' ? 'Changelog' : 'Release Notes'}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border/40">
          <p className="text-sm text-muted-foreground">
            {allFilesUploaded ? "All inputs validated. System is ready." : "Upload all 5 required files to enable migration."}
          </p>
          <Button 
            size="lg" 
            onClick={handleStartMigration} 
            disabled={!allFilesUploaded || isMigrating}
            className={`px-8 gap-2 shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-all ${allFilesUploaded && !isMigrating ? 'animate-pulse hover:animate-none' : ''}`}
          >
            {isMigrating ? "Processing Pipeline..." : "Start AI Migration"}
            {isMigrating ? <span className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
