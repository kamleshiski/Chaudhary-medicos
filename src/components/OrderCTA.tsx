import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const OrderCTA = () => (
  <section className="section-padding bg-primary">
    <div className="container-pharmacy">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-primary-foreground">Order Your Medicines Now</h2>
        <p className="mt-4 text-lg text-primary-foreground/80">
          Browse our catalog, add medicines to your order, and we'll confirm availability via phone or WhatsApp.
        </p>
        <Link to="/order" className="mt-8 inline-block">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
          >
            Order Medicines Now
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </motion.div>
    </div>
  </section>
);

export default OrderCTA;
