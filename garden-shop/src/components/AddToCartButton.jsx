import { useDispatch, useSelector } from 'react-redux'; 
import { addToCart } from '../store/cartSlice';
import Button from './Button';
import styles from '../styles/AddToCartButton.module.css';
export default function AddToCartButton({ product, count = 1, size = 'sm' }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items); 
  const isInCart = items.some((item) => item.id === product.id);

  return (
    <div className={styles.wrapper}>
      <Button size={size} isActive={isInCart} onClick={() => dispatch(addToCart({ product, count }))}>
        {isInCart ? 'Added' : 'Add to cart'}
      </Button>
    </div>
  );
}
