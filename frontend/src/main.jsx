import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import StoreContextProvider from "./components/Context/StoreContext.jsx";
import {Toaster} from 'react-hot-toast'
import { AdminProvider } from "./components/Context/AdminContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AdminProvider>
    <StoreContextProvider>
      <App />
      <Toaster/>
    </StoreContextProvider>
      </AdminProvider>
  </BrowserRouter>
);
