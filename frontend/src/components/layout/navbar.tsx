import {Box, Container, type ContainerProps, Flex, HStack} from '@chakra-ui/react'
import {Leftnav} from "@/components/navbar/leftnav.tsx";
import {Centernav} from "@/components/navbar/centernav.tsx";
import {Rightnav} from "@/components/navbar/rightnav.tsx";
import {menuItems} from "@/components/navbar/menuitems";
import {dynamicItems} from "@/components/navbar/dynamicnavitems";

export const Navbar = (props: ContainerProps) => {
    return (
        <Box
            as={"header"}
            w={"100%"}
            bg={"brand.bgpanel"}
            {...props}
        >
        <Container flex="1" fluid maxW={"95%"}>
            <HStack gap="4" alignItems="center" justifyContent="space-between">
                <Flex justify="start">
                    <Leftnav items={menuItems}/>
                </Flex>
                <Flex justify="center">
                    <Centernav items={dynamicItems} />
                </Flex>
                <Flex justify="flex-end">
                    <Rightnav />
                </Flex>
            </HStack>
        </Container>
    </Box>
    )
}
