import { useState } from 'react';
import { useForm } from 'react-hook-form'; 
import { sendSaleRequest } from '../api';
import bannerImage from '../assets/images/banner.png';
import Button from './Button';
import styles from '../styles/DiscountBanner.module.css';
export default function DiscountBanner() {
  const [isSent, setIsSent] = useState(false);
  const { register, handleSubmit, formState } = useForm();
  const errors = formState.errors;
  const onSubmit = async (data) => {
    await sendSaleRequest(data); 
    setIsSent(true); 
  };

  return (
    <section className={styles.banner}>
      <h2 className={`title ${styles.title}`}>5% off on the first order</h2>

      <div className={styles.content}>
        <img className={styles.image} src={bannerImage} alt="" />
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input className={styles.input} placeholder="Name" {...register('name', { required: 'Enter your name' })} />
          {errors.name && <p className={styles.error}>{errors.name.message}</p>}

          <input
            className={styles.input}
            placeholder="Phone number"
            {...register('phone', { required: 'Enter your phone number' })}
          />
          {errors.phone && <p className={styles.error}>{errors.phone.message}</p>}

          <input
            className={styles.input}
            placeholder="Email"
            {...register('email', {
              required: 'Enter your email',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
            })}
          />
          {errors.email && <p className={styles.error}>{errors.email.message}</p>}
          
          <Button type="submit" variant="white" size="lg" isActive={isSent} disabled={isSent}>
            {isSent ? 'Request Submitted' : 'Get a discount'}
          </Button>
        </form>
      </div>
    </section>
  );
}
