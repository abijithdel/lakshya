import VehiclesCard from "@/components/common/VehiclesCard";
import styles from "@/app/page.module.css";

const VEHICLE_IMAGE =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd2KosIUtwXamr7j8LqJb_g7_STHaiK9E7uJQDdBl8eA&s=10";

const FLEET_VEHICLES = [
  {
    id: "luxury-tourist-coach",
    name: "Lakshya Luxury Coach",
    seats: 49,
    badge: "AC Pushback",
    image: VEHICLE_IMAGE,
    href: "/contact",
  },
  {
    id: "executive-mini-coach",
    name: "Executive Mini Coach",
    seats: 26,
    badge: "AC Comfort",
    image: VEHICLE_IMAGE,
    href: "/contact",
  },
  {
    id: "premium-tempo-traveller",
    name: "Premium Tempo Traveller",
    seats: 17,
    badge: "Group Tour",
    image: VEHICLE_IMAGE,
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
            Well-maintained coaches and travellers equipped for safe, smooth,
            and memorable journeys across Kerala and India.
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
