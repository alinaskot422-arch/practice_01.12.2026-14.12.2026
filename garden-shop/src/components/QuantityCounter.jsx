import { FiMinus, FiPlus } from 'react-icons/fi'; 
import styles from '../styles/QuantityCounter.module.css';
export default function QuantityCounter({ value, onDecrease, onIncrease }) {
  return (
    <div className={styles.counter}>
      <button type="button" className={styles.button} onClick={onDecrease} disabled={value <= 1}>
        <FiMinus />
      </button>
      <span className={styles.value}>{value}</span>
      <button type="button" className={styles.button} onClick={onIncrease}>
        <FiPlus />
      </button>
    </div>
  );
}
