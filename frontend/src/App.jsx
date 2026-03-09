import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import CartSidebar from './components/cart/CartSidebar';
import Navbar from './components/common/Navbar';
import ShopFrames from './page/ShopFrames';
import ShopContactLenses from './page/ShopContactLenses';
import ShopSunGlasses from './page/ShopSunGlasses';
import MeetDoctor from './page/MeetDoctor';
import Home from './page/home';
import About from './page/about';
import ContactUs from './page/ContactUs';
import Login from './page/Login';
import Signup from './page/Signup';
import AdminProduct from './page/AdminProduct';
import ProductDetails from './page/ProductDetails';
import './App.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <CartSidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/shop/frames" element={<ShopFrames />} />
          <Route path="/shop/contact-lenses" element={<ShopContactLenses />} />
          <Route path="/shop/sun-glasses" element={<ShopSunGlasses />} />
          <Route path="/shop/meet-doctor" element={<MeetDoctor />} />
          <Route path="/admin/products" element={<AdminProduct />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
