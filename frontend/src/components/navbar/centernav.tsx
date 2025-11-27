import {type NavView, useNav} from "@/state/nav";
import {HStack, SegmentGroup} from "@chakra-ui/react";
import {type DynamicItem} from "./dynamicnavitems";


export const Centernav = ({ items }: { items: DynamicItem[] }) => {
    const { section, view, setView } = useNav();

    const secondaryItems =
        items.find(i => i.section === section)?.secondary ?? [];

    return (
        <SegmentGroup.Root
            value={view}
            onValueChange={(details) => setView(details.value as NavView)}
            defaultValue="react"
            bg={{base: "white/45", _dark: "black/45"}}
            colorPalette={"brand"}
            css={{
                "--segment-indicator-bg": "colors.brand.focusRing",
                "--segment-indicator-shadow": "none",
            }}
            size={"sm"}
        >
            <SegmentGroup.Indicator />
            {secondaryItems.map(({ value, icon: ItemIcon, label }) => (
                    <SegmentGroup.Item key={value} value={value}>
                        <SegmentGroup.ItemText><HStack gap={"2"}><ItemIcon /> {label}</HStack></SegmentGroup.ItemText>
                        <SegmentGroup.ItemHiddenInput />
                    </SegmentGroup.Item>
                ))}
        </SegmentGroup.Root>
    )
}
