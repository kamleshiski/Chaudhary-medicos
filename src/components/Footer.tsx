import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card py-12">
    <div className="container-pharmacy">
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
               <span className="text-sm font-bold text-primary-foreground">C</span>
            </div>
            <span className="font-display text-lg font-bold text-foreground">
              Chaudhary Medicos
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground pr-4">
            Your trusted neighborhood pharmacy in Rajpur, Dehradun.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-display text-base font-semibold text-foreground">Quick Links</h4>
          <ul className="mt-4 space-y-3">
            {[
              { to: "/", label: "Home" },
              { to: "/order", label: "Order Medicines" },
              { to: "/#about", label: "About Us" },
              { to: "/#contact", label: "Contact" },
              { to: "/admin", label: "Admin" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-display text-base font-semibold text-foreground">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 text-primary">📍</span>
              <span>190/2, Rajpur Rd, Dehradun, Uttarakhand 248001</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">📞</span>
              <a href="tel:+919319114401" className="hover:text-primary transition-colors">
                +91 93191 14401
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-primary">✉️</span>
              <a href="mailto:contact@chaudharymedicos.com" className="hover:text-primary transition-colors">
                contact@chaudharymedicos.com
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-display text-base font-semibold text-foreground">Working Hours</h4>
          <ul className="mt-4 space-y-4 text-sm text-muted-foreground w-fit">
            <li className="flex items-center gap-8">
              <span>Mon - Sun</span>
              <span className="font-medium text-foreground">9:00 AM - 9:30 PM</span>
            </li>
            <li className="pt-1 flex">
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1.5 text-xs font-semibold text-secondary">
                <span className="h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
                We are open today
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Chaudhary Medicos. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
