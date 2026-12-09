import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../store/categoriesSlice';
import CategoryList from '../components/CategoryList';
import RequestState from '../components/RequestState';
import styles from '../styles/CategoriesPage.module.css';
export default function CategoriesPage() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories); 
  
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={`title ${styles.title}`}>Categories</h1>
      <RequestState status={categories.status}>
        <CategoryList categories={categories.items} columns={5} />
      </RequestState>
    </div>
  );
}
