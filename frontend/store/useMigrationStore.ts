import { create } from 'zustand';

export type FileUploadStatus = 'pending' | 'uploading' | 'completed' | 'error';
export type MigrationStep = 'upload' | 'analyze' | 'map' | 'validate' | 'fix' | 'completed';

export interface RequiredFiles {
  oldXml: FileUploadStatus;
  oldXsd: FileUploadStatus;
  newXsd: FileUploadStatus;
  changeLog: FileUploadStatus;
  releaseNotes: FileUploadStatus;
}

interface ActivityLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

interface Conflict {
  id: string;
  legacyAttribute: string;
  options: string[];
  recommended: string;
  resolvedWith?: string;
}

interface MigrationState {
  // File Upload State
  files: RequiredFiles;
  fileObjects: Record<keyof RequiredFiles, File | null>;
  setFileObject: (filename: keyof RequiredFiles, file: File | null) => void;
  updateFileStatus: (filename: keyof RequiredFiles, status: FileUploadStatus) => void;
  allFilesUploaded: () => boolean;
  
  // Pipeline State
  currentStep: MigrationStep;
  setStep: (step: MigrationStep) => void;
  
  // Logs
  logs: ActivityLog[];
  addLog: (message: string, type?: ActivityLog['type']) => void;
  
  // Conflicts
  conflicts: Conflict[];
  resolveConflict: (id: string, resolution: string) => void;
  
  // Editor State
  oldXmlContent: string;
  newXmlContent: string;
  setXmlContents: (oldContent: string, newContent: string) => void;
}

export const useMigrationStore = create<MigrationState>((set, get) => ({
  files: {
    oldXml: 'pending',
    oldXsd: 'pending',
    newXsd: 'pending',
    changeLog: 'pending',
    releaseNotes: 'pending',
  },
  fileObjects: {
    oldXml: null,
    oldXsd: null,
    newXsd: null,
    changeLog: null,
    releaseNotes: null,
  },
  setFileObject: (filename, file) => set((state) => ({
    fileObjects: { ...state.fileObjects, [filename]: file },
    files: { ...state.files, [filename]: file ? 'completed' : 'pending' }
  })),
  updateFileStatus: (filename, status) => {
    set((state) => ({
      files: { ...state.files, [filename]: status }
    }));
    // Auto-add log for file status updates
    if (status === 'completed') {
       get().addLog(`Successfully processed ${filename}`, 'success');
    }
  },
  allFilesUploaded: () => {
    const { files } = get();
    return Object.values(files).every(status => status === 'completed');
  },
  
  currentStep: 'upload',
  setStep: (step) => set({ currentStep: step }),
  
  logs: [
    { id: 'init', timestamp: new Date().toLocaleTimeString(), message: 'System initialized. Waiting for files.', type: 'info' }
  ],
  addLog: (message, type = 'info') => set((state) => ({
    logs: [...state.logs, { id: Date.now().toString() + Math.random(), timestamp: new Date().toLocaleTimeString(), message, type }]
  })),
  
  conflicts: [
    {
      id: 'c1',
      legacyAttribute: 'ColorType',
      options: ['ThemeColor', 'StyleColor'],
      recommended: 'ThemeColor'
    },
    {
      id: 'c2',
      legacyAttribute: 'DisplayFormat',
      options: ['GridLayout', 'ListLayout', 'AutoDetect'],
      recommended: 'AutoDetect'
    }
  ],
  resolveConflict: (id, resolution) => {
    set((state) => ({
      conflicts: state.conflicts.map(c => c.id === id ? { ...c, resolvedWith: resolution } : c)
    }));
    get().addLog(`Conflict resolved with ${resolution}`, 'success');
  },
  
  oldXmlContent: `<?xml version="1.0" encoding="UTF-8"?>
<site version="1.0">
  <settings ColorType="blue" DisplayFormat="grid" />
  <modules>
    <feature name="Auth" enabled="true" />
    <feature name="LegacyBilling" enabled="true" />
  </modules>
</site>`,
  newXmlContent: `<?xml version="1.0" encoding="UTF-8"?>
<site version="2.0">
  <settings ThemeColor="blue" AutoDetect="true" />
  <services>
    <service name="AuthV2" active="true" />
    <!-- LegacyBilling has been deprecated -->
  </services>
</site>`,
  setXmlContents: (oldContent, newContent) => set({ oldXmlContent: oldContent, newXmlContent: newContent }),
}));
