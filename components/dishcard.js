import React from "react";
import styles from "./dishcard.module.css";

const Dish = ({ image, title, description, price }) => {
  return (
    <div className={styles.container}>
      <div>
        <img className={styles.image} src={image} />
      </div>
      <div className={styles.textBox}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.description}>{description}</p>
        <div className={styles.actionContainer}>
          <h4 style={{ fontSize: 13 }}>GHS {price}</h4>
          <button className={styles.button}>Add To Cart</button>
        </div>
      </div>
    </div>
  );
};

export default Dish;
