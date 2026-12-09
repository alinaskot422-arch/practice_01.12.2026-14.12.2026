import { Link } from 'react-router-dom';
import styles from '../styles/SectionHeader.module.css';
export default function SectionHeader({ title, linkText, linkTo }) {
  return (
    <div className={styles.header}>
      <h2 className="title">{title}</h2>
      <span className={styles.line} />
      {linkText && (
        <Link to={linkTo} className={styles.link}>
          {linkText}
        </Link>
      )}
    </div>
  );
}
