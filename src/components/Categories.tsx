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
                className="flex items-center gap-4 rounded-xl bg-background p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {iconMap[cat.icon]}
                </div>
                <div>
                  <p className="font-display font-bold text-foreground">{cat.name}</p>
                  <p className="text-sm text-muted-foreground">{cat.count} items</p>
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
