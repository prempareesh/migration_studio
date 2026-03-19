"use client";

import { useMigrationStore, RequiredFiles } from "@/store/useMigrationStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FileUp, File as FileIcon, CheckCircle2, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { useRef } from "react";

interface FileUploadCardProps {
  id: keyof RequiredFiles;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function FileUploadCard({ id, title, description, icon }: FileUploadCardProps) {
  const status = useMigrationStore((state) => state.files[id]);
  const fileObj = useMigrationStore((state) => state.fileObjects[id]);
  const setFileObject = useMigrationStore((state) => state.setFileObject);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFileObject(id, file);
      toast.success(`${title} attached`, {
        description: "File ready for upload pipeline."
      });
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFileObject(id, null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <Card className={`glass-card overflow-hidden transition-all duration-300 ${status === 'completed' ? 'border-primary/50 bg-primary/5' : 'hover:border-primary/30'}`}>
      <CardContent className="p-5 flex flex-col items-center justify-center text-center gap-3 relative min-h-[160px]">
        {status === 'completed' && (
          <div className="absolute top-3 right-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <button onClick={handleRemove} className="text-muted-foreground hover:text-red-400">
               <X className="w-4 h-4" />
            </button>
          </div>
        )}
        
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${status === 'completed' ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'}`}>
          {status === 'uploading' ? (
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          ) : (
             icon || <FileUp className="w-6 h-6" />
          )}
        </div>
        
        <div className="space-y-1">
          <h3 className="font-semibold text-sm">{title}</h3>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>

        {status !== 'completed' && status !== 'uploading' && (
          <div className="w-full mt-4">
            <input 
              type="file" 
              ref={inputRef}
              onChange={handleFileChange} 
              className="hidden" 
              accept=".xml,.xsd,.txt,.md,.json"
            />
            <Button 
              variant="default" 
              size="sm" 
              className="w-full text-xs font-semibold py-4" 
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
            >
              Upload File
            </Button>
          </div>
        )}
        
        {status === 'uploading' && (
          <div className="w-full mt-2 space-y-1">
            <Progress value={65} className="h-1.5" />
            <p className="text-[10px] text-muted-foreground text-right w-full">Uploading...</p>
          </div>
        )}

        {status === 'completed' && fileObj && (
          <div className="w-full mt-2 flex items-center justify-center gap-1.5 text-xs text-muted-foreground bg-background/50 py-1.5 rounded border border-border/50">
            <FileIcon className="w-3.5 h-3.5" />
            <span className="truncate max-w-[120px]">{fileObj.name}</span>
            <span className="text-[10px] opacity-70 ml-1">{(fileObj.size / 1024).toFixed(1)} KB</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
