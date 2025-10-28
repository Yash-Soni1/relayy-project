import { Button } from "@/components/ui/button";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { IconType } from "react-icons/lib";
import {cva, type VariantProps} from "class-variance-authority";
import { cn } from "@/lib/utils";


const SidebarItemVariants = cva(
    "flex items-center gap-1.5 justify-start font-normal h-8 px-[18px] text-sm overflow-hidden",
    {
        variants: {
            variant: {
                default: "text-[#f9edffcc]",
                active: "text-[#312C85] font-semibold bg-white/90 hover:bg-white/90"
            },
        },
        defaultVariants: {
            variant: "default"
        }
    },
);


interface SidebarItemProps {
    label: string;
    id: string;
    icon: LucideIcon | IconType;
    variant?: VariantProps<typeof SidebarItemVariants>["variant"];
}

export const SidebarItem = ({
    label,
    id,
    icon: Icon,
    variant
}: SidebarItemProps) => {

    const workspaceId = useWorkspaceId();

    return(
        <Button
            variant={"transparent"}
            size={"sm"}
            asChild
            className={cn(SidebarItemVariants({ variant: variant }), "mb-2")}
        >
            <Link href={`/workspace/${workspaceId}/channels/${id}`}>
                <Icon className="size-3.5 mr-1 shrink-0" />
                <span className="text-sm truncate"> {label} </span>
            </Link>
        </Button>
    )
}