// src/pages/AdminDashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import styles from './styles/AdminDashboard.module.css'; // CSS Modules

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className={styles.dashboard}>
      <h1>ברוך הבא, מנהל</h1>
      <p>כאן תוכל לנהל את החנות הדיגיטלית שלך</p>

      <div className={styles.cards}>
        <div className={styles.card} onClick={() => navigate("/admin/users")}>
          👤 ניהול משתמשים
          <p>צפה, הוסף או עדכן משתמשים</p>
        </div>
        <div className={styles.card} onClick={() => navigate("/admin/products")}>
          🛒 ניהול מוצרים
          <p>הוסף, עדכן או מחק מוצרים</p>
        </div>
        <div className={styles.card} onClick={() => navigate("/admin/orders")}>
          📦 ניהול הזמנות
          <p>בדוק סטטוס הזמנות ותשלומים</p>
        </div>
      </div>
    </div>
  );
}
