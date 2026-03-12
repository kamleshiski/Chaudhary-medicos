import { medicines } from "@/data/medicines";
import MedicineCard from "./MedicineCard";
import { motion } from "framer-motion";

const FeaturedMedicines = () => {
  const featured = medicines.filter((m) => m.featured);

  return (
    <section className="section-padding bg-background">
      <div className="container-pharmacy">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center"
        >
          <h2 className="text-foreground">Featured Medicines</h2>
          <p className="mt-4 text-muted-foreground">
            Commonly requested medicines always in stock.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((med) => (
            <MedicineCard key={med.id} medicine={med} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedMedicines;
