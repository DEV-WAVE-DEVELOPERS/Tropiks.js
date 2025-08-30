import React from "react";
import data from "@/public/utils";
import Dish from "@/components/dishcard";
import styles from "./page.module.css";

const BreakfastMenu = () => {
  return (
    <div className={styles.container}>
      {data.map((item) => (
        <Dish
          key={item.id}
          image={item.image}
          description={item.description}
          title={item.title}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default BreakfastMenu;
