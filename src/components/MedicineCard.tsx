import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Medicine } from "@/data/medicines";
import { useOrderStore } from "@/store/orderStore";
import { useState } from "react";

interface Props {
  medicine: Medicine;
}

const MedicineCard = ({ medicine }: Props) => {
  const addItem = useOrderStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(medicine);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group flex flex-col rounded-2xl bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative overflow-hidden border border-transparent hover:border-border">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center rounded-md bg-accent/50 px-2 py-1 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
              {medicine.category}
            </span>
          </div>
          <h4 className="font-display text-lg font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
            {medicine.name}
          </h4>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{medicine.description}</p>
        </div>
      </div>
      
      <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between mt-auto">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            medicine.available
              ? "bg-secondary/10 text-secondary"
              : "bg-destructive/10 text-destructive"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${medicine.available ? 'bg-secondary' : 'bg-destructive'}`}></span>
          {medicine.available ? "In Stock" : "Out of Stock"}
        </span>
        <Button
          size="sm"
          disabled={!medicine.available || added}
          onClick={handleAdd}
          variant={added ? "secondary" : "default"}
          className={`min-w-[100px] font-medium transition-all ${added ? 'bg-secondary text-white hover:bg-secondary/90' : 'shadow-sm'}`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4 mr-1.5" /> Added
            </>
          ) : (
            <>
              <Plus className="h-4 w-4 mr-1.5" /> Add to Order
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default MedicineCard;
