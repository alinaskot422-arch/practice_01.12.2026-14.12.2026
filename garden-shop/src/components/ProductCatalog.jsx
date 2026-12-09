import { useState } from 'react'; 
import { FiCheck, FiChevronDown, FiChevronUp } from 'react-icons/fi'; 
import { getActualPrice, hasDiscount } from '../utils/price';
import ProductList from './ProductList';
import styles from '../styles/ProductCatalog.module.css';
const sortOptions = [
  { value: 'default', label: 'by default' },
  { value: 'newest', label: 'newest' },
  { value: 'price-desc', label: 'price: high-low' },
  { value: 'price-asc', label: 'price: low-high' },
];
export default function ProductCatalog({ products, showDiscountFilter = true }) {
  const [priceFrom, setPriceFrom] = useState(''); 
  const [priceTo, setPriceTo] = useState('');
  const [onlyDiscounted, setOnlyDiscounted] = useState(false); 
  const [sort, setSort] = useState('default'); 
  const [isSelectOpen, setIsSelectOpen] = useState(false); 

  const result = products.filter((product) => {
    const price = getActualPrice(product); 
    if (priceFrom !== '' && price < Number(priceFrom)) return false;
    if (priceTo !== '' && price > Number(priceTo)) return false;
    if (onlyDiscounted && !hasDiscount(product)) return false;
    return true;
  });

  if (sort === 'newest') {
    result.sort((a, b) => b.id - a.id);
  }
  if (sort === 'price-desc') {
    result.sort((a, b) => getActualPrice(b) - getActualPrice(a));
  }
  if (sort === 'price-asc') {
    result.sort((a, b) => getActualPrice(a) - getActualPrice(b));
  }

  const currentSort = sortOptions.find((option) => option.value === sort);
  const handleSelectSort = (value) => {
    setSort(value);
    setIsSelectOpen(false);
  };

  return (
    <>
      <div className={styles.filters}>
        <div className={styles.group}>
          <span className={styles.label}>Price</span>
          <input
            className={styles.input}
            type="number"
            placeholder="from"
            value={priceFrom}
            onChange={(event) => setPriceFrom(event.target.value)}
          />
          <input
            className={styles.input}
            type="number"
            placeholder="to"
            value={priceTo}
            onChange={(event) => setPriceTo(event.target.value)}
          />
        </div>

        {showDiscountFilter && (
          <label className={styles.group}>
            <span className={styles.label}>Discounted items</span>
            <input
              className={styles.checkInput}
              type="checkbox"
              checked={onlyDiscounted}
              onChange={(event) => setOnlyDiscounted(event.target.checked)}
            />
            <span className={styles.checkBox}>
              <FiCheck />
            </span>
          </label>
        )}

        <div className={styles.group}>
          <span className={styles.label}>Sorted</span>
          <div className={styles.select}>
            <button type="button" className={styles.selectButton} onClick={() => setIsSelectOpen(!isSelectOpen)}>
              <span>{currentSort.label}</span>
              {isSelectOpen ? <FiChevronUp /> : <FiChevronDown />}
            </button>

            {isSelectOpen && (
              <ul className={styles.selectList}>
                {sortOptions.map((option) => (
                  <li key={option.value}>
                    <button
                      type="button"
                      className={option.value === sort ? styles.optionSelected : styles.option}
                      onClick={() => handleSelectSort(option.value)}
                    >
                      {option.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <ProductList products={result} />
    </>
  );
}
