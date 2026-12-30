import type { ReactNode } from "react";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./query-client";

interface AppProviderProps {
    children: ReactNode;
}

function AppProviders({children} : AppProviderProps ) {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
}

export default AppProviders;