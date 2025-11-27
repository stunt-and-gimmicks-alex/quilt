import {ResourceList} from "@/components/general/small/resourcelist.tsx";
import type {Resource} from "@/types/resource.ts";
import {ResourceManagement} from "@/components/content/resources/inventory/resourcemanagement.tsx";

export interface InventoryViewProps {
    resources: Resource[];
}



export const InventoryView = () => {
    return (
        <>
            <ResourceList type={"inventory"} />
        </>
    )
}
