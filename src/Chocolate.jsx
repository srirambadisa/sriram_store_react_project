import ProductPage from './components/ProductPage';
import { categories } from './data/catalog';

function Chocolate() {
  return <ProductPage category={categories.find((category) => category.id === 'chocolate')} />;
}

export default Chocolate;
