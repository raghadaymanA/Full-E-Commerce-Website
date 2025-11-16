import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./BestSelling.module.css";

const BestSelling = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('https://fakestoreapi.com//products/category/electronics')
      .then(res => res.json())
      .then(data => {
        const transformed = data.map(item => ({
          id: item.id,
          image: item.image,
          name: item.title.length > 30 ? item.title.substring(0, 30) + '...' : item.title,
          price: item.price,
          oldPrice: item.price * 1.2,
          rating: item.rating.rate,
          reviews: item.rating.count,
        }));
        setProducts(transformed);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching best selling products:", err);
        setLoading(false);
      });
  }, []);

  const checkScroll = () => {
    const container = scrollRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll);
      checkScroll();
      return () => container.removeEventListener("scroll", checkScroll);
    }
  }, [products]);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 300;
    if (direction === "left") {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <section className={styles.bestSelling}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitle}>
          <span className={styles.tag}>This Month</span>
          <h2>Best Selling Products</h2>
        </div>
        <button className={styles.viewAllBtnHeader}>View All</button>
      </div>
      <div className={styles.bestSellingContainer}>
        {canScrollLeft && (
          <button className={`${styles.scrollArrow} ${styles.scrollArrowLeft}`} onClick={() => scroll("left")}>
            <ChevronLeft size={24} />
          </button>
        )}
        <div className={styles.productsScrollBest} ref={scrollRef}>
          {products.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
        {canScrollRight && (
          <button className={`${styles.scrollArrow} ${styles.scrollArrowRight}`} onClick={() => scroll("right")}>
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </section>
  );
};

export default BestSelling;