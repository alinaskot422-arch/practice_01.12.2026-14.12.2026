import { Link } from 'react-router-dom';
import { getImageUrl } from '../api';
import styles from '../styles/CategoryList.module.css';
export default function CategoryList({ categories, columns }) {
  return (
    <ul className={styles.list} style={{ '--columns': columns }}>
      {categories.map((category) => (
        <li key={category.id}>
          <Link to={'/categories/' + category.id} className={styles.card}>
            <img className={styles.image} src={getImageUrl(category.image)} alt={category.title} />
            <span className={styles.name}>{category.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
