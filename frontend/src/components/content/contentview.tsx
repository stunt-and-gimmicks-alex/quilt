import { useNav } from "@/state/nav";
import {Dashboardview} from "@/components/content/visibility/dashboards/dashboardview.tsx";
import {InventoryView} from "@/components/content/resources/inventory/inventoryview.tsx";

export const Contentview = () => {
    const { section, view } = useNav();

    if (section === "visibility") {
        if (view === "dashboard") return <Dashboardview />;
        if (view === "network") return <Dashboardview />;
        if (view === "timeline") return <Dashboardview />;
    }

    if (section === "resources") {
        if (view === "resources")  return <InventoryView />;
        if (view === "network")  return <InventoryView />;
        if (view === "capabilities")  return <InventoryView />;

    }

    if (section === "capabilities") {
        return <Dashboardview />;
    }

    if (section === "actions") {
        return <Dashboardview />;
    }

    if (section === "events") {
        return <Dashboardview />;
    }

    return <div>Not implemented</div>;
};
