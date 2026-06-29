import ProductPage from './components/ProductPage';
import { categories } from './data/catalog';

function Veg() {
  return <ProductPage category={categories.find((category) => category.id === 'veg')} />;
}

export default Veg;
