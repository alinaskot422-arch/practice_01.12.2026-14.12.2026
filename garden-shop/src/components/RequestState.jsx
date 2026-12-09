import styles from '../styles/RequestState.module.css';
export default function RequestState({ status, children }) {
  if (status === 'idle' || status === 'loading') {
    return <p className={styles.message}>Loading...</p>;
  }
  if (status === 'failed') {
    return <p className={styles.error}>Failed to load data. Make sure the backend is running.</p>;
  }
  return children;
}
