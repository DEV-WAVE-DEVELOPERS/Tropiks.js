import React from "react";
import styles from "./hero.module.css";

const Banner = () => {
  return (
    <div className={styles.container}>
      <div className={styles.main}>
        <p style={{ color: "white" }}>
          Order restaurant food, takeaway and groceries.
        </p>
        <h2 style={{ color: "white", fontSize: 50 }}>Feast Your Senses,</h2>
        <h2 style={{ color: "#ff6b00", fontSize: 50 }}>Fast and Fresh</h2>
        <div className={styles.buttonContainer}>
          <button className={styles.button}>Order Now</button>
          <button className={styles.button}>Reserve A Table</button>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default Banner;
