import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../ProductCard/ProductCard';
import styles from './RelatedItem.module.css';

const RelatedItem = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://fakestoreapi.com/products/category/electronics');
        if (!response.ok) throw new Error('Failed to load products');
        const data = await response.json();
        const transformedProducts = data.map(product => ({
          id: product.id,
          image: product.image,
          name: product.title.length > 40 ? product.title.substring(0, 40) + '...' : product.title,
          price: product.price,
          oldPrice: null,
          discount: null,
          rating: product.rating.rate,
          reviews: product.rating.count
        }));
        setProducts(transformedProducts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const checkScroll = () => {
    const container = scrollRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      checkScroll();
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, [products]);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 300;
    if (direction === 'left') {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
  };

  return (
    <section className={styles.relatedItem}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitle}>
          <span className={styles.tag}>Related Item</span>
        </div>
        <div className={styles.navArrows}>
          <button onClick={() => scroll('left')}><ChevronLeft size={20} /></button>
          <button onClick={() => scroll('right')}><ChevronRight size={20} /></button>
        </div>
      </div>

      {loading && <div className={styles.loading}>Loading...</div>}

      {error && (
        <div className={styles.error}>
          Error: {error}
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      )}

      {!loading && !error && (
        <div className={styles.scrollContainer}>
          {canScrollLeft && (
            <button className={`${styles.scrollArrow} ${styles.scrollArrowLeft}`} onClick={() => scroll('left')}>
              <ChevronLeft size={24} />
            </button>
          )}
          <div className={styles.productsScroll} ref={scrollRef}>
            {products.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          {canScrollRight && (
            <button className={`${styles.scrollArrow} ${styles.scrollArrowRight}`} onClick={() => scroll('right')}>
              <ChevronRight size={24} />
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default RelatedItem;