
import { Button } from "@/components/ui/button";
import { useGetWorkspace } from "@/features/workspaces/api/use-get-workspace";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { Info, SearchIcon } from "lucide-react";

export const Toolbar = () => {
    const workspaceId = useWorkspaceId();
    const { data} = useGetWorkspace({ id: workspaceId });

    return (
        <nav className="h-12 bg-indigo-950 text-white flex items-center justify-between  p-1.5">
            <div className="flex-1" />
            <div className="min-w-[240px] max-[642px] grow-[2] shrink">
                <Button size={"sm"} className="bg-accent/25 hover:bg-accent-25 w-full justify-start h-8 px-2">
                    <SearchIcon className="size-5 mr-2" />
                    <span className="text-white text-sm">Search {data?.name}</span>
                </Button>
            </div>
            <div className="ml-auto flex-1 flex items-center justify-end ">
                <Button variant={"transparent"} size={"iconSm"}>
                    <Info className="size-5 text-white" />
                </Button>
            </div>
        </nav>
    );
};