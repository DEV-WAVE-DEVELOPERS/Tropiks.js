import Link from "next/link";
import React from "react";
import styles from "./layout.module.css";

const layout = ({ children }) => {
  return (
    <div className={styles.container}>
      <div className={styles.menu}>
        <div>
          <h1 className={styles.header}>Our Menu</h1>
          <p className={styles.paragraph}>
            Choose what makes your taste buds happy
          </p>
        </div>
        <div className={styles.nav}>
          <Link className={styles.link} href={"/menu/breakfast"}>
            Breakfast
          </Link>
          <Link className={styles.link} href={"/menu/lunch"}>
            Lunch
          </Link>
          <Link className={styles.link} href={"/menu/dinner"}>
            Dinner
          </Link>
          <Link className={styles.link} href={"/menu/dessert"}>
            Dessert
          </Link>
          <Link className={styles.link} href={"/menu/drinks"}>
            Drinks
          </Link>
        </div>
      </div>
      <div className={styles.children}>{children}</div>
    </div>
  );
};

export default layout;
