import React from "react";
import styles from "./signupForm.module.css";

const SignupForm = () => {
  return (
    <div className={styles.container}>
      <h2>Welcome Back!</h2>
      <div className={styles.inputBox}>
        <label style={{ fontSize: 13 }}>Full Name *</label>
        <input className={styles.input} type="text" placeholder="John Doe" />
      </div>
      <div className={styles.inputBox}>
        <label style={{ fontSize: 13 }}>Email *</label>
        <input
          className={styles.input}
          type="email"
          placeholder="your@gmail.com"
        />
      </div>
      <div className={styles.inputBox}>
        <label style={{ fontSize: 13 }}>Phone Number *</label>
        <input className={styles.input} type="text" placeholder="0500000000" />
      </div>
      <div className={styles.inputBox}>
        <label style={{ fontSize: 13 }}>Password *</label>
        <input
          className={styles.input}
          type="password"
          placeholder="********"
        />
      </div>
      <div className={styles.inputBox}>
        <label style={{ fontSize: 13 }}>Confirm Password *</label>
        <input
          className={styles.input}
          type="password"
          placeholder="********"
        />
      </div>
      <button className={styles.button}>Login</button>
      <p>Already have an account? </p>
    </div>
  );
};

export default SignupForm;
