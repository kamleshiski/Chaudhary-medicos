import { motion } from "framer-motion";

const About = () => (
  <section className="section-padding bg-card" id="about">
    <div className="container-pharmacy">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="text-foreground">About Chaudhary Medicos</h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Chaudhary Medicos is a trusted pharmacy serving the Rajpur area of Dehradun. We provide a wide range of prescription medicines, healthcare products, and everyday medical essentials to support the health and well-being of our community.
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {[
            { value: "4.8★", label: "Google Rating" },
            { value: "1000+", label: "Medicines Available" },
            { value: "Rajpur", label: "Serving Since Years" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default About;
