import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import ProjectsDashboard from "./ProjectsDashboard";
import Background from "./AnimatedBackground";

const container = document.getElementById("root")!;
const root = createRoot(container);

root.render(
    <React.StrictMode>
        <Background>
            <ProjectsDashboard />
        </Background>
    </React.StrictMode>
);

