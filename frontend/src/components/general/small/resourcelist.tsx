import { useEffect, useState } from "react"
import {
    Box,
    Spinner,
    HStack,
    Text,
    Alert,
    Status,
} from "@chakra-ui/react"
import { listResources } from "@/lib/api/resources.ts"
import type { Resource } from "@/types/resource.ts"

import {ResourceCards} from "@/components/general/medium/resourcecards.tsx";
import {ResourceInventory} from "@/components/content/resources/inventory/resourceInventory.tsx";

type Status = "idle" | "loading" | "ok" | "error"
export interface ResourceListProps {
    type: "cards" | "inventory";
}

export const ResourceList = ({type}: ResourceListProps) => {
    const [status, setStatus] = useState<Status>("idle")
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
    const [resources, setResources] = useState<Resource[]>([])

    useEffect(() => {
        let cancelled = false

        async function load() {
            setStatus("loading")
            setErrorMessage(null)

            try {
                const data = await listResources()
                if (!cancelled) {
                    setResources(data)
                    setStatus("ok")
                }
            } catch (err: any) {
                if (!cancelled) {
                    setStatus("error")
                    setErrorMessage(err?.message ?? "Failed to load resources")
                }
            }
        }

        load()

        return () => {
            cancelled = true
        }
    }, [])

    if (status === "loading" || status === "idle") {
        return (
            <Box py="8">
                <HStack gap="3">
                    <Spinner size="sm" />
                    <Text textStyle="sm">Loading resources…</Text>
                </HStack>
            </Box>
        )
    }

    if (status === "error") {
        return (
            <Box py="8">
                <Alert.Root status="error" variant="subtle">
                    <Alert.Indicator />
                    <Alert.Content>
                        <Alert.Title>Unable to load resources</Alert.Title>
                        <Alert.Description>
                            {errorMessage ?? "Check the backend or network connection."}
                        </Alert.Description>
                    </Alert.Content>
                </Alert.Root>
            </Box>
        )
    }

    return (
        <Box>
            {type  == "cards" ? (
                <ResourceCards resources={resources}/>
            ) : (
                <ResourceInventory resources={resources} />
            )
            }
        </Box>
    )
}
