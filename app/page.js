import Hero from "@/components/home/Hero";
import Package from "@/components/home/Package";
import Vehicles from "@/components/home/Vehicles";
import Review from "@/components/home/Review";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import {
  createPageMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
} from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = createPageMetadata({
  title: { absolute: DEFAULT_TITLE },
  description: DEFAULT_DESCRIPTION,
  path: "/",
  keywords: [
    "Lakshya Travels Thrissur",
    "Kerala tour packages from Thrissur",
    "49 seater luxury coach Kerala",
    "26 seater mini bus rental Thrissur",
    "12 14 17 seater tempo traveller Thrissur",
  ],
});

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
