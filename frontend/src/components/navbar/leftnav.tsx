import {Heading, HStack, Icon, IconButton, Menu, Portal} from "@chakra-ui/react";
import {LuClock, LuMenu} from "react-icons/lu";
import {type MenuItem} from "./menuitems";
import {useNav} from "@/state/nav"
import {dynamicItems} from "@/components/navbar/dynamicnavitems.ts";

export const Leftnav = ({ items }: { items: MenuItem[] }) => {
    const { setSection, setView } = useNav();

    return (
        <HStack>
            <Menu.Root
                lazyMount
                unmountOnExit
                positioning={{ placement: "bottom-start", strategy: "fixed" }}
                variant={"solid"}
            >
                <Menu.Trigger asChild>
                    <IconButton
                        variant="plain"
                        aria-label="Open Menu"
                        colorPalette={"brand"}
                        size={"md"}
                    >
                        <Icon size={"2xl"}>
                            <LuMenu />
                        </Icon>
                    </IconButton>
                </Menu.Trigger>
                <Portal>
                    <Menu.Positioner>
                        <Menu.Content
                            bg={"brand.bg"}
                            borderRadius={"none"}
                            minW={"3xs"}
                            css={{
                                '--color-start': 'colors.brand.gradientstart',
                                '--color-end': "colors.brand.gradientend",
                            }}
                        >
                            {items.map((item, index) => (
                                <Menu.Item
                                    key={item.value}
                                    value={item.value}
                                    onClick={() => {
                                        setSection(item.value);
                                        setView(
                                            dynamicItems.find(d => d.section === item.value)!.secondary[0].value
                                        );
                                    }}
                                    gap="4"
                                    textStyle={"md"}
                                    mb={"3"}
                                    color={{base: "brand.fgmuted", _hover: "brand.fg"}}>
                                    <Icon
                                        size="xl"
                                        ml={"2"}
                                        bg={getGradientMix(index, items.length)}
                                        p={"1"}
                                        rounded={"sm"}
                                        color={"brand.fginverted"}
                                    >
                                        <item.icon />
                                    </Icon>
                                    {item.label}
                                </Menu.Item>
                            ))}
                            <Menu.Separator w={"75%"} justifySelf={"center"}/>
                            <Menu.ItemGroup>
                                <Menu.Item
                                    key={"history"}
                                    value={"history"}
                                    gap="4"
                                    textStyle={"md"}
                                    mb={"3"}
                                    color={{base: "brand.fgmuted", _hover: "brand.fg"}}>
                                    <Icon
                                        size="xl"
                                        ml={"2"}
                                        bg={"brand.bgoverlay"}
                                        p={"1"}
                                        rounded={"sm"}
                                        color={"brand.fg"}
                                    >
                                        <LuClock />
                                    </Icon>
                                    History
                                </Menu.Item>
                            </Menu.ItemGroup>
                        </Menu.Content>
                    </Menu.Positioner>
                </Portal>
            </Menu.Root>
                <Heading
                    as={"h1"}
                    textStyle={"3xl"}
                    bgGradient="to-br"
                    gradientFrom={"brand.gradientstart"}
                    gradientTo={"brand.gradientend"}
                    bgClip={"text"}
                    fontWeight={"bold"}>
                        Quilt
                </Heading>
        </HStack>
    )
}

const getGradientMix = (index: number, total: number) => {
    const startPercent = 90 - index * (80 / (total - 1))
    const endPercent = 10 + index * (80 / (total - 1))
    return `color-mix(in srgb, var(--color-start) ${startPercent}%, var(--color-end) ${endPercent}%)`
}
