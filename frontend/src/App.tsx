import {Box, Container, Stack} from '@chakra-ui/react'
import { Content } from './components/layout/content'
import { Navbar } from './components/layout/navbar'
import { Sidebar } from './components/layout/sidebar'

function App() {
    return (
        <Box minW={"100dvw"} minH={"100dvh"} bg={"brand.bg"}>
            <Stack
                flex="1"
                gap="8"
                colorPalette={"brand"}
            >
                <Navbar
                    position="sticky"
                    top="0"
                    zIndex={"docked"}
                    flex={"1"}
                    py={{ base: '2', md: '3', lg: '4' }}
                />
                <Container display="flex" flex="1" fluid>
                    <Stack gap="8" direction={{ base: 'column-reverse', md: 'row' }} flex="1" justify="start">
                        <Sidebar />
                        <Content />
                    </Stack>
                </Container>
            </Stack>
        </Box>
    )
}


export default App
