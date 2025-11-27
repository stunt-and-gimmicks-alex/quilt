'use client'

import {
    Alert,
    Box,
    Heading,
    Spinner, Stack,
} from '@chakra-ui/react'
import {useEffect, useMemo, useState} from 'react'
import {
    LuHeart, LuHeartCrack, LuHeartOff, LuHeartPulse,
    LuImage,
    LuMonitorDown, LuMonitorOff,
    LuMonitorPlay,
    LuMonitorUp, LuMonitorX,
} from 'react-icons/lu'
import * as LuIcons from "react-icons/lu"

import {
    listResourceVendors,
    listResourcePrimaryKinds,
    listResourceLifecycleAgg,
    listResourceHealthAgg,
    listKinds, type ResourceVendor, type KindRecord, type ResourcePrimaryKindAgg, type ResourceLifecycleAgg,
    type ResourceHealthAgg,
} from "@/lib/api/resources"

import { SearchBarTrigger, SearchDialog } from './search'
import {SiUbiquiti} from "react-icons/si";
import {FilterSelect} from "@/components/general/medium/filterselect.tsx";
import {ResourceManagement} from "@/components/content/resources/inventory/resourcemanagement.tsx";


export const InventoryMenu = () => {
    return (
            <SidebarContent />
    )
}

