import Hero from "@/components/home/Hero";
import Package from "@/components/home/Package";
import Vehicles from "@/components/home/Vehicles";
import Review from "@/components/home/Review";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.page}>
      <Hero />
      <Package />
      <Vehicles />
      <Review />
      <WhyChooseUs />
    </main>
  );
}
