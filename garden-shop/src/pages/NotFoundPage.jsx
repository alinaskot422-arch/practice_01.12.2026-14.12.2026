import { useNavigate } from 'react-router-dom';
import cactus from '../assets/images/cactus.png';
import Button from '../components/Button';
import styles from '../styles/NotFoundPage.module.css';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.notFound}>
        <div className={styles.code}>
          <span>4</span>
          <img className={styles.cactus} src={cactus} alt="" />
          <span>4</span>
        </div>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.text}>
          We’re sorry, the page you requested could not be found.
          <br />
          Please go back to the homepage.
        </p>
        <div className={styles.button}>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    </div>
  );
}
