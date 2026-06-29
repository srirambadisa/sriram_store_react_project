import { Link } from 'react-router-dom';
import { Clock, CreditCard, ShieldCheck, Truck } from 'lucide-react';
import { categories, products } from './data/catalog';
import ProductCard from './components/ProductCard';
import { useDispatch } from 'react-redux';
import { AddToCart } from './store';
import { toast, ToastContainer } from 'react-toastify';

const featuredProducts = products.slice(0, 4);

function Home() {
  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(AddToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  return (
    <main>
      <ToastContainer position="top-right" autoClose={1800} />
      <section className="home-hero">
        <div className="home-hero__content">
          <p className="eyebrow">RamStore groceries</p>
          <h1>Fresh essentials for your home, delivered with care.</h1>
          <p>
            Shop vegetables, dairy, fresh cuts, and treats in one clean local-store experience.
            Built as a fast demo with real cart, order, and theme behavior.
          </p>
          <div className="hero-actions">
            <Link className="btn btn--primary" to="/veg">Shop vegetables</Link>
            <Link className="btn btn--secondary" to="/cart">View cart</Link>
          </div>
        </div>
        <div className="home-hero__media">
          <img src="/images/famous5.jpg" alt="Fresh groceries arranged in store baskets" />
        </div>
      </section>

      <section className="feature-strip" aria-label="Store highlights">
        <div>
          <Truck />
          <span>Same-day local delivery</span>
        </div>
        <div>
          <ShieldCheck />
          <span>Freshness checked picks</span>
        </div>
        <div>
          <CreditCard />
          <span>Demo UPI and card checkout</span>
        </div>
        <div>
          <Clock />
          <span>Fast repeat shopping flow</span>
        </div>
      </section>

      <section className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Collections</p>
          <h2>Shop by department</h2>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link key={category.id} className="category-tile" to={`/${category.id}`}>
              <img src={category.heroImage} alt="" />
              <span>{category.eyebrow}</span>
              <strong>{category.title}</strong>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Popular picks</p>
          <h2>Fresh starts for today</h2>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addProduct} />
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} RamStore. All rights reserved.</p>
        <p>Designed and developed by Sriram Badisa.</p>
      </footer>
    </main>
  );
}

export default Home;
