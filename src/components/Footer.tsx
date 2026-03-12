import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border bg-card py-12">
    <div className="container-pharmacy">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">C</span>
            </div>
            <span className="font-display text-lg font-bold text-foreground">
              Chaudhary Medicos
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Your trusted neighborhood pharmacy in Rajpur, Dehradun.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold text-foreground">Quick Links</h4>
          <ul className="mt-4 space-y-2">
            {[
              { to: "/", label: "Home" },
              { to: "/order", label: "Order Medicines" },
              { to: "/#about", label: "About Us" },
              { to: "/#contact", label: "Contact" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-muted-foreground hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold text-foreground">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>📍 190/2, Rajpur Rd, Dehradun</li>
            <li>
              📞{" "}
              <a href="tel:+919319114401" className="hover:text-primary">
                093191 14401
              </a>
            </li>
            <li>
              ✉️{" "}
              <a href="mailto:contact@chaudharymedicos.com" className="hover:text-primary">
                contact@chaudharymedicos.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold text-foreground">Hours</h4>
          <p className="mt-4 text-sm text-muted-foreground">
            Open daily<br />
            Closes at 9:30 PM
          </p>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Chaudhary Medicos. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
