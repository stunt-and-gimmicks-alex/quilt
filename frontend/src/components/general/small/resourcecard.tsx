import {
    Box,
    Heading,
    HStack,
    Icon,
    Card,
    Breadcrumb,
    Badge,
    Group,
    IconButton,
} from "@chakra-ui/react"
import {
    LuEthernetPort,
    LuEye,
    LuHardDriveDownload,
    LuHardDriveUpload,
    LuMapPinCheck,
    LuPlay, LuRefreshCw,
    LuSquare
} from "react-icons/lu";
import type {Resource} from "@/types/resource";

export interface ResourceCardProps {
    record: Resource
}

export const ResourceCard = ({record}: ResourceCardProps) => {
    const r = record;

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

    const quickActions = [
        { value: 'examine', label: 'Examine', icon: LuEye },
        { value: 'stop', label: 'Stop', icon: LuSquare },
        { value: 'start', label: 'Start', icon: LuPlay },
        { value: 'reboot', label: 'Reboot', icon: LuRefreshCw },
    ]

    return (
        <Card.Root
            variant={"subtle"}
            size={"sm"}
            maxW={"md"}
            bg={{
                _hover: "brand.bgmuted",
            }}
            flexDirection={"row"}
            overflow={"hidden"}
            px={"4"}
            alignItems={"center"}
            gap={"2"}
        >
            <Icon
                size={"xl"}
                color={statusColors(r.lifecycle_state)}
            >
                <LuEthernetPort />
            </Icon>
            <Box>
                <Card.Header>
                    <Card.Description>
                        <Breadcrumb.Root size={"sm"}>
                            <Breadcrumb.List>
                                <Breadcrumb.Item>
                                    <Breadcrumb.Link>
                                        <HStack>
                                            <LuHardDriveUpload />
                                            {r.parent_id ? (
                                                r.parent_id
                                            ) : (
                                                "No Upstream"
                                            )}
                                        </HStack>
                                    </Breadcrumb.Link>
                                </Breadcrumb.Item>
                                <Breadcrumb.Separator />
                                <Breadcrumb.Item>
                                    <Breadcrumb.CurrentLink >
                                        <LuMapPinCheck />
                                    </Breadcrumb.CurrentLink>
                                </Breadcrumb.Item>
                                <Breadcrumb.Separator />
                                <Breadcrumb.Item>
                                    <Breadcrumb.Link>
                                        <LuHardDriveDownload />
                                        {r.children_ids?.length ? (
                                            r.children_ids?.length > 1 ? (
                                                r.children_ids?.length + " Downstream"
                                            ) : (
                                                r.children_ids
                                            )
                                        ) : (
                                            "No Downstream"
                                        )
                                        }
                                    </Breadcrumb.Link>
                                </Breadcrumb.Item>
                            </Breadcrumb.List>
                        </Breadcrumb.Root>
                    </Card.Description>
                    <Card.Title>
                        <HStack
                            gap={"2"}
                            alignItems={"center"}
                        >
                            <Heading as={"h4"} size={"md"}>
                                {r.spec.identity.name}
                            </Heading>
                            <Badge
                                colorPalette={statusColors(r.health_status)}
                            >
                                {r.health_status}
                            </Badge>
                        </HStack>
                    </Card.Title>
                    <Card.Description>
                        <HStack gap={"2"} >
                            <Group attached>
                                <Badge
                                    variant="plain"
                                    colorPalette="gray"
                                    color={"brand.fgsubtle"}
                                >
                                    Device:
                                </Badge>
                                <Badge
                                    variant="subtle"
                                    colorPalette="gray"
                                    color={"brand.fgmuted"}
                                >
                                    {r.spec.classification.type.vendor} {r.spec.classification.type.model}
                                </Badge>
                            </Group>
                            <Group attached>
                                <Badge
                                    variant="plain"
                                    colorPalette="gray"
                                    color={"brand.fgsubtle"}
                                >
                                    ID
                                </Badge>
                                <Badge
                                    variant="subtle"
                                    colorPalette="gray"
                                    color={"brand.fgmuted"}
                                >
                                    {r.id}
                                </Badge>
                            </Group>
                        </HStack>
                    </Card.Description>
                </Card.Header>
                <Card.Footer>
                    <Group
                        attached
                        grow
                        align="center"
                        textStyle={"2xs"}
                        mt={"1"}
                    >
                        {quickActions.map((option) => (
                            <IconButton
                                key={option.value}
                                value={option.value}
                                aria-label={option.label}
                                variant={"ghost"}
                                size={"2xs"}
                            >
                                <option.icon />
                            </IconButton>
                        ))}
                    </Group>
                </Card.Footer>
            </Box>
        </Card.Root>
    )
}
