import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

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
            <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
            Open · Closes at 9:30 PM
          </div>
          <h1 className="text-foreground tracking-tight leading-tight">
            Your Trusted <br className="hidden md:block"/>
            Neighborhood <span className="text-secondary">Pharmacy</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">
            Providing genuine medicines, healthcare products, and everyday medical essentials for the Rajpur community in Dehradun.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link to="/order">
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base shadow-sm hover:shadow-md transition-all rounded-full">
                Order Medicines
              </Button>
            </Link>
            <a href="tel:+919319114401">
              <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-base rounded-full group">
                <Phone className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                Call Pharmacy
              </Button>
            </a>
          </div>
          
          <div className="mt-10 flex flex-wrap items-center gap-6 justify-center md:justify-start">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-yellow-400 text-lg">★★★★★</span>
              <span className="font-bold text-foreground">4.8</span>
              <span className="text-muted-foreground text-xs">Google Rating</span>
            </div>
            <div className="hidden sm:block h-8 w-px bg-border"></div>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-xs font-medium text-muted-foreground">
              <div className="flex items-center gap-1.5 hidden sm:flex">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                Genuine Medicines
              </div>
              <div className="flex items-center gap-1.5 hidden sm:flex">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                Home Delivery
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          className="flex-1 flex w-full justify-center lg:justify-end"
        >
          <img
            src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=1000"
            alt="Real pharmacy store showing organized medicine shelves to build user trust"
            className="w-full max-w-lg lg:max-w-xl rounded-2xl shadow-2xl border-4 border-white/5 aspect-[4/3] object-cover"
            loading="eager"
            crossOrigin="anonymous"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
