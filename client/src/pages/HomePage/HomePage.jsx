import React, { useState } from 'react';
import styles from './HomePage.module.css';
//import SideNavbar from '../../components/SideNavbar/SideNavbar.jsx';
import Products from '../Products/Products.jsx'; // רכיב לדוגמה
import theme from '../../assets/images/theme.jpg'
const HomePage = () => {
  const [showProducts, setShowProducts] = useState(false);

  return (
    <div className={styles.pageContainer}>

      <main className={styles.mainContent}>
        {!showProducts ? (
          <>
          <img src={theme} alt="Theme" className={styles.themeImage} />
            <h1>ברוכים הבאים לחנות צעצועים שלנו!</h1>
            <p>גלו את המבחר הרחב של צעצועים איכותיים לילדים בכל הגילאים.</p>
            <p>התחילו את הקניות שלכם עכשיו!</p>

            <button
              className={styles.primaryButton}
              onClick={() => setShowProducts(true)}
            >
              קניות עכשיו
            </button>

            <section className={styles.specialDeals}>
              <h2>מבצעים מיוחדים</h2>
              <p>אל תפספסו את המבצעים החמים שלנו!</p>
              <button
                className={styles.secondaryButton}
                onClick={() => alert('עוברים לדף מבצעים')}
              >
                ראו את המבצעים
              </button>
            </section>
          </>
        ) : (
          <Products /> // רכיב שמוצג אחרי לחיצה
        )}
      </main>
    </div>
  );
};

export default HomePage;
