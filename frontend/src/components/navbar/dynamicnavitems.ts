import {
    LuCable,
    LuCircleGauge,
    LuRadioReceiver,
    LuLayoutDashboard,
    LuNetwork,
    LuCalendar1,
} from "react-icons/lu";


export const dynamicItems = [
    {
        section: "visibility",
        secondary: [
            { label: "Dashboard", value: "dashboard", icon: LuLayoutDashboard },
            { label: "Network", value: "network", icon: LuNetwork },
            { label: "Timeline", value: "timeline", icon: LuCalendar1 },
        ]
    },
    {
        section: "resources",
        secondary: [
            { label: "Resource Inventory", value: "resources", icon: LuRadioReceiver },
            { label: "Network Map", value: "network", icon: LuNetwork },
            { label: "Capabilities", value: "capabilities", icon: LuCable }, // TODO - Add third Resources view
        ]
    },
    {
        section: "capabilities", // TODO - Add Capabilities center menu
        secondary: [
            { label: "Visibility2", value: "visibility", icon: LuCircleGauge },
            { label: "Resources2", value: "resources", icon: LuRadioReceiver },
            { label: "Capabilities2", value: "capabilities", icon: LuCable },
        ]
    },
    {
        section: "actions", // TODO - Add Actions center menu
        secondary: [
            { label: "Visibility3", value: "visibility", icon: LuCircleGauge },
            { label: "Resources3", value: "resources", icon: LuRadioReceiver },
            { label: "Capabilities3", value: "capabilities", icon: LuCable },
        ]
    },
    {
        section: "events", // TODO - Add Events center menu
        secondary: [
            { label: "Visibility4", value: "visibility", icon: LuCircleGauge },
            { label: "Resources4", value: "resources", icon: LuRadioReceiver },
            { label: "Capabilities4", value: "capabilities", icon: LuCable },
        ]
    },
]

export type DynamicItem = (typeof dynamicItems)[number]
