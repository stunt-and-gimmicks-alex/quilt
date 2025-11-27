import {
    SimpleGrid,
} from "@chakra-ui/react"
import type { Resource } from "@/types/resource.ts"

import {ResourceCard} from "@/components/general/small/resourcecard.tsx";

export interface ResourceCardsProps {
    resources: Resource[];
}

export const ResourceCards = ({resources}: ResourceCardsProps) => {


    return (
        <SimpleGrid minChildWidth="sm" gap={"2"}>
            {resources.map((r) => (
                <ResourceCard record={r} key={r.id} />
            ))}
        </SimpleGrid>
    )
}
