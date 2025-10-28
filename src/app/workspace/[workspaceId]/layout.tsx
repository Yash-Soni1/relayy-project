"use client";

import { 
  ResizableHandle, 
  ResizablePanel,
  ResizablePanelGroup
} from "@/components/ui/resizable";

import { Sidebar } from "./sidebar";
import { Toolbar } from "./toolbar";
import { WorkspaceSidebar } from "./workspace-sidebar";

interface WorkspaceIDLayoutProps {
  children: React.ReactNode;
}

const WorkspaceIDLayout = ({ children }: WorkspaceIDLayoutProps) => {
  return (
    <div className="h-full">
      <Toolbar />
      <div className="flex h-[calc(100vh-48px)]">
        <Sidebar />
        <ResizablePanelGroup direction="horizontal" autoSaveId="ys-worskpace-layout">
          <ResizablePanel defaultSize={20} minSize={15} maxSize={25} className="bg-amber-800">
            <WorkspaceSidebar />
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel minSize={20}>
          {children}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

export default WorkspaceIDLayout;