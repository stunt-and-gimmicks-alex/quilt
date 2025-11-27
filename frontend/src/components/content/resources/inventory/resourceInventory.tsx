import {
    Icon,
    Status,
    Table
} from '@chakra-ui/react'
import type {Resource} from "@/types/resource.ts";
import {LuEthernetPort} from "react-icons/lu";

export interface ResourceInventoryProps {
    resources: Resource[];
}

export const ResourceInventory = ({resources}: ResourceInventoryProps) => {
    return (
            <Table.ScrollArea maxW={"full"} colorPalette={"brand"}>
                <Table.Root size={"sm"} >
                    <Table.Header>
                        <Table.Row bg={"none"}>
                            <Table.ColumnHeader ></Table.ColumnHeader>
                            <Table.ColumnHeader>Type</Table.ColumnHeader>
                            <Table.ColumnHeader>Name</Table.ColumnHeader>
                            <Table.ColumnHeader>Lifecycle State</Table.ColumnHeader>
                            <Table.ColumnHeader>Created</Table.ColumnHeader>
                            <Table.ColumnHeader>Network Address</Table.ColumnHeader>
                            <Table.ColumnHeader>Parent Device</Table.ColumnHeader>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body bg={"none"}>
                    {resources.map((r) => (
                        <ResourceRow key={r.id} r={r} />
                    ))}
                    </Table.Body>
                </Table.Root>
            </Table.ScrollArea>
    )
}

interface ResourceRowProps {
    r: Resource;
}

const ResourceRow = ({ r }: ResourceRowProps) => {

    const statusColors = (i: string) => {
        switch (i) {
            case 'discovered':
                return 'cyan';
            case 'active':
            case 'healthy':
                return 'green';
            case 'draining':
            case 'warning':
                return 'orange';
            case 'critical':
                return 'pink';
            case 'retired':
            case 'unknown':
                return 'gray';
            default:
                return 'yellow'

        }
    }


    return (
        <Table.Row bg={"none"}>
            <Table.Cell>
                <Status.Root colorPalette={statusColors(r.health_status)}>
                    <Status.Indicator />
                </Status.Root>
            </Table.Cell>
            <Table.Cell>
                <Icon size={"md"}>
                    <LuEthernetPort />
                </Icon>
            </Table.Cell>
            <Table.Cell>{r.spec.identity.name}</Table.Cell>
            <Table.ColumnHeader>{r.lifecycle_state}</Table.ColumnHeader>
            <Table.ColumnHeader>{r.created}</Table.ColumnHeader>
            <Table.ColumnHeader>{r.spec.networking?.addresses}</Table.ColumnHeader>
            <Table.ColumnHeader>{r.parent_id}</Table.ColumnHeader>
        </Table.Row>
    )
}
