import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import ProductCard from './ProductCard';
import { AddToCart } from '../store';

const ITEMS_PER_PAGE = 8;

function ProductPage({ category }) {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products[category.id] || []);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(products.length / ITEMS_PER_PAGE));

  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return products.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [currentPage, products]);

  const addProduct = (product) => {
    dispatch(AddToCart(product));
    toast.success(`${product.name} added to cart`);
  };

  return (
    <main className="page-shell">
      <ToastContainer position="top-right" autoClose={1800} />
      <section className="category-hero">
        <div>
          <p className="eyebrow">{category.eyebrow}</p>
          <h1>{category.title}</h1>
          <p>{category.description}</p>
        </div>
        <img src={category.heroImage} alt="" />
      </section>

      <section className="product-grid" aria-label={`${category.title} products`}>
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addProduct} />
        ))}
      </section>

      <nav className="pagination" aria-label={`${category.title} pagination`}>
        <button
          className="btn btn--ghost"
          type="button"
          onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            className={`pagination__item ${currentPage === index + 1 ? 'is-active' : ''}`}
            type="button"
            onClick={() => setCurrentPage(index + 1)}
            aria-current={currentPage === index + 1 ? 'page' : undefined}
          >
            {index + 1}
          </button>
        ))}
        <button
          className="btn btn--ghost"
          type="button"
          onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </nav>
    </main>
  );
}

export default ProductPage;
