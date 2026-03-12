import { Search } from "lucide-react";
import { useState } from "react";
import { medicines } from "@/data/medicines";
import MedicineCard from "./MedicineCard";
import { motion } from "framer-motion";

const QuickSearch = () => {
  const [query, setQuery] = useState("");
  const filtered = query.length > 1
    ? medicines.filter((m) =>
        m.name.toLowerCase().includes(query.toLowerCase()) ||
        m.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <section className="section-padding bg-background" id="search">
      <div className="container-pharmacy">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-foreground">Find Your Medicine</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Search our catalog to check availability and add medicines to your order.
          </p>
          <div className="relative mt-8">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search medicines, e.g. Paracetamol, Cough Syrup..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 w-full rounded-xl border border-input bg-card pl-12 pr-4 text-foreground shadow-card placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            />
          </div>
        </motion.div>

        {filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.slice(0, 6).map((med) => (
              <MedicineCard key={med.id} medicine={med} />
            ))}
          </motion.div>
        )}
        {query.length > 1 && filtered.length === 0 && (
          <p className="mt-6 text-center text-muted-foreground">
            No medicines found. Try a different search or{" "}
            <a href="tel:+919319114401" className="text-primary underline">call us</a> for assistance.
          </p>
        )}
      </div>
    </section>
  );
};

export default QuickSearch;
