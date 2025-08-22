import React from 'react';
import styles from './Header.module.css';
import logo from '../../assets/images/logo.png'; // Assuming you have a logo image in your assets
const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.wrapper}>
        
        {/* לוגו ושם */}
        <div className={styles.logoContainer}>
          <img 
            src={logo}
            alt="Saja Toys Logo" 
            className={styles.logo}
          />
          <div className={styles.texts}>
            <h1 className={styles.siteName}>Saja Toys</h1>
            <p className={styles.tagline}>עולם של צעצועים, כיף וחיוכים!</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
