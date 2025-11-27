import { createContext, useContext, useState } from "react";
import { type MenuItem, menuItems } from "@/components/navbar/menuitems";
import {type DynamicItem, dynamicItems} from "@/components/navbar/dynamicnavitems";

export type NavSection = MenuItem["value"];
export type NavView = DynamicItem["secondary"][number]["value"];

interface NavState {
    section: NavSection;
    view: NavView;

    setSection: (s: NavSection) => void;
    setView: (v: NavView) => void;
}

const NavContext = createContext<NavState | null>(null);

export const NavProvider = ({ children }: { children: React.ReactNode }) => {
    const [section, setSection] = useState<NavSection>("visibility");

    // default to first secondary value of that section
    const defaultView =
        dynamicItems.find(d => d.section === section)?.secondary[0].value ||
        "dashboard";

    const [view, setView] = useState<NavView>(defaultView);

    return (
        <NavContext.Provider value={{ section, view, setSection, setView }}>
            {children}
        </NavContext.Provider>
    );
};

export const useNav = () => {
    const ctx = useContext(NavContext);
    if (!ctx) throw new Error("useNav must be used inside NavProvider");
    return ctx;
};
