import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Crud from "./components/Crud";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Crud />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
