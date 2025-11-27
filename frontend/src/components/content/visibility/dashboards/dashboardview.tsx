import {Heading, SimpleGrid,Stack} from '@chakra-ui/react'
import {StatCard} from "@/components/content/visibility/dashboards/stat-card.tsx";
import {functionCallsData, relayRequestsData, totalGasUsedData} from "./data";
import {Simplepie} from "@/components/content/visibility/dashboards/simple-pie.tsx";
import {ResourceList} from "@/components/general/small/resourcelist.tsx";


export const Dashboardview = () => {
    return (
        <Stack gap="8" padding="4">
            <Heading>Overview</Heading>
            <SimpleGrid gap="8" columns={{ base: 1, md: 3 }}>
                <StatCard title="Relay Requests" data={relayRequestsData} />
                <StatCard title="Function Calls" data={functionCallsData} />
                <StatCard title="Total Gas Used" data={totalGasUsedData} />
            </SimpleGrid>
            <SimpleGrid gap="8" columns={{ base: 1, md: 3 }}>
                <Simplepie  />
                <Simplepie  />
                <Simplepie  />
            </SimpleGrid>
            <ResourceList type={"cards"} />
        </Stack>
    )
}
