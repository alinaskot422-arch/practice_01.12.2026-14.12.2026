import styles from '../styles/Button.module.css';
export default function Button({ children, variant = 'green', size = 'md', isActive = false, type = 'button', disabled, onClick }) {
  let className = styles.button + ' ' + styles[variant] + ' ' + styles[size];
  if (isActive) {
    className = className + ' ' + styles.active;
  }

  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
