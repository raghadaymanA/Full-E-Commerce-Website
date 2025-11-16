import React, { useState } from 'react';
import { ChevronUp, ChevronDown, X } from 'lucide-react';
import styles from './Cart.module.css';
import { Link } from 'react-router-dom';
import { useCart } from "../../CartContext";

const Cart = () => {
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    totalPrice 
  } = useCart();

  const [couponCode, setCouponCode] = useState('');

  return (
    <div className={styles.cartContainer}>
      {cartItems.length > 0 ? (
        <>
          <div className={styles.cartList}>
            {/* Header Row */}
            <div className={styles.cartHeader}>
              <div className={styles.headerProduct}>Product</div>
              <div className={styles.headerPrice}>Price</div>
              <div className={styles.headerQuantity}>Quantity</div>
              <div className={styles.headerSubtotal}>Subtotal</div>
            </div>

            {/* Cart Items */}
            {cartItems.map(item => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.itemProduct}>
                  <div className={styles.productImageWrapper}>
                    <img src={item.image} alt={item.name} className={styles.productImage} />
                    <button 
                      className={styles.removeButton}
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                    >
                      <X size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                  <span className={styles.productName}>{item.name}</span>
                </div>
                
                <div className={styles.itemPrice}>${Number(item.price).toFixed(2)}</div>
                
                <div className={styles.itemQuantity}>
                  <div className={styles.quantityControls}>
                    <input 
                      type="number" 
                      value={String(item.quantity).padStart(2, '0')}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                      className={styles.quantityInput}
                      min="1"
                    />
                    <button 
                      className={`${styles.quantityButton} ${styles.up}`}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <ChevronUp size={16} />
                    </button>
                    <button 
                      className={`${styles.quantityButton} ${styles.down}`}
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                    >
                      <ChevronDown size={16} />
                    </button>
                  </div>
                </div>
                
                <div className={styles.itemSubtotal}>${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className={styles.cartActions}>
            <Link to="/" className={styles.button}>Return To Shop</Link>
            <button className={styles.button}>Update Cart</button>
          </div>

          <div className={styles.cartBottom}>
            <div className={styles.couponSection}>
              <input 
                type="text" 
                placeholder="Coupon Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className={styles.couponInput}
              />
              <button className={styles.applyButton}>Apply Coupon</button>
            </div>

            <div className={styles.cartTotal}>
              <h3>Cart Total</h3>
              <div className={styles.totalRow}>
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className={styles.totalRow}>
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <Link to="/checkout" className={styles.checkoutButton}>
               Proceed to checkout
              </Link>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <p>Add some products to get started</p>
          <Link to="/" className={`${styles.buttonPrimary} ${styles.button}`}>Continue Shopping</Link>
        </div>
      )}
    </div>
  );
};

export default Cart;