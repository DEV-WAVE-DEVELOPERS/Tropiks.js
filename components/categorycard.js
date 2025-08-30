import React from "react";
import styles from "./categorycard.module.css";

const PopularCategory = ({ image, text }) => {
  return (
    <div className={styles.container}>
      <img className={styles.image} src={image} />
      <div className={styles.textBox}>
        <p>{text}</p>
      </div>
    </div>
  );
};

export default PopularCategory;
