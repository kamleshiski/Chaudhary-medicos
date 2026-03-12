import { Shield, Search, HeartPulse, Cross, Truck, Users } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  { icon: Shield, title: "Genuine Medicines", desc: "100% authentic medicines from trusted manufacturers" },
  { icon: Search, title: "Availability Assistance", desc: "We help you find the medicines you need" },
  { icon: HeartPulse, title: "Health & Wellness", desc: "Wide range of health and wellness products" },
  { icon: Cross, title: "First Aid Supplies", desc: "Complete first aid and emergency supplies" },
  { icon: Truck, title: "Home Delivery", desc: "Convenient home delivery available in Rajpur area" },
  { icon: Users, title: "Friendly Service", desc: "Helpful and knowledgeable local staff" },
];

const Services = () => (
  <section className="section-padding bg-background">
    <div className="container-pharmacy">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-center"
      >
        <h2 className="text-foreground">Our Services</h2>
        <p className="mt-4 text-muted-foreground">
          Everything you need for your health, under one roof.
        </p>
      </motion.div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex gap-4 rounded-xl bg-card p-6 shadow-card"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <s.icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
