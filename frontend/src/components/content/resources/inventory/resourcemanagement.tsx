import {Button, Dialog, Flex, HStack, Icon, Portal, Text} from "@chakra-ui/react"
import {LuPlus} from "react-icons/lu";
import {AddResource} from "@/components/content/resources/newresource/addresource.tsx";


export const ResourceManagement = () => {
    return (
        <Flex
            flex={"1"}
            w={"full"}
            justify={"end"}
            colorPalette={"brand"}
            color={"brand.fg"}
            gap={"4"}
            align={"center"}
        >
            <Dialog.Root size={"lg"} >
                <Dialog.Trigger asChild>
                    <Button
                        arial-label={"Add Resource"}
                        colorPalette={"brand"}
                        variant={"plain"}
                        justifyContent={"start"}
                        size={"xs"}
                        w={"full"}
                    >
                        <Text color={{
                            base: "brand.gradientend",
                            _hover: "brand.gradientstart",
                        }}>
                            <HStack align={"center"}><Icon size={"md"}><LuPlus /></Icon>Add Resource</HStack>
                        </Text>
                    </Button>
                </Dialog.Trigger>
                <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                        <Dialog.Content bg={"brand.bg"} w={"full"}>
                            <AddResource />
                            <Dialog.Footer bg={"brand.bgsubtle"} pt={"4"}>
                                <Dialog.ActionTrigger asChild>
                                    <Button variant="outline" size={"sm"}>Cancel</Button>
                                </Dialog.ActionTrigger>
                                <Button size={"sm"}>Add</Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Portal>
            </Dialog.Root>
        </Flex>
    )
}
