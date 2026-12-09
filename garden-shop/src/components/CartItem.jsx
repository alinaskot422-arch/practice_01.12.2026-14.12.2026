import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiX } from 'react-icons/fi'; 
import { getImageUrl } from '../api';
import { changeCount, removeFromCart } from '../store/cartSlice';
import { formatPrice, getActualPrice, hasDiscount } from '../utils/price';
import QuantityCounter from './QuantityCounter';
import styles from '../styles/CartItem.module.css';
export default function CartItem({ item }) {
  const dispatch = useDispatch(); 
  const discounted = hasDiscount(item);

  return (
    <article className={styles.item}>
      <Link to={'/products/' + item.id} className={styles.imageLink}>
        <img className={styles.image} src={getImageUrl(item.image)} alt={item.title} />
      </Link>

      <div className={styles.content}>
        <div className={styles.top}>
          <Link to={'/products/' + item.id} className={styles.title}>
            {item.title}
          </Link>
          <button type="button" className={styles.remove} onClick={() => dispatch(removeFromCart(item.id))}>
            <FiX />
          </button>
        </div>

        <div className={styles.bottom}>
          <QuantityCounter
            value={item.count}
            onDecrease={() => dispatch(changeCount({ id: item.id, delta: -1 }))}
            onIncrease={() => dispatch(changeCount({ id: item.id, delta: 1 }))}
          />
          <p className={styles.prices}>
            <span className={styles.price}>{formatPrice(getActualPrice(item) * item.count)}</span>
            {discounted && <span className={styles.oldPrice}>{formatPrice(item.price * item.count)}</span>}
          </p>
        </div>
      </div>
    </article>
  );
}
