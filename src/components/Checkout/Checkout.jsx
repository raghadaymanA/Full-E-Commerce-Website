import React, { useState } from 'react';
import styles from './Checkout.module.css';
import Visa from '../../assets/images/visa.png';
import Mastercard from '../../assets/images/Mastercard.png';
import Paypal from '../../assets/images/Paypal.png';
import { useNavigate } from "react-router-dom";
import { useCart } from "../../CartContext"; 

const Checkout = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    companyName: '',
    streetAddress: '',
    apartment: '',
    city: '',
    phoneNumber: '',
    emailAddress: '',
    saveInfo: true
  });

  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [couponCode, setCouponCode] = useState('');
  
  const { cartItems, totalPrice } = useCart(); 
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Order placed:', { formData, paymentMethod, cartItems });
    navigate("/login");
  };


  return (
    <div className={styles.billingContainer}>
      <form onSubmit={handleSubmit}>
        <div className={styles.billingLayout}>
         
          <div className={styles.billingForm}>
            <h2 className={styles.mainTitle}>Billing Details</h2>

            <div className={styles.formGroup}>
              <label htmlFor="firstName">First Name*</label>
              <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} required className={styles.input} />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="companyName">Company Name</label>
              <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleInputChange} className={styles.input} />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="streetAddress">Street Address*</label>
              <input type="text" id="streetAddress" name="streetAddress" value={formData.streetAddress} onChange={handleInputChange} required className={styles.input} />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="apartment">Apartment, floor, etc. (optional)</label>
              <input type="text" id="apartment" name="apartment" value={formData.apartment} onChange={handleInputChange} className={styles.input} />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="city">Town/City*</label>
              <input type="text" id="city" name="city" value={formData.city} onChange={handleInputChange} required className={styles.input} />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phoneNumber">Phone Number*</label>
              <input type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} required className={styles.input} />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="emailAddress">Email Address*</label>
              <input type="email" id="emailAddress" name="emailAddress" value={formData.emailAddress} onChange={handleInputChange} required className={styles.input} />
            </div>

            <div className={styles.checkboxGroup}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" name="saveInfo" checked={formData.saveInfo} onChange={handleInputChange} className={styles.checkbox} />
                <span>Save this information for faster check-out next time</span>
              </label>
            </div>
          </div>

         
          <div className={styles.orderSummary}>
          
            <div className={styles.cartItems}>
              {cartItems.length > 0 ? (
                cartItems.map(item => (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.itemInfo}>
                      <img src={item.image} alt={item.name} className={styles.itemImage} />
                      <span className={styles.itemName}>{item.name}</span>
                    </div>
                    <span className={styles.itemPrice}>${Number(item.price).toFixed(2)}</span>
                  </div>
                ))
              ) : (
                <p className={styles.emptyCart}>Your cart is empty</p>
              )}
            </div>

            
            <div className={styles.orderTotals}>
              <div className={styles.totalRow}>
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className={`${styles.totalRow} ${styles.finalTotal}`}>
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

        
            <div className={styles.paymentMethods}>
              <label className={styles.paymentOption}>
                <input type="radio" name="payment" value="bank" checked={paymentMethod === 'bank'} onChange={(e) => setPaymentMethod(e.target.value)} className={styles.radio} />
                <span className={styles.paymentLabel}>Bank</span>
                <div className={styles.paymentLogos}>
                  <img src={Visa} alt="Visa" className={styles.paymentLogo} />
                  <img src={Mastercard} alt="Mastercard" className={styles.paymentLogo} />
                  <img src={Paypal} alt="Paypal" className={styles.paymentLogo} />
                </div>
              </label>

              <label className={styles.paymentOption}>
                <input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={(e) => setPaymentMethod(e.target.value)} className={styles.radio} />
                <span className={styles.paymentLabel}>Cash on delivery</span>
              </label>
            </div>

         
            <div className={styles.couponSection}>
              <input type="text" placeholder="Coupon Code" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} className={styles.couponInput} />
              <button type="button" className={styles.couponButton}>Apply Coupon</button>
            </div>

            <button type="submit" className={styles.placeOrderButton} disabled={cartItems.length === 0}>
              {cartItems.length === 0 ? 'Cart is Empty' : 'Place Order'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;