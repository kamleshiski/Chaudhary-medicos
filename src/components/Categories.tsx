import { Link } from "react-router-dom";
import { categories } from "@/data/medicines";
import { Pill, Thermometer, Heart, Apple, Activity, Cross, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ReactNode> = {
  Pill: <Pill className="h-6 w-6" />,
  Thermometer: <Thermometer className="h-6 w-6" />,
  Heart: <Heart className="h-6 w-6" />,
  Apple: <Apple className="h-6 w-6" />,
  Activity: <Activity className="h-6 w-6" />,
  Cross: <Cross className="h-6 w-6" />,
  Sparkles: <Sparkles className="h-6 w-6" />,
};

const Categories = () => {
  return (
    <section className="section-padding bg-card" id="categories">
      <div className="container-pharmacy">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center"
        >
          <h2 className="text-foreground">Medicine Categories</h2>
          <p className="mt-4 text-muted-foreground">
            Browse medicines by category to find what you need.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link
                to={`/order?category=${cat.id}`}
                className="group flex items-center gap-4 rounded-2xl bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative overflow-hidden border border-transparent hover:border-border"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                  {iconMap[cat.icon]}
                </div>
                <div className="relative z-10">
                  <p className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">{cat.name}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{cat.count} items</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
