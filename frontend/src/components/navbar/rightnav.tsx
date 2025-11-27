import {
    Avatar,
    Badge,
    Box,
    Button, Circle,
    CloseButton,
    Dialog,
    Float,
    HStack,
    Icon,
    Input,
    InputGroup,
    Menu,
    Popover,
    Portal,
    Table,
    useDialog,
} from "@chakra-ui/react";
import {LuBell, LuDoorOpen, LuReceiptText, LuSearch, LuUser,} from "react-icons/lu";
import {useRef, useState} from "react";
import {ColorModeButton} from "@/components/ui/color-mode.tsx";


export const Rightnav = () => {
    const dialog = useDialog()
    const [value, setValue] = useState("")
    const inputRef = useRef<HTMLInputElement | null>(null)
    const [alertOpen, setAlertOpen] = useState(false)

    const endElement = value ? (
        <CloseButton
            size="xs"
            onClick={() => {
                setValue("")
                inputRef.current?.focus()
            }}
            me="-2"
        />
    ) : undefined

    return (
        <HStack>
            <Dialog.RootProvider
                value={dialog}
                placement={"top"}
                motionPreset="slide-in-bottom"
                lazyMount
            >
                <Dialog.Trigger asChild>
                    <Button variant="plain"><Icon size={"md"}><LuSearch /></Icon></Button>
                </Dialog.Trigger>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Body>
                                <InputGroup startElement={<Icon size={"2xl"}><LuSearch /></Icon>} endElement={endElement}>
                                    <Input
                                        size={"2xl"}
                                        variant={"flushed"}
                                        ref={inputRef}
                                        placeholder="search..."
                                        value={value}
                                        onChange={(e) => {
                                            setValue(e.currentTarget.value)
                                        }}
                                    />
                                </InputGroup>
                            </Dialog.Body>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.RootProvider>
            <Popover.Root open={alertOpen} onOpenChange={(e) => setAlertOpen(e.open)}>
                <Popover.Trigger asChild>
                    <Button size="md" variant="plain">
                        <Icon size={"md"}>
                            <LuBell />
                        </Icon>
                        <Float placement="bottom-end" offsetX="3" offsetY="2">
                            <Circle
                                bg="green.500"
                                size="10px"
                                outline="0.2em solid"
                                outlineColor="bg"
                            />
                        </Float>
                    </Button>
                </Popover.Trigger>
                <Portal>
                    <Popover.Positioner>
                        <Popover.Content>
                            <Popover.Arrow />
                            <Popover.Body>
                                <Table.Root size="sm" interactive>
                                    <Table.Body>
                                        <Table.Row >
                                            <Table.Cell><Badge>Item</Badge></Table.Cell>
                                            <Table.Cell>Some information about the item</Table.Cell>
                                            <Table.Cell textAlign="end">03:23:41</Table.Cell>
                                        </Table.Row>
                                    </Table.Body>
                                </Table.Root>
                            </Popover.Body>
                        </Popover.Content>
                    </Popover.Positioner>
                </Portal>
            </Popover.Root>
            <Menu.Root>
                <Menu.Trigger asChild>
                    <Box>
                    <Avatar.Root shape={"full"} size="md">
                        <Avatar.Fallback name="Jane Smith" />
                        <Avatar.Image src="https://i.pravatar.cc/" />
                    </Avatar.Root>
                    </Box>
                </Menu.Trigger>
                <Portal>
                    <Menu.Positioner>
                        <Menu.Content>
                            <Menu.Item value="profile"><LuUser /> Profile</Menu.Item>
                            <Menu.Item value="something"><LuReceiptText /> Something</Menu.Item>
                            <Menu.Item value="logout"><LuDoorOpen /> Log Out</Menu.Item>
                        </Menu.Content>
                    </Menu.Positioner>
                </Portal>
            </Menu.Root>
            <ColorModeButton />
        </HStack>
    )
}
