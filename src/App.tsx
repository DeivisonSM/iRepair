import { BrowserRouter, Routes, Route } from "react-router";
import { MainLayout } from "./layouts/MainLayout";

import { DashboardPage } from "./pages/DashboardPage";
import { ClientsPage } from "./pages/ClientsPage";
import { ServiceOrdersPage } from "./pages/ServiceOrdersPage";
import { Route404Page } from "./pages/Route404Page";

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