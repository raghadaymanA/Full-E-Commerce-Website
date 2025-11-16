import React, { useState, useEffect } from "react";
import { Heart, Truck, RotateCcw, Star, Minus, Plus } from "lucide-react";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import styles from "./ProductDetails.module.css";
import { useParams } from "react-router-dom";
import { useCart } from "../../CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const [isLiked, setIsLiked] = useState(() => {
    return localStorage.getItem(`product_${id}_liked`) === 'true';
  });

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching product:", err);
        toast.error("Failed to load product");
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    
    addToCart({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.image
    }, quantity);
    
    toast.success(`${product.title} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const toggleLike = () => {
    setIsLiked(prev => {
      const newValue = !prev;
      localStorage.setItem(`product_${id}_liked`, newValue);
      return newValue;
    });
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={20}
        fill={index < Math.floor(rating) ? "#FFAD33" : "none"}
        stroke={index < Math.floor(rating) ? "#FFAD33" : "#D1D5DB"}
        strokeWidth={1.5}
      />
    ));
  };

  if (loading) return <p className={styles.loading}>Loading product...</p>;
  if (!product) return <p className={styles.error}>Product not found</p>;

  return (
    <div className={styles.container}>
  
      <ToastContainer 
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
      />
      
      <div className={styles.productSection}>
        <div className={styles.imageGallery}>
          <div className={styles.thumbnails}>
            <div className={styles.thumbnailActive}>
              <img src={product.image} alt={product.title} className={styles.thumbnailImg} />
            </div>
          </div>
          <div className={styles.mainImageContainer}>
            <img src={product.image} alt={product.title} className={styles.mainImage} />
          </div>
        </div>

        <div className={styles.productInfo}>
          <h1 className={styles.productName}>{product.title}</h1>

          <div className={styles.ratingContainer}>
            <div className={styles.stars}>{renderStars(product.rating?.rate || 0)}</div>
            <span className={styles.reviewCount}>
              ({product.rating?.count || 0} Reviews)
            </span>
            <span className={styles.divider}>|</span>
            <span className={styles.stockStatus}>In Stock</span>
          </div>

          <div className={styles.priceContainer}>
            <span className={styles.price}>${product.price.toFixed(2)}</span>
          </div>

          <p className={styles.description}>{product.description}</p>

          <hr className={styles.dividerLine} />

          <div className={styles.actionContainer}>
            <div className={styles.quantitySelector}>
              <button className={styles.quantityButton} onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus size={20} />
              </button>
              <span className={styles.quantityValue}>{String(quantity).padStart(2, '0')}</span>
              <button className={styles.quantityButton} onClick={() => setQuantity(quantity + 1)}>
                <Plus size={20} />
              </button>
            </div>

            <button className={styles.buyButton} onClick={handleAddToCart}>
              Add To Cart
            </button>

            <button 
              className={`${styles.wishlistButton} ${isLiked ? styles.wishlistActive : ''}`} 
              onClick={toggleLike}
            >
              <Heart size={24} fill={isLiked ? "#DB4444" : "none"} color={isLiked ? "#DB4444" : "#000"} />
            </button>
          </div>

          <div className={styles.deliverySection}>
            <div className={styles.deliveryItem}>
              <div className={styles.deliveryIcon}><Truck size={32} /></div>
              <div className={styles.deliveryText}>
                <h4 className={styles.deliveryTitle}>Free Delivery</h4>
                <p className={styles.deliveryDescription}>
                  <span className={styles.underlineText}>Enter your postal code for Delivery Availability</span>
                </p>
              </div>
            </div>

            <div className={styles.deliveryDivider}></div>

            <div className={styles.deliveryItem}>
              <div className={styles.deliveryIcon}><RotateCcw size={32} /></div>
              <div className={styles.deliveryText}>
                <h4 className={styles.deliveryTitle}>Return Delivery</h4>
                <p className={styles.deliveryDescription}>
                  Free 30 Days Delivery Returns. <span className={styles.underlineText}>Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;