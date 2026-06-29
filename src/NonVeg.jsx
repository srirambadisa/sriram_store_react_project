import ProductPage from './components/ProductPage';
import { categories } from './data/catalog';

function NonVeg() {
  return <ProductPage category={categories.find((category) => category.id === 'nonveg')} />;
}

export default NonVeg;
