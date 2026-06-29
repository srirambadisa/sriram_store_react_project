import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Home,
  Menu,
  Moon,
  Package,
  Phone,
  ShoppingBasket,
  ShoppingCart,
  Sprout,
  Sun,
  UserCircle,
  X,
} from 'lucide-react';
import HomePage from './Home';
import PageNotFound from './PageNotFound';
import Veg from './Veg';
import NonVeg from './NonVeg';
import Milk from './Milk';
import Chocolate from './Chocolate';
import Cart from './Cart';
import Orders from './Orders';
import AboutUs from './AboutUs';
import ContactUs from './ContactUs';
import SignIn from './SignIn';
import SignUp from './SignUp';
import { logOutUser } from './store';
import { ThemeProvider } from './components/ThemeProvider';
import { useTheme } from './components/theme-context';

const navItems = [
  { to: '/home', label: 'Home', icon: <Home size={17} /> },
  { to: '/veg', label: 'Vegetables', icon: <Sprout size={17} /> },
  { to: '/nonveg', label: 'Fresh Cuts', icon: <ShoppingBasket size={17} /> },
  { to: '/milk', label: 'Dairy', icon: <ShoppingBasket size={17} /> },
  { to: '/chocolate', label: 'Treats', icon: <ShoppingBasket size={17} /> },
  { to: '/orders', label: 'Orders', icon: <Package size={17} /> },
  { to: '/about', label: 'About', icon: <UserCircle size={17} /> },
  { to: '/contact', label: 'Contact', icon: <Phone size={17} /> },
];

function AppContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const dispatch = useDispatch();
  const { theme, setTheme } = useTheme();
  const cartObjects = useSelector((state) => state.cart);
  const isAuthenticated = useSelector((state) => state.users.isAuthenticated);
  const currentUser = useSelector((state) => state.users.currentUser);
  const totalCartCount = cartObjects.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const nextTheme = theme === 'fresh' ? 'light' : theme === 'light' ? 'dark' : 'fresh';

  return (
    <BrowserRouter>
      <header className="site-header">
        <NavLink className="brand" to="/home" onClick={() => setMenuOpen(false)}>
          <span className="brand__mark">
            <ShoppingBasket size={24} />
          </span>
          <span>
            <strong>RamStore</strong>
            <small>Fresh local essentials</small>
          </span>
        </NavLink>

        <button
          className="icon-button mobile-only"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav ref={menuRef} className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          {navItems.map(({ to, label, icon }) => (
            <NavLink key={to} to={to} onClick={() => setMenuOpen(false)}>
              {icon}
              {label}
            </NavLink>
          ))}
          <NavLink className="cart-link" to="/cart" onClick={() => setMenuOpen(false)}>
            <ShoppingCart size={17} />
            Cart
            <span>{totalCartCount}</span>
          </NavLink>
          <button className="icon-button" type="button" onClick={() => setTheme(nextTheme)}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            <span className="sr-only">Switch theme</span>
          </button>
          {isAuthenticated ? (
            <div className="nav-auth">
              <span>Hi, {currentUser.username}</span>
              <button className="btn btn--ghost btn--sm" type="button" onClick={() => dispatch(logOutUser())}>
                Logout
              </button>
            </div>
          ) : (
            <NavLink className="signin-pill" to="/signin" onClick={() => setMenuOpen(false)}>
              Sign in
            </NavLink>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/milk" element={<Milk />} />
        <Route path="/chocolate" element={<Chocolate />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
