import ProductPage from './components/ProductPage';
import { categories } from './data/catalog';

function Milk() {
  return <ProductPage category={categories.find((category) => category.id === 'milk')} />;
}

export default Milk;
