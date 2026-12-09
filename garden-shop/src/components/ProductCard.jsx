import { Link } from 'react-router-dom';
import { getImageUrl } from '../api';
import { formatPrice, getActualPrice, getDiscountPercent, hasDiscount } from '../utils/price';
import AddToCartButton from './AddToCartButton';
import styles from '../styles/ProductCard.module.css';
export default function ProductCard({ product }) {
  const discounted = hasDiscount(product);

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Link to={'/products/' + product.id} className={styles.imageLink}>
          <img className={styles.image} src={getImageUrl(product.image)} alt={product.title} />
        </Link>
        {discounted && <span className={styles.badge}>-{getDiscountPercent(product)}%</span>}
        <div className={styles.action}>
          <AddToCartButton product={product} />
        </div>
      </div>

      <Link to={'/products/' + product.id} className={styles.info}>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.prices}>
          <span className={styles.price}>{formatPrice(getActualPrice(product))}</span>
          {discounted && <span className={styles.oldPrice}>{formatPrice(product.price)}</span>}
        </p>
      </Link>
    </article>
  );
}
