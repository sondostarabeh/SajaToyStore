import React from "react";
import styles from "./SideNavbar.module.css";

const ageCategories = [
  { id: 1, label: "0-2 שנים", link: "/age/0-2" },
  { id: 2, label: "3-5 שנים", link: "/age/3-5" },
  { id: 3, label: "6-8 שנים", link: "/age/6-8" },
  { id: 4, label: "9-12 שנים", link: "/age/9-12" },
  { id: 5, label: "13+ שנים", link: "/age/13-plus" },
];

export default function AgeSideNavbar() {
  return (
    <nav className={styles.sideNavbar}>
      <h3>קטגוריות לפי גיל</h3>
      <ul>
        {ageCategories.map((cat) => (
          <li key={cat.id}>
            <a href={cat.link}>{cat.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
