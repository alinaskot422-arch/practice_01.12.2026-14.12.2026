import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getImageUrl } from '../api';
import { fetchProduct } from '../store/productsSlice';
import { formatPrice, getActualPrice, getDiscountPercent, hasDiscount } from '../utils/price';
import AddToCartButton from '../components/AddToCartButton';
import QuantityCounter from '../components/QuantityCounter';
import RequestState from '../components/RequestState';
import NotFoundPage from './NotFoundPage';
import styles from '../styles/ProductPage.module.css';

export default function ProductPage() {
  const { id } = useParams(); 
  const dispatch = useDispatch();
  const { item: product, status } = useSelector((state) => state.products.current);
  const [count, setCount] = useState(1); 
  const [isExpanded, setIsExpanded] = useState(false); 

  useEffect(() => {
    dispatch(fetchProduct(id));
    setCount(1);
  }, [id, dispatch]);

  if (status === 'succeeded' && !product) {
    return <NotFoundPage />;
  }

  return (
    <div className={`container ${styles.page}`}>
      <RequestState status={status}>
        {product && (
          <div className={styles.product}>
            <img className={styles.image} src={getImageUrl(product.image)} alt={product.title} />

            <div className={styles.info}>
              <h1 className={styles.title}>{product.title}</h1>

              <p className={styles.prices}>
                <span className={styles.price}>{formatPrice(getActualPrice(product))}</span>
                {hasDiscount(product) && (
                  <>
                    <span className={styles.oldPrice}>{formatPrice(product.price)}</span>
                    <span className={styles.badge}>-{getDiscountPercent(product)}%</span>
                  </>
                )}
              </p>

              <div className={styles.actions}>
                <QuantityCounter
                  value={count}
                  onDecrease={() => setCount(Math.max(1, count - 1))}
                  onIncrease={() => setCount(count + 1)}
                />
                <div className={styles.addButton}>
                  <AddToCartButton product={product} count={count} size="md" />
                </div>
              </div>

              <h2 className={styles.descriptionTitle}>Description</h2>
              <p className={isExpanded ? styles.description : `${styles.description} ${styles.clamped}`}>
                {product.description}
              </p>
              <button type="button" className={styles.more} onClick={() => setIsExpanded(!isExpanded)}>
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            </div>
          </div>
        )}
      </RequestState>
    </div>
  );
}
