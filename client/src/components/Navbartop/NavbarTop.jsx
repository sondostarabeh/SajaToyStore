import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaUser, FaShoppingCart } from 'react-icons/fa';
import styles from './NavBarTop.module.css';
import { useSelector } from 'react-redux';

export default function NavBar() {
  const { userInfo } = useSelector((state) => state.users);

  return (
    <nav className={styles.navbar}>
      <div className={styles.leftLinks}>
        <Link to="/" className={styles.navLink}>
          <FaHome className={styles.navIcon} />
          דף בית
        </Link>
        <Link to="/cart" className={styles.navLink}>
              <FaShoppingCart className={styles.navIcon} />
              סל קניות
            </Link>
        {userInfo && (
          <>
            <Link to="/profile" className={styles.navLink}>
              <FaUser className={styles.navIcon} />
              שלום, {userInfo.username}
            </Link>

          </>
        )}
      </div>

      {!userInfo && (
        <div className={styles.rightLinks}>
           
          <Link to="/login" className={styles.navLink}>התחבר</Link>
          <Link to="/register" className={styles.navLink}>הירשם</Link>
        </div>
      )}
    </nav>
  );
}
