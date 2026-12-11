import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "./components/layout/Layout";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./routes/PrivateRoute";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ServicesPage from "./pages/ServicesPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import AdminPage from "./pages/AdminPage";
import ViettelCA from "./pages/ViettelCA";
import SInvoice from "./pages/SInvoice";
import Vbhxh from "./pages/Vbhxh";
import Vcontract from "./pages/Vcontract";
import Combo from "./pages/Combo";
import ContactPage from "./pages/ContactPage";
import NewsPage from "./pages/NewsPage";
import AboutPage from "./pages/AboutPage";
import QualityPage from "./pages/QualityPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/:id" element={<ProductDetailPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="viettel-ca" element={<ViettelCA />} />
            <Route path="sinvoice" element={<SInvoice />} />
            <Route path="vbhxh" element={<Vbhxh />} />
            <Route path="vcontract" element={<Vcontract />} />
            <Route path="combo" element={<Combo />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="forgot-password" element={<ForgotPasswordPage />} />
            <Route element={<PrivateRoute admin />}>
              <Route path="admin" element={<AdminPage />} />
            </Route>
            <Route path="news" element={<NewsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="quality" element={<QualityPage />} />
            <Route
              path="*"
              element={
                <div className="container-page py-24 text-center">
                  <h1 className="text-4xl font-black">404</h1>
                  <p className="mt-3">Trang không tồn tại.</p>
                </div>
              }
            />
          </Route>
        </Routes>
        <ToastContainer position="top-right" autoClose={2800} />
      </BrowserRouter>
    </AuthProvider>
  );
}
