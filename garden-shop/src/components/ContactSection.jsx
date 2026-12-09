import { FaSquareInstagram, FaWhatsapp } from 'react-icons/fa6'; 
import styles from '../styles/ContactSection.module.css';
const MAP_URL = 'https://www.google.com/maps?q=IThub+college,+Dubininskaya+Ulitsa+96,+Moscow&hl=en&z=13&output=embed';
export default function ContactSection() {
  return (
    <section className={`container ${styles.contact}`}>
      <h2 className="title">Contact</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <span className={styles.label}>Phone</span>
          <p className={styles.value}>+7 (499) 350-66-04</p>
        </div>

        <div className={styles.card}>
          <span className={styles.label}>Socials</span>
          <div className={styles.socials}>
            <a href="https://instagram.com" target="_blank" >
              <FaSquareInstagram />
            </a>
            <a href="https://wa.me/74993506604" target="_blank" >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className={styles.card}>
          <span className={styles.label}>Address</span>
          <p className={styles.value}>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
        </div>

        <div className={styles.card}>
          <span className={styles.label}>Working Hours</span>
          <p className={styles.value}>24 hours a day</p>
        </div>
      </div>

      <iframe className={styles.map} src={MAP_URL} title="Map" loading="lazy" />
    </section>
  );
}
