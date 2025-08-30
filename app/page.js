import Image from "next/image";
import styles from "./page.module.css";
import Banner from "@/components/hero";
import PopularCategory from "@/components/categorycard";
import Dish from "@/components/dishcard";
import data from "@/public/utils";
import { reviews } from "@/public/utils";
import RatingCard from "@/components/ratingcard";

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.banner}>
        <Banner />
      </div>
      <h1>Popular Category</h1>
      <div className={styles.popularCategory}>
        <PopularCategory image={"/images/c6.jpg"} text={"Fast Food"} />
        <PopularCategory image={"/images/c5.jpg"} text={"Salads"} />
        <PopularCategory image={"/images/c4.jpg"} text={"Noodles & Casuals"} />
        <PopularCategory image={"/images/c3.jpg"} text={"Pizza"} />
        <PopularCategory image={"/images/c2.jpg"} text={"Breakfast"} />
        <PopularCategory image={"/images/c1.jpg"} text={"Sauces"} />
      </div>
      <h1>Menu Categories</h1>
      <div className={styles.menuCategory}>
        <div className={styles.menucard}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={40}
            fill="#ff6b00"
            viewBox="0 0 640 640"
          >
            <path d="M96 128C96 110.3 110.3 96 128 96L480 96C550.7 96 608 153.3 608 224C608 294.7 550.7 352 480 352C480 405 437 448 384 448L192 448C139 448 96 405 96 352L96 128zM544 224C544 188.7 515.3 160 480 160L480 288C515.3 288 544 259.3 544 224zM96 512L480 512C497.7 512 512 526.3 512 544C512 561.7 497.7 576 480 576L96 576C78.3 576 64 561.7 64 544C64 526.3 78.3 512 96 512z" />
          </svg>
          <p>Breakfast</p>
        </div>
        <div className={styles.menucard}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={40}
            fill="#ff6b00"
            viewBox="0 0 640 640"
          >
            <path d="M112 448C103.2 448 96 455.2 96 464C96 508.2 131.8 544 176 544L464 544C508.2 544 544 508.2 544 464C544 455.2 536.8 448 528 448L112 448zM96 266C96 278.2 105.9 288 118 288L522 288C534.2 288 544 278.1 544 266C544 248.8 541.4 231.6 533.2 216.5C511 175.7 450.9 96 320 96C189.1 96 129 175.6 106.8 216.5C98.6 231.6 96 248.8 96 266zM64 368C64 385.7 78.3 400 96 400L544 400C561.7 400 576 385.7 576 368C576 350.3 561.7 336 544 336L96 336C78.3 336 64 350.3 64 368zM320 136C333.3 136 344 146.7 344 160C344 173.3 333.3 184 320 184C306.7 184 296 173.3 296 160C296 146.7 306.7 136 320 136zM184 192C184 178.7 194.7 168 208 168C221.3 168 232 178.7 232 192C232 205.3 221.3 216 208 216C194.7 216 184 205.3 184 192zM432 168C445.3 168 456 178.7 456 192C456 205.3 445.3 216 432 216C418.7 216 408 205.3 408 192C408 178.7 418.7 168 432 168z" />
          </svg>
          <p>Lunch</p>
        </div>
        <div className={styles.menucard}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={40}
            fill="#ff6b00"
            viewBox="0 0 640 640"
          >
            <path d="M127.9 78.4C127.1 70.2 120.2 64 112 64C103.8 64 96.9 70.2 96 78.3L81.9 213.7C80.6 219.7 80 225.8 80 231.9C80 277.8 115.1 315.5 160 319.6L160 544C160 561.7 174.3 576 192 576C209.7 576 224 561.7 224 544L224 319.6C268.9 315.5 304 277.8 304 231.9C304 225.8 303.4 219.7 302.1 213.7L287.9 78.3C287.1 70.2 280.2 64 272 64C263.8 64 256.9 70.2 256.1 78.4L242.5 213.9C241.9 219.6 237.1 224 231.4 224C225.6 224 220.8 219.6 220.2 213.8L207.9 78.6C207.2 70.3 200.3 64 192 64C183.7 64 176.8 70.3 176.1 78.6L163.8 213.8C163.3 219.6 158.4 224 152.6 224C146.8 224 142 219.6 141.5 213.9L127.9 78.4zM512 64C496 64 384 96 384 240L384 352C384 387.3 412.7 416 448 416L480 416L480 544C480 561.7 494.3 576 512 576C529.7 576 544 561.7 544 544L544 96C544 78.3 529.7 64 512 64z" />
          </svg>
          <p>Dinner</p>
        </div>
        <div className={styles.menucard}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={40}
            fill="#ff6b00"
            viewBox="0 0 640 640"
          >
            <path d="M463.1 224C463.7 218.7 464 213.4 464 208C464 128.5 399.5 64 320 64C240.5 64 176 128.5 176 208C176 213.4 176.3 218.7 176.9 224L176 224C149.5 224 128 245.5 128 272C128 298.5 149.5 320 176 320L464 320C490.5 320 512 298.5 512 272C512 245.5 490.5 224 464 224L463.1 224zM192 368L297.2 593.5C301.3 602.3 310.2 608 320 608C329.8 608 338.6 602.3 342.8 593.5L448 368L192 368z" />
          </svg>
          <p>Desserts</p>
        </div>
        <div className={styles.menucard}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={40}
            fill="#ff6b00"
            viewBox="0 0 640 640"
          >
            <path d="M240 32C240 14.3 254.3 0 272 0L368 0C385.7 0 400 14.3 400 32C400 43.8 393.6 54.2 384 59.7L384 205.3C440.5 230 480 286.4 480 352L480 576C480 611.3 451.3 640 416 640L224 640C188.7 640 160 611.3 160 576L160 352C160 286.4 199.5 230 256 205.3L256 59.7C246.4 54.2 240 43.8 240 32zM256 352C238.3 352 224 366.3 224 384L224 512C224 529.7 238.3 544 256 544L384 544C401.7 544 416 529.7 416 512L416 384C416 366.3 401.7 352 384 352L256 352z" />
          </svg>
          <p>Drinks</p>
        </div>
      </div>
      <h1>Featured Dishes</h1>
      <div className={styles.dishBox}>
        {data.map((item) => (
          <Dish
            key={item.id}
            image={item.image}
            title={item.name}
            description={item.description}
            price={item.price}
          />
        ))}
      </div>

      <div className={styles.secondBanner}>
        <img
          className={styles.secondBannerImage}
          src="/images/banner-two.jpg"
        />
        <div className={styles.secondBannerDescription}>
          <h3 className={styles.secondBannerTitle}>Chef's Special</h3>
          <h3 className={styles.secondBannerSubtitle}>Chicken Caesar</h3>
          <p>by chef Matilda Owusu</p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <div className={styles.ratingBox}>
            <p>GHS 70.00</p>
            <div className={styles.ratings}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#ff6b00"
                viewBox="0 0 640 640"
              >
                <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#ff6b00"
                viewBox="0 0 640 640"
              >
                <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#ff6b00"
                viewBox="0 0 640 640"
              >
                <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#ff6b00"
                viewBox="0 0 640 640"
              >
                <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" />
              </svg>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                stroke="#ff6b00"
                strokeWidth={30}
                viewBox="0 0 640 640"
              >
                <path d="M320.1 32C329.1 32 337.4 37.1 341.5 45.1L415 189.3L574.9 214.7C583.8 216.1 591.2 222.4 594 231C596.8 239.6 594.5 249 588.2 255.4L473.7 369.9L499 529.8C500.4 538.7 496.7 547.7 489.4 553C482.1 558.3 472.4 559.1 464.4 555L320.1 481.6L175.8 555C167.8 559.1 158.1 558.3 150.8 553C143.5 547.7 139.8 538.8 141.2 529.8L166.4 369.9L52 255.4C45.6 249 43.4 239.6 46.2 231C49 222.4 56.3 216.1 65.3 214.7L225.2 189.3L298.8 45.1C302.9 37.1 311.2 32 320.2 32zM320.1 108.8L262.3 222C258.8 228.8 252.3 233.6 244.7 234.8L119.2 254.8L209 344.7C214.4 350.1 216.9 357.8 215.7 365.4L195.9 490.9L309.2 433.3C316 429.8 324.1 429.8 331 433.3L444.3 490.9L424.5 365.4C423.3 357.8 425.8 350.1 431.2 344.7L521 254.8L395.5 234.8C387.9 233.6 381.4 228.8 377.9 222L320.1 108.8z" />
              </svg>
            </div>
            <p>(57 reviews)</p>
          </div>
          <button className={styles.button}>Try Now</button>
        </div>
      </div>
      <div>
        <h1>Customer Testimonials</h1>
        <p>What our valued guests say about us</p>
      </div>
      <div className={styles.ratingList}>
        {reviews.slice(0, 4).map((item) => (
          <RatingCard key={item.id} d={item} />
        ))}
      </div>
    </div>
  );
}
