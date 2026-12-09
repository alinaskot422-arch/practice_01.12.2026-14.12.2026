import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'; 
import { fetchCategories } from '../store/categoriesSlice';
import { fetchProducts } from '../store/productsSlice';
import { hasDiscount } from '../utils/price';
import Button from '../components/Button';
import CategoryList from '../components/CategoryList';
import DiscountBanner from '../components/DiscountBanner';
import ProductList from '../components/ProductList';
import RequestState from '../components/RequestState';
import SectionHeader from '../components/SectionHeader';
import styles from '../styles/HomePage.module.css';
export default function HomePage() {
  const dispatch = useDispatch(); 
  const navigate = useNavigate();
  const categories = useSelector((state) => state.categories);
  const products = useSelector((state) => state.products.all);
  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  const firstCategories = categories.items.slice(0, 4);
  const saleProducts = products.items.filter(hasDiscount).slice(0, 4);

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>Amazing Discounts on Garden Products!</h1>
          <div className={styles.heroButton}>
            <Button onClick={() => navigate('/sales/all')}>Check out</Button>
          </div>
        </div>
      </section>

      <div className="container">
        <section className={styles.section}>
          <SectionHeader title="Categories" linkText="All categories" linkTo="/categories" />
          <RequestState status={categories.status}>
            <CategoryList categories={firstCategories} columns={4} />
          </RequestState>
        </section>

        <section className={styles.section}>
          <DiscountBanner />
        </section>

        <section className={styles.section}>
          <SectionHeader title="Sale" linkText="All sales" linkTo="/sales/all" />
          <RequestState status={products.status}>
            <ProductList products={saleProducts} />
          </RequestState>
        </section>
      </div>
    </>
  );
}
