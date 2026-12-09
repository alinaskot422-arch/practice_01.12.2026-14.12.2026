import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import { hasDiscount } from '../utils/price';
import ProductCatalog from '../components/ProductCatalog';
import RequestState from '../components/RequestState';
import styles from '../styles/AllSalesPage.module.css';
export default function AllSalesPage() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.all);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={`title ${styles.title}`}>Discounted items</h1>
      <RequestState status={products.status}>
        <ProductCatalog products={products.items.filter(hasDiscount)} showDiscountFilter={false} />
      </RequestState>
    </div>
  );
}
