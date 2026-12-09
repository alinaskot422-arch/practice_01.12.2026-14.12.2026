import ProductCard from './ProductCard';
import styles from '../styles/ProductList.module.css';
export default function ProductList({ products }) {
  if (products.length === 0) {
    return <p className={styles.empty}>No products found.</p>;
  }

  return (
    <ul className={styles.list}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
