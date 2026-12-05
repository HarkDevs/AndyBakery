import React from "react";
import ReactDOM from "react-dom/client";
// @ts-ignore App.jsx is loaded by the bundler but is not declared as a module.
import App from "./App";
// @ts-ignore CSS is loaded by the bundler; no TypeScript declaration is configured.
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);