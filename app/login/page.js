import React from "react";
import styles from "./page.module.css";
import LoginForm from "@/components/loginForm";
import SignupForm from "@/components/signupForm";

const page = () => {
  return (
    <div className={styles.container}>
      <div className={styles.bannerContainer}>
        <div>
          <h1>Tropiks</h1>
        </div>
        <div>
          <img src="/Images/signup.png" />
        </div>
        <div>
          <h1>Order, Enjoy, Repeat</h1>
          <p>Crave less. Satisfy more. Join us today!</p>
        </div>
      </div>
      <div className={styles.formContainer}>
        <div className={styles.form}>
          <div className={styles.buttonContainer}>
            <button className={styles.button}>Login</button>
            <button className={styles.button}>Sign UP</button>
          </div>
          <div>
            <SignupForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
