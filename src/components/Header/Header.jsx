import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Search, ShoppingCart, Heart, Menu, Phone, 
  ChevronDown, ChevronRight, X, Home, Info, UserPlus
} from 'lucide-react';
import styles from './Header.module.css';
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../../CartContext";

const Header = ({ hideIcons = false }) => {
  const [language, setLanguage] = useState('English');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [womanExpanded, setWomanExpanded] = useState(false);
  const [menExpanded, setMenExpanded] = useState(false);

  const { totalItems } = useCart();
  const location = useLocation();

  const langRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setShowLangMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setShowMobileMenu(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setShowMobileMenu(false);
    setWomanExpanded(false);
    setMenExpanded(false);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.topBarContent}>
          <p>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
            <Link to="/">ShopNow</Link>
          </p>
          <button 
            className={styles.languageSelector}
            onClick={() => setShowLangMenu(!showLangMenu)}
            aria-haspopup="true"
            aria-expanded={showLangMenu}
            ref={langRef}
          >
            <span>{language}</span>
            <ChevronDown size={16} />
            {showLangMenu && (
              <div className={styles.langDropdown}>
                <button onClick={(e) => { 
                  e.stopPropagation(); 
                  setLanguage('English'); 
                  setShowLangMenu(false); 
                }}>English</button>
                <button onClick={(e) => { 
                  e.stopPropagation(); 
                  setLanguage('العربية'); 
                  setShowLangMenu(false); 
                }}>العربية</button>
              </div>
            )}
          </button>
        </div>
      </div>

      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <h1 className={styles.logo}>Exclusive</h1>
          <button 
            className={styles.menuIcon} 
            onClick={toggleMobileMenu}
            aria-label="Open menu"
            aria-expanded={showMobileMenu}
          >
            <Menu size={24} />
          </button>
          
          <ul className={styles.navMenu}>
            <li>
              <Link 
                to="/" 
                className={location.pathname === '/' ? styles.active : ''}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className={location.pathname === '/contact' ? styles.active : ''}
              >
                Contact
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className={location.pathname === '/about' ? styles.active : ''}
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                to="/signup" 
                className={location.pathname === '/signup' ? styles.active : ''}
              >
                Sign Up
              </Link>
            </li>
          </ul>
          
         
          <div className={styles.navActions}>
            <div className={styles.searchBar}>
              <input type="text" placeholder="What are you looking for?" />
              <Search size={20} />
            </div>
            {!hideIcons && (
              <>
                <Heart size={28} strokeWidth={1.5} className={styles.icon} />
                <Link 
                  to="/cart" 
                  className={styles.cartLink}
                  data-count={totalItems > 0 ? totalItems : undefined}
                >
                  <ShoppingCart size={28} strokeWidth={1.5} />
                </Link>
              </>
            )}
          </div>

          <div className={styles.navActionsMobile}>
            {!hideIcons && (
              <>
                <Heart size={22} strokeWidth={1.5} className={styles.icon} />
                <Link 
                  to="/cart" 
                  className={styles.cartLink}
                  data-count={totalItems > 0 ? totalItems : undefined}
                >
                  <ShoppingCart size={22} strokeWidth={1.5} />
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

   
      {showMobileMenu && (
        <div className={styles.mobileMenuOverlay} onClick={closeMobileMenu}>
          <div 
            className={styles.mobileMenu} 
            onClick={(e) => e.stopPropagation()}
            ref={mobileMenuRef}
          >
            <div className={styles.mobileMenuHeader}>
              <h2>Menu</h2>
              <button onClick={closeMobileMenu} aria-label="Close menu">
                <X size={24} />
              </button>
            </div>
            <div className={styles.mobileMenuContent}>
              <div className={styles.mobileSearchBar}>
                <input type="text" placeholder="What are you looking for?" />
                <Search size={20} />
              </div>
              <nav className={styles.mobileNavLinks}>
                <Link to="/" className={styles.mobileNavItem} onClick={closeMobileMenu}>
                  <Home size={20} />
                  <span>Home</span>
                </Link>
                <Link to="/contact" className={styles.mobileNavItem} onClick={closeMobileMenu}>
                  <Phone size={20} />
                  <span>Contact</span>
                </Link>
                <Link to="/about" className={styles.mobileNavItem} onClick={closeMobileMenu}>
                  <Info size={20} />
                  <span>About</span>
                </Link>
                <Link to="/signup" className={styles.mobileNavItem} onClick={closeMobileMenu}>
                  <UserPlus size={20} />
                  <span>Sign Up</span>
                </Link>
              </nav>
              <div className={styles.mobileMenuDivider}></div>
              <div className={styles.mobileCategories}>
                <h3>Categories</h3>
                <ul>
                  <li className={styles.expandableItem}>
                    <button 
                      className={styles.expandable}
                      onClick={() => setWomanExpanded(!womanExpanded)}
                      aria-expanded={womanExpanded}
                      aria-controls="women-submenu"
                    >
                      <span>Women's Fashion</span>
                      <ChevronRight size={16} className={womanExpanded ? styles.rotated : ''} />
                    </button>
                    {womanExpanded && (
                      <ul id="women-submenu" className={styles.submenu}>
                        <li><button onClick={closeMobileMenu}>Dresses</button></li>
                        <li><button onClick={closeMobileMenu}>Tops</button></li>
                        <li><button onClick={closeMobileMenu}>Shoes</button></li>
                      </ul>
                    )}
                  </li>
                  <li className={styles.expandableItem}>
                    <button 
                      className={styles.expandable}
                      onClick={() => setMenExpanded(!menExpanded)}
                      aria-expanded={menExpanded}
                      aria-controls="men-submenu"
                    >
                      <span>Men's Fashion</span>
                      <ChevronRight size={16} className={menExpanded ? styles.rotated : ''} />
                    </button>
                    {menExpanded && (
                      <ul id="men-submenu" className={styles.submenu}>
                        <li><button onClick={closeMobileMenu}>Shirts</button></li>
                        <li><button onClick={closeMobileMenu}>Pants</button></li>
                        <li><button onClick={closeMobileMenu}>Shoes</button></li>
                      </ul>
                    )}
                  </li>
                  <li><button onClick={closeMobileMenu}>Electronics</button></li>
                  <li><button onClick={closeMobileMenu}>Home & Lifestyle</button></li>
                  <li><button onClick={closeMobileMenu}>Medicine</button></li>
                  <li><button onClick={closeMobileMenu}>Sports & Outdoor</button></li>
                  <li><button onClick={closeMobileMenu}>Baby's & Toys</button></li>
                  <li><button onClick={closeMobileMenu}>Groceries & Pets</button></li>
                  <li><button onClick={closeMobileMenu}>Health & Beauty</button></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;