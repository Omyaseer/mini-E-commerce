import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "../pages/Homepage/Homepage.jsx";
import Product from "../pages/Product/Product.jsx";
import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/index.jsx";
import Login from "../pages/Login/Index.jsx";
import NotFound from "../pages/NotFound/index.jsx";
import ProtectRoute from "../components/ProtectRoute/index.jsx";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Contact from "../pages/Contact/ContactPage.jsx";
import Cart2 from "../pages/Cart/Cart.jsx";
import Checkout from "../pages/Ckeckout/index.jsx";

const Router = () => {
  const location = useLocation();
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    // يتحدث عند تغيير المسار
    setToken(localStorage.getItem("token"));
  }, [location]);

  return (
    <>
      {token && <Navbar />}
      <Routes>
        {/* هنا نطبق الحماية */}
        <Route path="/" element={<ProtectRoute />}>
          <Route index element={<Homepage />} />
          <Route path="about" element={<div>About Page</div>} />
          <Route path="contact" element={<Contact/>} />
          <Route path="plog" element={<div>Plog Page</div>} />
          <Route path="cart" element={<Cart2 />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path=":productId" element={<Product />} />
        </Route>

        {/* صفحات عامة */}
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {token && <Footer />}
    </>
  );
};

export default Router;