const SidebarContent = () => {
    const [openSearchDialog, setOpenSearchDialog] = useState(false)


    const [vendors, setVendors] = useState<ResourceVendor[]>([])
    const [kinds, setKinds] = useState<KindRecord[]>([])
    const [primaryKinds, setPrimaryKinds] = useState<ResourcePrimaryKindAgg[]>([])
    const [lifecycleAgg, setLifecycleAgg] = useState<ResourceLifecycleAgg[]>([])
    const [healthAgg, setHealthAgg] = useState<ResourceHealthAgg[]>([])

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const [vendorValue, setVendorValue] = useState<string[]>([])
    const [primaryKindsValue, setPKValue] = useState<string[]>([])
    const [lifecycleValue, setLCValue] = useState<string[]>([])
    const [healthValue, setHealthValue] = useState<string[]>([])

    /* Primary Kinds Aggregation enrichment to link the primaryKindsAgg data to the kinds data */
    const kindsById = useMemo(() => {
        const map = new Map<string, KindRecord>()
        kinds.forEach((k) => {
            map.set(k.id, k)
            // or map.set(k.label, k) if primary_kind points at label instead of id
        })
        return map
    }, [kinds])
    type PrimaryKindItem = ResourcePrimaryKindAgg & {
        kindMeta?: KindRecord | null
    }
    const primaryKindItems: PrimaryKindItem[] = useMemo(
        () =>
            primaryKinds.map((pk) => ({
                ...pk,
                kindMeta: kindsById.get(pk.primary_kind) ?? null,
            })),
        [primaryKinds, kindsById],
    )


    useEffect(() => {
        let cancelled = false

        async function load() {
            try {
                const [
                    vendorsRes,
                    kindsRes,
                    primaryKindsRes,
                    lifecycleRes,
                    healthRes,
                ] = await Promise.all([
                    listResourceVendors(),
                    listKinds(),
                    listResourcePrimaryKinds(),
                    listResourceLifecycleAgg(),
                    listResourceHealthAgg(),
                ])

                if (cancelled) return

                setVendors(vendorsRes)
                setKinds(kindsRes)
                setPrimaryKinds(primaryKindsRes)
                setLifecycleAgg(lifecycleRes)
                setHealthAgg(healthRes)
                setLoading(false)
            } catch (e: any) {
                if (!cancelled) {
                    setError(e.message ?? "Failed to load sidebar data")
                    setLoading(false)
                }
            }
        }

        load()
        return () => {
            cancelled = true
        }
    }, [])

    // --- UI states ---
    if (loading) {
        return (
            <Box p="6" textAlign="center">
                <Spinner size="lg" color="brand.solid" />
            </Box>
        )
    }

    if (error) {
        return (
            <Box p="4">
                <Alert.Root status="error" variant="surface">
                    <Alert.Indicator />
                    <Alert.Content>
                        <Alert.Title>Couldn’t load filters</Alert.Title>
                        <Alert.Description>
                            {error}
                        </Alert.Description>
                    </Alert.Content>
                </Alert.Root>
            </Box>
        )
    }


    const vendorIcon = (v: string) => {
        switch (v) {
            case 'ubiquiti':
                return SiUbiquiti;
            default:
                return LuImage;
        }
    }

    const lifecycleIcon = (l: string) => {
        switch (l) {
            case 'discovered':
                return LuMonitorUp;
            case 'active':
                return LuMonitorPlay;
            case 'draining':
                return LuMonitorDown;
            case 'retired':
                return LuMonitorX;
            default:
                return LuMonitorOff;
        }
    }

    const healthIcon = (h: string) => {
        switch (h) {
            case 'healthy':
                return LuHeart;
            case 'warning':
                return LuHeartPulse;
            case 'critical':
                return LuHeartCrack;
            case 'unknown':
                return LuHeartOff;
            default:
                return LuHeartOff;
        }
    }



    return (
        <Box h="full" overflowY="auto" pt="4" pb="10">
            <Stack gap="3" align="flex-start">
                <Heading as={"h4"} textStyle={"sm"}>
                    Filter Inventory:
                </Heading>
                <Box w="full" hideBelow="lg">
                    <SearchBarTrigger
                        hideKbd
                        px="4"
                        rounded="none"
                        border="0"
                        onClick={() => setOpenSearchDialog(true)}
                        borderBottomWidth={"1px"}
                        borderBottomStyle={"solid"}
                        borderBottomColor={"brand.muted"}
                    />
                    <SearchDialog
                        open={openSearchDialog}
                        onOpenChange={(details) => setOpenSearchDialog(details.open)}
                    />
                </Box>
                <Box w="full" borderTop={"1px"} border={"1px"} borderColor={"border"} borderStyle={"solid"}>
                    <FilterSelect<ResourceVendor>
                        items={vendors}
                        placeholder="Filter by Brand"
                        value={vendorValue}
                        onChange={setVendorValue}
                        getLabel={(v) => v.vendor}
                        getValue={(v) => v.id}
                        getCount={(v) => v.total_resources}
                        getIcon={(v) => vendorIcon(v.vendor)}
                    />
                </Box>
                <Box w="full" borderTop={"1px"} border={"1px"} borderColor={"border"} borderStyle={"solid"}>
                    <FilterSelect<PrimaryKindItem>
                        items={primaryKindItems}
                        placeholder="Filter by Device Kind"
                        value={primaryKindsValue}
                        onChange={setPKValue}
                        getLabel={(pk) => pk.kindMeta?.label ?? pk.primary_kind}
                        getValue={(pk) => pk.primary_kind}
                        getCount={(pk) => pk.total_resources}
                        getIcon={(pk) => {
                            const iconName = pk.kindMeta?.icon;
                            if (!iconName) return LuImage;

                            const Icon = (LuIcons as Record<string, React.ComponentType<any>>)[iconName];
                            return Icon ?? LuImage;
                        }}
                    />
                </Box>
                <Box w="full" borderTop={"1px"} border={"1px"} borderColor={"border"} borderStyle={"solid"}>
                    <FilterSelect<ResourceLifecycleAgg>
                        items={lifecycleAgg}
                        placeholder="Filter by Lifecycle Stage"
                        value={lifecycleValue}
                        onChange={setLCValue}
                        getLabel={(lc) => lc.lifecycle_state}
                        getValue={(lc) => lc.lifecycle_state}
                        getCount={(lc) => lc.total_resources}
                        getIcon={(lc) => lifecycleIcon(lc.lifecycle_state)}
                    />
                </Box>
                <Box w="full" borderTop={"1px"} border={"1px"} borderColor={"border"} borderStyle={"solid"}>
                    <FilterSelect<ResourceHealthAgg>
                        items={healthAgg}
                        placeholder="Filter by Health"
                        value={healthValue}
                        onChange={setHealthValue}
                        getLabel={(h) => h.health_status}
                        getValue={(h) => h.health_status}
                        getCount={(h) => h.total_resources}
                        getIcon={(h) => healthIcon(h.health_status)}
                    />
                </Box>
            </Stack>
            <Stack gap="2" align="flex-start" mt={"6"}>
                <ResourceManagement />
            </Stack>
        </Box>
    )
}
