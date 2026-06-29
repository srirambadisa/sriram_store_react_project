import { ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../utils/format';

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} className="product-card__image" />
      <div className="product-card__body">
        <div>
          <p className="product-card__unit">{product.unit}</p>
          <h3>{product.name}</h3>
          <p className="product-card__description">{product.description}</p>
        </div>
        <div className="product-card__footer">
          <strong>{formatCurrency(product.price)}</strong>
          <button className="btn btn--primary btn--sm" type="button" onClick={() => onAdd(product)}>
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
