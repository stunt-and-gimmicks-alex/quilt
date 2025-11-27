// src/components/inventory/FilterSelect.tsx
'use client'

import {
    Box,
    HStack,
    Portal,
    Select,
    Span,
} from '@chakra-ui/react'
import { useMemo } from 'react'
import { createListCollection } from '@chakra-ui/react'
import type { IconType } from 'react-icons'
import { LuImage } from 'react-icons/lu'

type FilterSelectProps<TItem> = {
    items: TItem[]
    placeholder: string

    /** Controlled value: array of selected IDs */
    value: string[]
    onChange: (value: string[]) => void

    /** How to pull label & value out of TItem */
    getLabel: (item: TItem) => string
    getValue: (item: TItem) => string

    /** Optional “count” number (e.g. total_resources) */
    getCount?: (item: TItem) => number | undefined

    /** Optional icon resolver */
    getIcon?: (item: TItem) => IconType
}

export function FilterSelect<TItem>(props: FilterSelectProps<TItem>) {
    const {
        items,
        placeholder,
        value,
        onChange,
        getLabel,
        getValue,
        getCount,
        getIcon,
    } = props

    // Build a Chakra list collection with raw item stored alongside
    const collection = useMemo(
        () =>
            createListCollection({
                items: items.map((item) => ({
                    label: getLabel(item),
                    value: getValue(item),
                    raw: item, // keep the original object
                })),
            }),
        [items, getLabel, getValue],
    )

    return (
        <Select.Root
            multiple
            collection={collection}
            value={value}
            onValueChange={(e) => onChange(e.value)}
            size="sm"
            width="full"
        >
            <Select.HiddenSelect />
            <Select.Control>
                <Select.Trigger>
                    <Select.ValueText placeholder={placeholder} />
                </Select.Trigger>
                <Select.IndicatorGroup>
                    <Select.ClearTrigger />
                    <Select.Indicator />
                </Select.IndicatorGroup>
            </Select.Control>
            <Portal>
                <Select.Positioner>
                    <Select.Content>
                        {collection.items.map((item) => {
                            const raw = item.raw as TItem
                            const IconCmp = getIcon ? getIcon(raw) : LuImage
                            const count = getCount ? getCount(raw) : undefined

                            return (
                                <Select.Item
                                    key={item.value}
                                    item={item}
                                    color={
                                        value.includes(item.value)
                                            ? 'brand.solid'
                                            : 'brand.fgmuted'
                                    }
                                >
                                    <Box p="1.5" borderRadius="md" borderWidth="1px">
                                        <Box as={IconCmp} boxSize="4" />
                                    </Box>
                                    <HStack
                                        align="center"
                                        justify="space-between"
                                        w="full"
                                    >
                                        <Span textStyle="xs" fontWeight="medium">
                                            {item.label}
                                        </Span>
                                        {count !== undefined && (
                                            <Span
                                                textStyle="xs"
                                                fontWeight="normal"
                                                color="brand.fg"
                                            >
                                                {count}
                                            </Span>
                                        )}
                                    </HStack>
                                </Select.Item>
                            )
                        })}
                    </Select.Content>
                </Select.Positioner>
            </Portal>
        </Select.Root>
    )
}
