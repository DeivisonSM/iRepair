import { BrowserRouter, Routes, Route } from "react-router";
import { MainLayout } from "./layouts/MainLayout";

import { DashboardPage } from "./pages/DashboardPage.tsx";
import { ClientsPage } from "./pages/ClientsPage.tsx";
import { ServiceOrdersPage } from "./pages/ServiceOrdersPage.tsx";
import { Route404Page } from "./pages/Route404Page.tsx";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="service-orders" element={<ServiceOrdersPage />} />
          <Route path="*" element={<Route404Page />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}