import React, { useState, useEffect } from 'react';
import styles from './NewArrival.module.css';
import playstation from '../../assets/images/ps5-playstation.png';
import woman from '../../assets/images/woman.png';
import Speakers from '../../assets/images/Speakers.png';
import Perfume from '../../assets/images/Perfume.png';
import { Link } from 'react-router-dom';

const NewArrival = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    
    setLoading(true);
    setError(null);
    
    fetch('https://fakestoreapi.com/products/category/electronics')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        if (isMounted) {
          setProducts(data.slice(0, 4));
          setLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });
    
    return () => { isMounted = false; };
  }, []);

  const getProduct = (index) => {
    return products && products.length > index ? products[index] : null;
  };

  const renderLink = (index, className = '') => {
    if (loading) return <span className={styles.loadingText}>Loading...</span>;
    
    const product = getProduct(index);
    if (!product) return <span className={styles.noLink}>Not Available</span>;
    
    return (
      <Link 
        to={`/product/${product.id}`} 
        className={className}
      >
        Shop Now
      </Link>
    );
  };

  if (error) {
    return (
      <section className={styles.newArrival}>
        <div className={styles.sectionTitle}>
          <span className={styles.tag}>Featured</span>
          <h2>New Arrival</h2>
        </div>
        <div className={styles.error}>Error: {error}</div>
      </section>
    );
  }

  return (
    <section className={styles.newArrival}>
      <div className={styles.sectionTitle}>
        <span className={styles.tag}>Featured</span>
        <h2>New Arrival</h2>
      </div>
      <div className={styles.arrivalGrid}>
        <div className={`${styles.arrivalCard} ${styles.arrivalLarge}`}>
          <img src={playstation} alt="PlayStation 5" />
          <div className={styles.arrivalContent}>
            <h3>PlayStation 5</h3>
            <p>Black and White version of the PS5 <br />coming out on sale.</p>
            {renderLink(0)}
          </div>
        </div>
        <div className={styles.arrivalRight}>
          <div className={`${styles.arrivalCard} ${styles.arrivalMedium}`}>
            <img src={woman} alt="Women's Collections" />
            <div className={styles.arrivalContent}>
              <h3>Women's Collections</h3>
              <p>Featured woman collections that<br /> give you another vibe.</p>
              {renderLink(1)}
            </div>
          </div>
          <div className={styles.arrivalSmallRow}>
            <div className={`${styles.arrivalCard} ${styles.arrivalSmall}`}>
              <img src={Speakers} alt="Speakers" />
              <div className={styles.arrivalContent}>
                <h3>Speakers</h3>
                <p>Amazon wireless speakers</p>
                {renderLink(2, styles.shopNowLink)}
              </div>
            </div>
            <div className={`${styles.arrivalCard} ${styles.arrivalSmall}`}>
              <img src={Perfume} alt="Perfume" />
              <div className={styles.arrivalContent}>
                <h3>Perfume</h3>
                <p>GUCCI INTENSE OUD EDP</p>
                {renderLink(3, styles.shopNowLink)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrival;