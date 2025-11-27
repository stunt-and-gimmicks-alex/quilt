import {Sidebarmenu} from "@/components/sidebar/sidebarmenu.tsx";
import {Container} from "@chakra-ui/react";

export const Sidebar = () => {
    return (
        <Container flex={"1"} maxW={"20dvw"}>
            <Sidebarmenu />
        </Container>
    )
}
