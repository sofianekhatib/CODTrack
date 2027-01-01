import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import DashboardVendeur from "./pages/dashboard/DashboardVendeur";
import Profile from "./pages/profile/Profile";
import Products from "./pages/products/Products";
import Commandes from "./pages/commandes/Commandes";
import Sells from "./pages/sells/Sells";
import Statistiques from "./pages/statistiques/Statistiques";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Register from "./pages/auth/Register";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register/>}/>
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/dashboardv" element={<DashboardVendeur />}>
        <Route index element={<DashboardHome />} />
        <Route path="products" element={<Products />} />
        <Route path="commandes" element={<Commandes />} />
        <Route path="sells" element={<Sells />} />
        <Route path="statistiques" element={<Statistiques />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
};

export default App;