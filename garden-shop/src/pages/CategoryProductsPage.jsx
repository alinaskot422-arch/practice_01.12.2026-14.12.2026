import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'; 
import { fetchCategoryProducts } from '../store/productsSlice';
import ProductCatalog from '../components/ProductCatalog';
import RequestState from '../components/RequestState';
import NotFoundPage from './NotFoundPage';
import styles from '../styles/CategoryProductsPage.module.css';

export default function CategoryProductsPage() {
  const { id } = useParams(); 
  const dispatch = useDispatch();
  const category = useSelector((state) => state.products.category); 

  useEffect(() => {
    dispatch(fetchCategoryProducts(id));
  }, [id, dispatch]);

  if (category.status === 'succeeded' && !category.info) {
    return <NotFoundPage />;
  }

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={`title ${styles.title}`}>{category.info ? category.info.title : 'Category'}</h1>
      <RequestState status={category.status}>
        <ProductCatalog products={category.items} />
      </RequestState>
    </div>
  );
}
