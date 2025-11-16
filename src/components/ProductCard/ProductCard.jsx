import React, { useState } from 'react';
import { Heart, Eye, Star } from 'lucide-react';
import { Link } from "react-router-dom";
import { useCart } from "../../CartContext";
import { toast } from 'react-toastify';
import styles from './ProductCard.module.css';

const ProductCard = ({ 
  id,
  image, 
  name, 
  price, 
  oldPrice, 
  discount, 
  rating, 
  reviews, 
  isNew, 
  colors,
  selectedColorIndex = 0,
  onColorSelect 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const [isLiked, setIsLiked] = useState(() => {
    return localStorage.getItem(`product_${id}_liked`) === 'true';
  });

  const [isWatched, setIsWatched] = useState(() => {
    return localStorage.getItem(`product_${id}_watched`) === 'true';
  });

  const handleAddToCart = () => {
    addToCart({ id, name, price, image }, 1);
    toast.success(`${name} added to cart!`, { position: "top-right", autoClose: 2000 });
  };


  const toggleLike = () => {
    setIsLiked(prev => {
      const newValue = !prev;
      localStorage.setItem(`product_${id}_liked`, newValue);
      return newValue;
    });
  };

  const toggleWatch = () => {
    setIsWatched(prev => {
      const newValue = !prev;
      localStorage.setItem(`product_${id}_watched`, newValue);
      return newValue;
    });
  };

  return (
    <div className={styles.productCard} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div className={styles.productImageContainer}>
        {discount && <span className={styles.discountBadge}>-{discount}%</span>}
        {isNew && <span className={styles.newBadge}>NEW</span>}
        <Link to={`/product/${id}`} className={styles.productLink}>
          <div className={styles.productImage}><img src={image} alt={name} /></div>
        </Link>
        <div className={styles.productActions}>
          <button 
            className={`${styles.actionBtn} ${styles.heartBtn} ${isLiked ? styles.liked : ''}`} 
            onClick={toggleLike}
          >
            <Heart size={20} />
          </button>
          <button 
            className={`${styles.actionBtn} ${styles.eyeBtn} ${isWatched ? styles.watched : ''}`} 
            onClick={toggleWatch}
          >
            <Eye size={20} />
          </button>
        </div>
        {isHovered && <button className={styles.addToCartBtn} onClick={handleAddToCart}>Add To Cart</button>}
      </div>
      <div className={styles.productInfo}>
        <h3>{name}</h3>
        <div className={styles.price}>
          <span className={styles.currentPrice}>${Number(price).toFixed(2)}</span>
          {oldPrice && <span className={styles.oldPrice}>${Number(oldPrice).toFixed(2)}</span>}
        </div>
        <div className={styles.rating}>
          {[...Array(5)].map((_, i) => {
            const isFull = i < Math.floor(rating || 0);
            const isHalf = i === Math.floor(rating || 0) && (rating || 0) % 1 !== 0;
            return <Star key={i} size={16} fill={isFull ? "#FFAD33" : isHalf ? "url(#halfGrad)" : "none"} stroke="#FFAD33" />;
          })}
          <svg width="0" height="0"><defs><linearGradient id="halfGrad"><stop offset="50%" stopColor="#FFAD33" /><stop offset="50%" stopColor="transparent" /></linearGradient></defs></svg>
          <span>({reviews || 0})</span>
        </div>
        {colors && colors.length > 0 && (
          <div className={styles.colorOptions}>
            {colors.map((color, i) => (
              <span key={i} className={`${styles.colorDot} ${selectedColorIndex === i ? styles.colorSelected : ''}`} style={{ background: color }} onClick={() => onColorSelect && onColorSelect(i)}></span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;