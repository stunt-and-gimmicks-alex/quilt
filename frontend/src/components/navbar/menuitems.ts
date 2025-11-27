import {
    LuCable,
    LuChevronsLeftRightEllipsis,
    LuCircleGauge,
    LuZap,
    LuRadioReceiver,
} from "react-icons/lu";


export const menuItems = [
    { label: "Visibility", value: "visibility", icon: LuCircleGauge },
    { label: "Resources", value: "resources", icon: LuRadioReceiver },
    { label: "Capabilities", value: "capabilities", icon: LuCable },
    { label: "Actions", value: "actions", icon: LuChevronsLeftRightEllipsis },
    { label: "Events", value: "events", icon: LuZap },
]

export type MenuItem = (typeof menuItems)[number]
