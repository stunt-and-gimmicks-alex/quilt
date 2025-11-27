import { Provider } from "@/components/ui/provider.tsx"
import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import {NavProvider} from "@/state/nav.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <Provider >
            <NavProvider>
            <App />
            </NavProvider>
        </Provider>
    </React.StrictMode>,
)
