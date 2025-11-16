import { Routes, Route, Link } from "react-router-dom";
import { CartProvider } from './CartContext';
import Home from "./pages/HomePage/Home";
import CartPage from "./pages/CartPage/CartPage";
import CheckoutPage from "./pages/CheckoutPage/CheckoutPage";
import ProductDetailsPage from "./pages/ProductDetailsPage/ProductDetailsPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import ScrollToTopAuto from './components/ScrollToTop/ScrollToTopAuto'; 
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
        <CartProvider>
     <ScrollToTopAuto />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
      </Routes>
      <ToastContainer 
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      </CartProvider>
    </>
  );
}

export default App;
