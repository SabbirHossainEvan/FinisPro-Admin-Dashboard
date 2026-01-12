import './index.css';
import React from "react";
import { render } from "react-dom";
import { App } from "./App";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";

render(
    <React.StrictMode>
        <ErrorBoundary>
            <App />
        </ErrorBoundary>
    </React.StrictMode>,
    document.getElementById("root")
);