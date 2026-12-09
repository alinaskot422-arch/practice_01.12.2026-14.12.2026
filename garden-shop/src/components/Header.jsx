import { useSelector } from 'react-redux'; 
import { Link, NavLink } from 'react-router-dom'; 
import logo from '../assets/images/logo.png'; 
import basket from '../assets/images/basket.png';
import styles from '../styles/Header.module.css';

export default function Header() {
  const items = useSelector((state) => state.cart.items);
  const count = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          <img src={logo} alt="Garden Shop" />
        </Link>

        <nav className={styles.nav}>
          <NavLink to="/" end className={styles.link}>
            Main Page
          </NavLink>
          <NavLink to="/categories" className={styles.link}>
            Categories
          </NavLink>
          <NavLink to="/products/all" className={styles.link}>
            All products
          </NavLink>
          <NavLink to="/sales/all" className={styles.link}>
            All sales
          </NavLink>
        </nav>

        <Link to="/cart" className={styles.cart}>
          <img src={basket} alt="Cart" />
          {count > 0 && <span className={styles.badge}>{count}</span>}
        </Link>
      </div>
    </header>
  );
}
