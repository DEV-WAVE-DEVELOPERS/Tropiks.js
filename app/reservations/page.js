import React from "react";
import styles from "./page.module.css";

const Reservations = () => {
  return (
    <div className={styles.container}>
      <h1>Reserve A Table</h1>
      <p>Book your seat with us and enjoy a delightful dinning experience</p>
      <div className={styles.formContainer}>
        <h2>Reservation Details</h2>
        <form className={styles.form}>
          <label className={styles.label}>
            <p>Full Name *</p>
            <input
              className={styles.input}
              type="text"
              placeholder="Enter your full name"
            />
          </label>
          <label className={styles.label}>
            <p>Phone Number *</p>
            <input
              className={styles.input}
              type="text"
              placeholder="Enter your phone number"
            />
          </label>
          <label className={styles.label}>
            <p>Email Address *</p>
            <input
              className={styles.input}
              type="email"
              placeholder="Enter your email"
            />
          </label>
          <label className={styles.label}>
            <p>Select Date *</p>
            <input
              className={styles.input}
              type="date"
              placeholder="dd/mm/yyyy"
            />
          </label>
          <label className={styles.label}>
            <p>Select Time</p>
            <input
              className={styles.input}
              type="time"
              placeholder="Select a time"
            />
          </label>
          <label className={styles.label}>
            <p>Number of Guests</p>
            <input
              className={styles.input}
              type="number"
              placeholder="2 Guests"
            />
          </label>
          <label className={styles.textLabel}>
            <p>{"Special Request (optional)"}</p>
            <textarea
              defaultValue={"Tell us about any special request or preferences"}
              className={styles.textarea}
            ></textarea>
          </label>
          <button className={styles.submit}>Confirm Reservation</button>
        </form>
      </div>
      <div className={styles.locationContainer}>
        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.3479386221265!2d-0.18492362650147764!3d5.66271983257042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9d00148cc2e5%3A0x144cecd5ce07547a!2sTropiks%20Restaurant%20%26%20Grill!5e0!3m2!1sen!2sgh!4v1755060773628!5m2!1sen!2sgh"
            width="100%"
            height="250"
            className={styles.map}
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <div className={styles.locationBox}>
          <h2>Our Location</h2>
          <div className={styles.locationItem}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={30}
              stroke="#ff6b00"
              fill="white"
              strokeWidth={50}
              viewBox="0 0 640 640"
            >
              <path d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z" />
            </svg>
            <div>
              <h3>Address</h3>
              <p>Evandy Hostel, University of Ghana. Legon, Accra</p>
            </div>
          </div>
          <div className={styles.locationItem}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={30}
              fill="#ff6b00"
              viewBox="0 0 640 640"
            >
              <path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z" />
            </svg>
            <div>
              <h3>Opening Hours</h3>
              <p>Monday - Saturday: 11:30 AM to 11:30 PM</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.help}>
        <h2>Need help?</h2>
        <p>Call us directly at</p>
        <div className={styles.locationItem}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={30}
            fill="#ff6b00"
            viewBox="0 0 640 640"
          >
            <path d="M224.2 89C216.3 70.1 195.7 60.1 176.1 65.4L170.6 66.9C106 84.5 50.8 147.1 66.9 223.3C104 398.3 241.7 536 416.7 573.1C493 589.3 555.5 534 573.1 469.4L574.6 463.9C580 444.2 569.9 423.6 551.1 415.8L453.8 375.3C437.3 368.4 418.2 373.2 406.8 387.1L368.2 434.3C297.9 399.4 241.3 341 208.8 269.3L253 233.3C266.9 222 271.6 202.9 264.8 186.3L224.2 89z" />
          </svg>
          <h3>{"(+233) 5486-93491"}</h3>
        </div>
      </div>
      <div className={styles.ambiance}>
        <h3>Restaurant Ambiance</h3>
        <img width={"100%"} src="/images/ambiance.png" />
        <p>
          Experience the warm and inviting atmosphere of our restaurant, perfect
          for both casual dinning and special occasions.
        </p>
      </div>
    </div>
  );
};

export default Reservations;
