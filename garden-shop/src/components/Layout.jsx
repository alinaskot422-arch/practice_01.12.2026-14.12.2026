import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom'; 
import Header from './Header';
import ContactSection from './ContactSection';
import styles from '../styles/Layout.module.css';
export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <ContactSection />
    </>
  );
}
