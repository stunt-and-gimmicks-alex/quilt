import {createTreeCollection, Highlight, TreeView, Input, Stack, useFilter,} from "@chakra-ui/react";
import { useState } from "react";
import {LuCctv, LuEthernetPort, LuHardDrive, LuRouter} from "react-icons/lu";


export const Dashmenu = () => {

    const [collection, setCollection] = useState(initialCollection)
    const [expanded, setExpanded] = useState<string[]>([])
    const [query, setQuery] = useState("")

    const { contains } = useFilter({ sensitivity: "base" })

    const search = (search: string) => {
        setQuery(search)
        const nextCollection = initialCollection.filter((node) =>
            contains(node.name, search),
        )

        // update collection
        setCollection(nextCollection)

        // expand all branches
        setExpanded(nextCollection.getBranchValues())
    }

    return (
        <Stack gap="3">
            <Input
                size="sm"
                placeholder="Search for files: 'react'"
                onChange={(e) => search(e.target.value)}
            />

            <TreeView.Root
                collection={collection}
                expandedValue={expanded}
                onExpandedChange={(details) => setExpanded(details.expandedValue)}
            >
                <TreeView.Label srOnly>Tree</TreeView.Label>
                <TreeView.Tree>
                    <TreeView.Node
                        indentGuide={<TreeView.BranchIndentGuide />}
                        render={({ node, nodeState }) =>
                            nodeState.isBranch ? (
                                <TreeView.BranchControl>
                                    <TreeViewNodeIcon type={node.type} />
                                    <TreeView.BranchText>
                                        <Highlight
                                            query={[query]}
                                            styles={{ bg: "gray.emphasized" }}
                                        >
                                            {node.name}
                                        </Highlight>
                                    </TreeView.BranchText>
                                </TreeView.BranchControl>
                            ) : (
                                <TreeView.Item>
                                    <TreeViewNodeIcon type={node.type} />
                                    <TreeView.ItemText>
                                        <Highlight
                                            query={[query]}
                                            styles={{ bg: "gray.emphasized" }}
                                        >
                                            {node.name}
                                        </Highlight>
                                    </TreeView.ItemText>
                                </TreeView.Item>
                            )
                        }
                    />
                </TreeView.Tree>
            </TreeView.Root>
        </Stack>
    )
}

const TreeViewNodeIcon = (props: { type: Node["type"] }) => {
    switch (props.type) {
        case "switch":
            return <LuRouter />
        case "port":
            return <LuEthernetPort />
        case "storage":
            return <LuHardDrive />
        case "camera":
            return <LuCctv />
        default:
            return null
    }
}

interface Node {
    type?: "switch" | "port" | "storage" | "camera"
    id: string
    name: string
    children?: Node[]
}

const initialCollection = createTreeCollection<Node>({
    nodeToValue: (node) => node.id,
    nodeToString: (node) => node.name,
    rootNode: {
        id: "ROOT",
        name: "",
        children: [
            {
                id: "switch",
                name: "Switch",
                type: "switch",
                children: [
                    {id: "switch/cisco_abs123", type: "switch", name: "Cisco ABC123"},
                    {id: "switch/ubiquiti-usw-xg-8-pro", type: "switch", name: "Ubiquiti XG 8 Pro"},
                    {
                        id: "switch/netgear-gs789",
                        name: "Netgear GS789",
                        type: "switch",
                        children: [
                            {id: "switch/netgear-gs789/port_1", type: "port", name: "Port 1"},
                            {id: "switch/netgear-gs789/port_2", type: "port", name: "Port 2"},
                        ],
                    },
                ],
            },
            {
                id: "storage",
                name: "Storage",
                type: "storage",
                children: [
                    {id: "storage/nas", type: "storage", name: "TrueNAS"},
                    {id: "storage/drive", type: "storage", name: "Synology"},
                ],
            },
            {id: "camera_1", type: "camera", name: "Camera 1"},
            {id: "camera_2", type: "camera", name: "Camera 2"},
            {id: "camera_3", type: "camera", name: "Camera 3"},
            {id: "camera_4", type: "camera", name: "Camera 4"},
            {id: "camera_5", type: "camera", name: "Camera 5"},
        ],
    },
})
