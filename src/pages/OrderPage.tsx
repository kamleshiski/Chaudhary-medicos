import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X, Minus, Plus, Send, ShoppingBag, CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { medicines, categories } from "@/data/medicines";
import MedicineCard from "@/components/MedicineCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useOrderStore } from "@/store/orderStore";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { z } from "zod";
import MobileBottomBar from "@/components/MobileBottomBar";

const orderSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(15),
  address: z.string().trim().min(5, "Enter a valid address").max(300),
  notes: z.string().max(500).optional(),
});

const OrderPage = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [showPanel, setShowPanel] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", address: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const { items, removeItem, updateQuantity, clearItems, totalItems } = useOrderStore();
  const itemCount = totalItems();

  const filtered = medicines.filter((m) => {
    const matchesQuery = query.length < 2 || m.name.toLowerCase().includes(query.toLowerCase());
    const matchesCat = selectedCategory === "all" || m.category === selectedCategory;
    return matchesQuery && matchesCat;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = orderSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0] as string] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setSubmitting(false);
      clearItems();
      setFormData({ name: "", phone: "", address: "", notes: "" });
      setShowPanel(false);
      toast.success("Order submitted! We'll contact you shortly to confirm.");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <div className="flex flex-col gap-8 lg:flex-row mt-16 px-4 py-8 max-w-7xl mx-auto">
          {/* Main content */}
          <div className="flex-1">
            {/* Search and filters */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search medicines..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-11 w-full rounded-lg border border-input bg-card pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                />
              </div>
            </div>

            {/* Category pills */}
            <div className="mb-6 flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selectedCategory === "all"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground shadow-card hover:shadow-card-hover"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground shadow-card hover:shadow-card-hover"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Medicine grid */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((med) => (
                <MedicineCard key={med.id} medicine={med} />
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="py-12 text-center text-muted-foreground">
                No medicines found. Try adjusting your search.
              </p>
            )}
          </div>

          {/* Order panel - desktop */}
          <div className="hidden w-[340px] shrink-0 lg:block">
            <div className="sticky top-24">
              <OrderPanel
                items={items}
                removeItem={removeItem}
                updateQuantity={updateQuantity}
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                submitting={submitting}
                handleSubmit={handleSubmit}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky bar */}
      {itemCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card p-4 shadow-elevated lg:hidden pb-safe">
          <Button className="w-full" size="lg" onClick={() => setShowPanel(true)}>
            <ShoppingBag className="h-4 w-4 mr-2" />
            View Order ({itemCount} items)
          </Button>
        </div>
      )}

      {/* Mobile panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/20 lg:hidden"
            onClick={() => setShowPanel(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-card p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-foreground">Your Order</h3>
                <button onClick={() => setShowPanel(false)} className="rounded-lg p-2 hover:bg-accent">
                  <X className="h-5 w-5 text-muted-foreground" />
                </button>
              </div>
              <OrderPanel
                items={items}
                removeItem={removeItem}
                updateQuantity={updateQuantity}
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                submitting={submitting}
                handleSubmit={handleSubmit}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
      <MobileBottomBar />
    </div>
  );
};

interface OrderPanelProps {
  items: { medicine: { id: string; name: string }; quantity: number }[];
  removeItem: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  formData: { name: string; phone: string; address: string; notes: string };
  setFormData: (data: { name: string; phone: string; address: string; notes: string }) => void;
  errors: Record<string, string>;
  submitting: boolean;
  handleSubmit: (e: React.FormEvent) => void;
}

const OrderPanel = ({ items, removeItem, updateQuantity, formData, setFormData, errors, submitting, handleSubmit }: OrderPanelProps) => (
  <div className="rounded-2xl bg-card p-6 shadow-sm border border-border/50">
    <h3 className="font-display text-xl font-bold text-foreground">Order Summary</h3>

    {items.length === 0 ? (
      <div className="mt-8 flex flex-col items-center justify-center text-center p-6 border border-dashed rounded-xl bg-accent/30">
        <ShoppingBag className="h-10 w-10 text-muted-foreground/50 mb-3" />
        <p className="text-sm font-medium text-foreground">Your order is empty</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Browse our catalog and add medicines to get started.
        </p>
      </div>
    ) : (
      <>
        <div className="mt-4 space-y-3">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.medicine.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center justify-between rounded-lg bg-background p-3"
              >
                <div className="flex-1 min-w-0 pr-4">
                  <p className="truncate text-sm font-medium text-foreground leading-tight">{item.medicine.name}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => updateQuantity(item.medicine.id, item.quantity - 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-accent-foreground hover:bg-muted"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-6 text-center text-sm font-medium text-foreground">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.medicine.id, item.quantity + 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-accent-foreground hover:bg-muted"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => removeItem(item.medicine.id)}
                    className="ml-1 flex h-7 w-7 items-center justify-center rounded-md text-destructive hover:bg-destructive/10"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground">Full Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              maxLength={100}
            />
            {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Phone Number *</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              maxLength={15}
            />
            {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Address *</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              maxLength={300}
            />
            {errors.address && <p className="mt-1 text-xs text-destructive">{errors.address}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Notes (optional)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              maxLength={500}
            />
          </div>
          <Button type="submit" className="w-full h-12 text-base rounded-xl mt-2" size="lg" disabled={submitting || items.length === 0}>
            {submitting ? (
              <span className="flex items-center">
                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Submit Order Request
              </span>
            )}
          </Button>
        </form>
      </>
    )}
  </div>
);

export default OrderPage;
