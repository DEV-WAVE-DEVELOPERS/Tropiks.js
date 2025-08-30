import React from "react";
import styles from "./page.module.css";

const AboutUs = () => {
  return (
    <div className={styles.container}>
      <div className={styles.banner}>
        <h1 style={{ fontSize: 50, color: "white" }}>
          Our Story Begins With Flavor
        </h1>
        <p style={{ fontSize: 25, color: "white" }}>
          From our kitchen to your table discover the passion behind every dish
        </p>
        <button className={styles.button}>Explore Our Menu</button>
      </div>
      <div className={styles.missionStatement}>
        <img className={styles.missionImage} src="./images/mission-image.png" />
        <div className={styles.mission}>
          <h1>Who Are We?</h1>
          <p style={{ fontSize: 16 }}>
            "Founded in 2010, our restaurant began with a simple vision: to
            create a place where food, family, and flavor come together. What
            started as a small family kitchen has grown into a beloved dining
            destination, but our commitment to quality remains unchanged. "
          </p>
          <p style={{ fontSize: 16 }}>
            Every dish we serve is crafted with locally sourced ingredients and
            prepared with techniques passed down through generations. Our chefs
            blend traditional methods with innovative approaches to create meals
            that are both familiar and exciting. We believe dinning is about
            more than just eating, it's about creating memories. Whether you're
            celebrating a special occasion or enjoying a casual meal, we strive
            to make every visit memorable.
          </p>
        </div>
      </div>
      <div className={styles.values}>
        <h1>Our Missions And Values</h1>
        <p>
          To create exceptional dinning experiences that celebrate the joy of
          food and bring people together.
        </p>
        <div className={styles.missionBoxContainer}>
          <div className={styles.missionBox}>
            <div className={styles.icon}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="white"
                strokeWidth={25}
                stroke="#ff6b00"
                viewBox="0 0 640 640"
              >
                <path d="M535.3 70.7C541.7 64.6 551 62.4 559.6 65.2C569.4 68.5 576 77.7 576 88L576 274.9C576 406.1 467.9 512 337.2 512C260.2 512 193.8 462.5 169.7 393.3C134.3 424.1 112 469.4 112 520C112 533.3 101.3 544 88 544C74.7 544 64 533.3 64 520C64 445.1 102.2 379.1 160.1 340.3C195.4 316.7 237.5 304 280 304L360 304C373.3 304 384 293.3 384 280C384 266.7 373.3 256 360 256L280 256C240.3 256 202.7 264.8 169 280.5C192.3 210.5 258.2 160 336 160C402.4 160 451.8 137.9 484.7 116C503.9 103.2 520.2 87.9 535.4 70.7z" />
              </svg>
            </div>
            <h3>Fresh Ingrdients</h3>
            <p style={{ textAlign: "center" }}>
              We source locally to ensure quality and freshness in every dish.
            </p>
          </div>
          <div className={styles.missionBox}>
            <div className={styles.icon}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="white"
                strokeWidth={25}
                stroke="#ff6b00"
                viewBox="0 0 640 640"
              >
                <path d="M320 80C377.4 80 424 126.6 424 184C424 241.4 377.4 288 320 288C262.6 288 216 241.4 216 184C216 126.6 262.6 80 320 80zM96 152C135.8 152 168 184.2 168 224C168 263.8 135.8 296 96 296C56.2 296 24 263.8 24 224C24 184.2 56.2 152 96 152zM0 480C0 409.3 57.3 352 128 352C140.8 352 153.2 353.9 164.9 357.4C132 394.2 112 442.8 112 496L112 512C112 523.4 114.4 534.2 118.7 544L32 544C14.3 544 0 529.7 0 512L0 480zM521.3 544C525.6 534.2 528 523.4 528 512L528 496C528 442.8 508 394.2 475.1 357.4C486.8 353.9 499.2 352 512 352C582.7 352 640 409.3 640 480L640 512C640 529.7 625.7 544 608 544L521.3 544zM472 224C472 184.2 504.2 152 544 152C583.8 152 616 184.2 616 224C616 263.8 583.8 296 544 296C504.2 296 472 263.8 472 224zM160 496C160 407.6 231.6 336 320 336C408.4 336 480 407.6 480 496L480 512C480 529.7 465.7 544 448 544L192 544C174.3 544 160 529.7 160 512L160 496z" />
              </svg>
            </div>
            <h3>Family-Friendly</h3>
            <p style={{ textAlign: "center" }}>
              Creating a welcoming atmosphere for guests of all ages.
            </p>
          </div>
          <div className={styles.missionBox}>
            <div className={styles.icon}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="white"
                strokeWidth={25}
                stroke="#ff6b00"
                viewBox="0 0 640 640"
              >
                <path d="M32 160C32 124.7 60.7 96 96 96L384 96C419.3 96 448 124.7 448 160L448 192L498.7 192C515.7 192 532 198.7 544 210.7L589.3 256C601.3 268 608 284.3 608 301.3L608 448C608 483.3 579.3 512 544 512L540.7 512C530.3 548.9 496.3 576 456 576C415.7 576 381.8 548.9 371.3 512L268.7 512C258.3 548.9 224.3 576 184 576C143.7 576 109.8 548.9 99.3 512L96 512C60.7 512 32 483.3 32 448L32 160zM544 352L544 301.3L498.7 256L448 256L448 352L544 352zM224 488C224 465.9 206.1 448 184 448C161.9 448 144 465.9 144 488C144 510.1 161.9 528 184 528C206.1 528 224 510.1 224 488zM456 528C478.1 528 496 510.1 496 488C496 465.9 478.1 448 456 448C433.9 448 416 465.9 416 488C416 510.1 433.9 528 456 528z" />
              </svg>
            </div>
            <h3>Fast delivery</h3>
            <p style={{ textAlign: "center" }}>
              Bringing our flavors to your doorstep, hot and fresh.
            </p>
          </div>
          <div className={styles.missionBox}>
            <div className={styles.icon}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="white"
                strokeWidth={25}
                stroke="#ff6b00"
                viewBox="0 0 640 640"
              >
                <path d="M568.3 75.1C557.3 62.4 538.5 60.3 525 70.2L316.3 224L461.3 224L566.6 118.6C578.4 106.8 579.2 87.8 568.2 75.1zM96 256C78.3 256 64 270.3 64 288C64 305.7 78.3 320 96 320C96 402.5 139.4 467.7 219.9 496.2C208.8 510.1 200.5 526.5 196 544.3C191.6 561.4 206.4 576 224.1 576L416.1 576C433.8 576 448.5 561.4 444.2 544.3C439.7 526.5 431.4 510.2 420.3 496.2C500.8 467.6 544.2 402.5 544.2 320C561.9 320 576.2 305.7 576.2 288C576.2 270.3 561.9 256 544.2 256L96 256z" />
              </svg>
            </div>
            <h3>Authentic Recipes</h3>
            <p style={{ textAlign: "center" }}>
              Traditional techniques with a modern creative twist.
            </p>
          </div>
        </div>
      </div>
      <div>
        <h1>Meet The Chefs</h1>
        <p>
          The talented individuals behind every delicious meal and memorable
          experience.
        </p>
        <div></div>
      </div>
      <div>
        <h1>Visit Us</h1>
        <p>We'd love to welcome you to our restaurant. Here's how to find us</p>
        <div></div>
      </div>
    </div>
  );
};

export default AboutUs;
