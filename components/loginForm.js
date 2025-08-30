import React from "react";
import styles from "./loginForm.module.css";

const LoginForm = () => {
  return (
    <div className={styles.container}>
      <h2>Welcome Back!</h2>
      <div className={styles.inputBox}>
        <label style={{ fontSize: 13 }}>Email *</label>
        <input
          className={styles.input}
          type="email"
          placeholder="your@gmail.com"
        />
      </div>
      <div className={styles.inputBox}>
        <label style={{ fontSize: 13 }}>Password *</label>
        <input
          className={styles.input}
          type="password"
          placeholder="********"
        />
      </div>
      <button className={styles.button}>Login</button>
      <p>Don't have an account? </p>
    </div>
  );
};

export default LoginForm;
