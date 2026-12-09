import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiX } from 'react-icons/fi'; 
import { sendOrder } from '../api';
import { clearCart } from '../store/cartSlice';
import { getActualPrice } from '../utils/price';
import Button from '../components/Button';
import CartItem from '../components/CartItem';
import SectionHeader from '../components/SectionHeader';
import styles from '../styles/CartPage.module.css';
export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items); 
  const [isOrderPlaced, setIsOrderPlaced] = useState(false); 
  const { register, handleSubmit, formState } = useForm();
  const errors = formState.errors;
  const count = items.reduce((sum, item) => sum + item.count, 0);
  const total = items.reduce((sum, item) => sum + getActualPrice(item) * item.count, 0);
  const onSubmit = async (data) => {
    await sendOrder({ ...data, items: items });
    setIsOrderPlaced(true);
  };

  const handleCloseModal = () => {
    setIsOrderPlaced(false);
    dispatch(clearCart());
  };

  return (
    <div className={`container ${styles.page}`}>
      <SectionHeader title="Shopping cart" linkText="Back to the store" linkTo="/" />
      {items.length === 0 ? (
        <div className={styles.empty}>
          <p>Looks like you have no items in your basket currently.</p>
          <div className={styles.continue}>
            <Button onClick={() => navigate('/products/all')}>Continue Shopping</Button>
          </div>
        </div>
      ) : (
        <div className={styles.layout}>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.id}>
                <CartItem item={item} />
              </li>
            ))}
          </ul>

          <form className={styles.details} onSubmit={handleSubmit(onSubmit)}>
            <h2 className={styles.detailsTitle}>Order details</h2>
            <p className={styles.count}>{count} items</p>
            <p className={styles.total}>
              <span className={styles.totalLabel}>Total</span>
              <span className={styles.totalValue}>${total.toFixed(2)}</span>
            </p>

            <input className={styles.input} placeholder="Name" {...register('name', { required: 'Enter your name' })} />
            {errors.name && <p className={styles.error}>{errors.name.message}</p>}

            <input
              className={styles.input}
              placeholder="Phone number"
              {...register('phone', { required: 'Enter your phone number' })}
            />
            {errors.phone && <p className={styles.error}>{errors.phone.message}</p>}

            <input
              className={styles.input}
              placeholder="Email"
              {...register('email', {
                required: 'Enter your email',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
              })}
            />
            {errors.email && <p className={styles.error}>{errors.email.message}</p>}
            <Button type="submit" isActive={isOrderPlaced} disabled={isOrderPlaced}>
              {isOrderPlaced ? 'The Order is Placed' : 'Order'}
            </Button>
          </form>
        </div>
      )}

      {isOrderPlaced && (
        <div className={styles.overlay} onClick={handleCloseModal}>
          <div className={styles.modal} onClick={(event) => event.stopPropagation()}>
            <div className={styles.modalHead}>
              <h3 className={styles.modalTitle}>Congratulations!</h3>
              <button type="button" className={styles.modalClose} onClick={handleCloseModal}>
                <FiX />
              </button>
            </div>
            <p>Your order has been successfully placed on the website.</p>
            <p>A manager will contact you shortly to confirm your order.</p>
          </div>
        </div>
      )}
    </div>
  );
}
