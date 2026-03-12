import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-pharmacy.png";

const Hero = () => {
  return (
    <section className="relative min-h-[60svh] bg-background pt-16">
      <div className="container-pharmacy flex flex-col items-center gap-12 py-16 md:flex-row md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex-1 text-center md:text-left"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Open · Closes at 9:30 PM
          </div>
          <h1 className="text-foreground">
            Your Trusted Neighborhood Pharmacy in Dehradun
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">
            Providing genuine medicines, healthcare products, and everyday medical essentials for the Rajpur community.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link to="/order">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                Order Medicines
              </Button>
            </Link>
            <a href="tel:+919319114401">
              <Button variant="hero-outline" size="lg" className="w-full sm:w-auto">
                <Phone className="h-4 w-4" />
                Call Pharmacy
              </Button>
            </a>
          </div>
          <div className="mt-8 flex items-center gap-4 justify-center md:justify-start">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <span className="text-yellow-500">★★★★★</span>
              <span className="font-medium text-foreground">4.8</span>
              <span>Google Rating</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          className="flex-1 flex justify-center"
        >
          <img
            src={heroImage}
            alt="Chaudhary Medicos pharmacy with pharmacist and medicine shelves"
            className="w-full max-w-md rounded-2xl"
            loading="eager"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
