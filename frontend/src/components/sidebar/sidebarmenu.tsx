import { useNav } from "@/state/nav";
import {Dashmenu} from "@/components/content/visibility/dashboards/dash-sidebar.tsx";
import {InventoryMenu} from "@/components/content/resources/inventory/inventorysidebar.tsx";

export const Sidebarmenu = () => {
    const { section, view } = useNav();

    if (section === "visibility") {
        if (view === "dashboard") return <Dashmenu />; // TODO - Add first Dashboard sidebar menu
        if (view === "network") return <Dashmenu />; // TODO - Add second Dashboard sidebar menu
        if (view === "timeline") return <Dashmenu />; // TODO - Add third Dashboard Sidebar menu
    }

    if (section === "resources") {
        if (view === "resources") return <InventoryMenu />;
        if (view === "network") return <InventoryMenu />; // TODO - Add second Resources sidebar menu
        if (view === "capabilities") return <InventoryMenu />; // TODO - Add third Resources sidebar menu

    }

    if (section === "capabilities") {
        return <Dashmenu />; // TODO - Add Capabilities sidebar menu
    }

    if (section === "actions") {
        return <Dashmenu />; // TODO - Add Actions sidebar menu
    }

    if (section === "events") {
        return <Dashmenu />; // TODO - Add Actions sidebar menu
    }

    return <div>Not implemented</div>;
};
