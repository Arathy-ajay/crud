import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./router";     // <== this must match router.js EXACTLY

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppRouter />);
