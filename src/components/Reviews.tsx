import { reviews } from "@/data/medicines";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const Reviews = () => (
  <section className="section-padding bg-card">
    <div className="container-pharmacy">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-center"
      >
        <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <Star className="h-4 w-4 fill-current" />
          4.8 Google Rating
        </div>
        <h2 className="text-foreground">What Our Customers Say</h2>
      </motion.div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
            className="rounded-xl bg-background p-6 shadow-card"
          >
            <div className="flex gap-0.5 text-yellow-500">
              {Array.from({ length: r.rating }).map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-foreground">"{r.text}"</p>
            <p className="mt-4 text-sm font-medium text-muted-foreground">{r.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Reviews;
