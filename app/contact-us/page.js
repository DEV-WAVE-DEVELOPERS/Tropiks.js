import React from "react";
import styles from "./page.module.css";

const Page = () => {
  return (
    <div className={styles.container}>
      <div className={styles.banner}>
        <h1>We'd Love to Hear from You</h1>
        <p>
          Have questions, feedback, or need support? Get in touch with us today
        </p>
      </div>
      <div className={styles.location}>
        <div className={styles.addressBox}>
          <div>
            <h2>Contact Information</h2>
            <div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={25}
                  fill="white"
                  stroke="#ff6b00"
                  strokeWidth={40}
                  viewBox="0 0 640 640"
                >
                  <path d="M224.2 89C216.3 70.1 195.7 60.1 176.1 65.4L170.6 66.9C106 84.5 50.8 147.1 66.9 223.3C104 398.3 241.7 536 416.7 573.1C493 589.3 555.5 534 573.1 469.4L574.6 463.9C580 444.2 569.9 423.6 551.1 415.8L453.8 375.3C437.3 368.4 418.2 373.2 406.8 387.1L368.2 434.3C297.9 399.4 241.3 341 208.8 269.3L253 233.3C266.9 222 271.6 202.9 264.8 186.3L224.2 89z" />
                </svg>
              </div>
              <div>
                <h3>Phone Number</h3>
                <p>{"(+233) 24 385 5371"}</p>
              </div>
            </div>
            <div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={25}
                  fill="white"
                  stroke="#ff6b00"
                  strokeWidth={40}
                  viewBox="0 0 640 640"
                >
                  <path d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z" />
                </svg>
              </div>
              <div>
                <h3>Email Address</h3>
                <p>{"info:tropiksfoods.gh@gmail.com"}</p>
              </div>
            </div>
            <div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={25}
                  fill="white"
                  stroke="#ff6b00"
                  strokeWidth={40}
                  viewBox="0 0 640 640"
                >
                  <path d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z" />
                </svg>
              </div>
              <div>
                <h3>Address</h3>
                <p>{"Evandy Hostel, University of Ghana"}</p>
              </div>
            </div>
            <div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={25}
                  fill="white"
                  stroke="#ff6b00"
                  strokeWidth={40}
                  viewBox="0 0 640 640"
                >
                  <path d="M320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z" />
                </svg>
              </div>
              <div>
                <h3>Opening Hours</h3>
                <p>{"Monday - Saturday: 11:30am - 11:30pm"}</p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.mapBox}>
          <h2>Find Us</h2>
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
          <button>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={25}
              fill="white"
              stroke="#ff6b00"
              strokeWidth={40}
              viewBox="0 0 640 640"
            >
              <path d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z" />
            </svg>
            Get Directions
          </button>
        </div>
      </div>
      <div></div>
      <div></div>
    </div>
  );
};

export default Page;
