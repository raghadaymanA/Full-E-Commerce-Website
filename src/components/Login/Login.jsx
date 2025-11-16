import React, { useState } from 'react';
import styles from './Login.module.css';
import loginImage from '../../assets/images/Side Image.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login submitted:', { email, password });
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginSection}>
        <div className={styles.imageContainer}>
          <img 
            src={loginImage} 
            alt="Shopping cart with phone" 
            className={styles.loginImage}
          />
        </div>

        <div className={styles.formContainer}>
          <div className={styles.formContent}>
            <h1 className={styles.title}>Log in to Exclusive</h1>
            <p className={styles.subtitle}>Enter your details below</p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  placeholder="Email or Phone Number"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.actionContainer}>
                <button type="submit" className={styles.loginButton}>
                  Log In
                </button>
                <a href="#" className={styles.forgotPassword}>
                  Forget Password?
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;