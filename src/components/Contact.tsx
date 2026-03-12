import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Contact = () => (
  <section className="section-padding bg-background" id="contact">
    <div className="container-pharmacy">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="text-center"
      >
        <h2 className="text-foreground">Contact Us</h2>
        <p className="mt-4 text-muted-foreground">
          We're here to help. Reach out to us anytime.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          {[
            { icon: MapPin, label: "Address", value: "190/2, Rajpur Rd, near Sai Mandir, IAS Officers Colony, Rajpur, Dehradun, Uttarakhand" },
            { icon: Phone, label: "Phone", value: "093191 14401", href: "tel:+919319114401" },
            { icon: Mail, label: "Email", value: "contact@chaudharymedicos.com", href: "mailto:contact@chaudharymedicos.com" },
            { icon: Clock, label: "Hours", value: "Open daily · Closes at 9:30 PM" },
          ].map((item) => (
            <div key={item.label} className="flex gap-4 rounded-xl bg-card p-5 shadow-card">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="text-foreground hover:text-primary">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-foreground">{item.value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="flex gap-3">
            <a href="tel:+919319114401" className="flex-1">
              <Button className="w-full" size="lg">
                <Phone className="h-4 w-4" />
                Call Now
              </Button>
            </a>
            <a
              href="https://wa.me/919319114401?text=Hi%2C%20I%20would%20like%20to%20order%20medicines"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button variant="secondary" size="lg" className="w-full">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl shadow-card">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.4!2d78.0437!3d30.3835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDIzJzAwLjYiTiA3OMKwMDInMzcuMyJF!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: 400 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Chaudhary Medicos Location"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
