import VehiclesCard from "@/components/common/VehiclesCard";
import styles from "@/app/page.module.css";

const FLEET_VEHICLES = [
  {
    id: "toyota-innova-7-seater",
    name: "Toyota Innova",
    seats: 7,
    badge: "AC Family MPV",
    image: "/7seaterinnova.jpeg",
    href: "/contact",
  },
  {
    id: "tempo-traveller-12-seater",
    name: "Force Tempo Traveller",
    seats: 12,
    badge: "AC Pushback",
    image: "/12seatertraveler.jpeg",
    href: "/contact",
  },
  {
    id: "tempo-traveller-14-seater",
    name: "Executive Tempo Traveller",
    seats: 14,
    badge: "AC Pushback",
    image: "/14seatertraveler.jpeg",
    href: "/contact",
  },
  {
    id: "tempo-traveller-17-seater",
    name: "Luxury Tempo Traveller",
    seats: 17,
    badge: "AC Comfort",
    image: "/17seatertraveler.jpeg",
    href: "/contact",
  },
  {
    id: "executive-mini-coach-26",
    name: "Tata Marcopolo Mini Coach",
    seats: 26,
    badge: "AC Mini Coach",
    image: "/26seaterbus.jpeg",
    href: "/contact",
  },
  {
    id: "luxury-tourist-coach-49",
    name: "Lakshya Luxury Coach",
    seats: 49,
    badge: "AC Pushback",
    image: "/49seaterbus.jpeg",
    href: "/contact",
  },
];

export default function Vehicles() {
  return (
    <section
      id="vehicles"
      className={styles.vehicles}
      aria-labelledby="vehicles-title"
    >
      <div className={styles.vehiclesContainer}>
        <div className={styles.vehiclesHeader}>
          <span className={styles.vehiclesEyebrow}>Our Fleet</span>
          <h2 id="vehicles-title" className={styles.vehiclesTitle}>
            Comfortable{" "}
            <span className={styles.vehiclesTitleAccent}>Vehicles</span> for
            Every Group
          </h2>
          <p className={styles.vehiclesDescription}>
            Well-maintained MPVs, tempo travellers, and luxury coaches equipped
            for safe, smooth, and memorable journeys across Kerala and India.
          </p>
        </div>

        <div className={styles.vehiclesGrid}>
          {FLEET_VEHICLES.map((vehicle) => (
            <VehiclesCard
              key={vehicle.id}
              image={vehicle.image}
              alt={vehicle.name}
              name={vehicle.name}
              seats={vehicle.seats}
              badge={vehicle.badge}
              buttonText="Book Now"
              href={vehicle.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
