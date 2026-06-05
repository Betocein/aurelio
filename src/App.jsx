import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import HealthPage from './pages/HealthPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AccountPage from './pages/AccountPage';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="app">
          <Header />

          <main className="main-content">
            <div className="container">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/productos" element={<ProductsPage />} />
                <Route path="/nosotros" element={<AboutPage />} />
                <Route path="/servicios" element={<ServicesPage />} />
                <Route path="/contacto" element={<ContactPage />} />
                <Route path="/salud" element={<HealthPage />} />
                <Route path="/carrito" element={<CartPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/registro" element={<SignupPage />} />
                <Route path="/cuenta" element={<AccountPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </div>
          </main>

          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
