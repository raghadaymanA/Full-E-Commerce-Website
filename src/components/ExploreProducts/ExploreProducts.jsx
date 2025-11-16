import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ExploreProducts.module.css';

const ExploreProducts = () => {
  const scrollRef1 = useRef(null);
  const scrollRef2 = useRef(null);
  const [canScrollLeft1, setCanScrollLeft1] = useState(false);
  const [canScrollRight1, setCanScrollRight1] = useState(true);
  const [canScrollLeft2, setCanScrollLeft2] = useState(false);
  const [canScrollRight2, setCanScrollRight2] = useState(true);
  
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    setLoading(true);
    fetch('https://fakestoreapi.com/products/category/electronics ')
      .then(res => res.json())
      .then(data => {
        const transformed = data.map((item, index) => ({
          id: item.id,
          image: item.image,
          name: item.title.length > 30 ? item.title.substring(0, 30) + '...' : item.title,
          price: item.price,
          rating: item.rating.rate,
          reviews: item.rating.count,
          isNew: index < 2, 
        }));
        setProducts(transformed);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching explore products:", err);
        setLoading(false);
      });
  }, []);

  const [selectedColors, setSelectedColors] = useState({});

  const checkScroll = (ref, setLeft, setRight) => {
    const container = ref.current;
    if (container) {
      setLeft(container.scrollLeft > 0);
      setRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  useEffect(() => {
    const container1 = scrollRef1.current;
    const container2 = scrollRef2.current;
    
    const handleScroll1 = () => checkScroll(scrollRef1, setCanScrollLeft1, setCanScrollRight1);
    const handleScroll2 = () => checkScroll(scrollRef2, setCanScrollLeft2, setCanScrollRight2);
    
    if (container1) {
      container1.addEventListener('scroll', handleScroll1);
      checkScroll(scrollRef1, setCanScrollLeft1, setCanScrollRight1);
    }
    
    if (container2) {
      container2.addEventListener('scroll', handleScroll2);
      checkScroll(scrollRef2, setCanScrollLeft2, setCanScrollRight2);
    }
    
    return () => {
      if (container1) container1.removeEventListener('scroll', handleScroll1);
      if (container2) container2.removeEventListener('scroll', handleScroll2);
    };
  }, [products]); 

  const scroll = (ref, direction) => {
    const container = ref.current;
    const scrollAmount = 300;
    if (direction === 'left') {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
  };

  const handleColorSelect = (productId, colorIndex) => {
    setSelectedColors(prev => ({
      ...prev,
      [productId]: colorIndex
    }));
  };

  if (loading) {
    return <div className={styles.loading}>Loading products...</div>;
  }

  return (
    <section className={styles.exploreProducts}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitle}>
          <span className={styles.tag}>Our Products</span>
          <h2>Explore Our Products</h2>
        </div>
        <div className={styles.navArrows}>
          <button onClick={() => scroll(scrollRef1, 'left')}><ChevronLeft size={20} /></button>
          <button onClick={() => scroll(scrollRef1, 'right')}><ChevronRight size={20} /></button>
        </div>
      </div>
      
      <div className={styles.scrollContainer}>
        {canScrollLeft1 && (
          <button
            className={`${styles.scrollArrow} ${styles.scrollArrowLeft}`}
            onClick={() => scroll(scrollRef1, 'left')}
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <div className={styles.productsWrapper} ref={scrollRef1}>
          <div className={styles.productsGrid4}>
            {products.slice(0, 4).map(product => (
              <ProductCard 
                key={product.id} 
                {...product} 
              />
            ))}
          </div>
        </div>
        {canScrollRight1 && (
          <button
            className={`${styles.scrollArrow} ${styles.scrollArrowRight}`}
            onClick={() => scroll(scrollRef1, 'right')}
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>
      
      <div className={styles.scrollContainer}>
        {canScrollLeft2 && (
          <button
            className={`${styles.scrollArrow} ${styles.scrollArrowLeft}`}
            onClick={() => scroll(scrollRef2, 'left')}
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <div className={styles.productsWrapper} ref={scrollRef2}>
          <div className={styles.productsGrid4}>
            {products.slice(4).map(product => (
              <ProductCard 
                key={product.id} 
                {...product}
                colors={['#DB4444', '#000000']}
                selectedColorIndex={selectedColors[product.id] || 0}
                onColorSelect={(colorIndex) => handleColorSelect(product.id, colorIndex)}
              />
            ))}
          </div>
        </div>
        {canScrollRight2 && (
          <button
            className={`${styles.scrollArrow} ${styles.scrollArrowRight}`}
            onClick={() => scroll(scrollRef2, 'right')}
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>
      
      <div className={styles.viewAllContainer}>
        <button className={styles.viewAllBtn}>View All Products</button>
      </div>
    </section>
  );
};

export default ExploreProducts;