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
    <div className="flex flex-col rounded-xl bg-card p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="font-display text-base font-bold text-foreground">
            {medicine.name}
          </h4>
          <p className="mt-1 text-sm text-muted-foreground">{medicine.description}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            medicine.available
              ? "bg-secondary/10 text-secondary"
              : "bg-destructive/10 text-destructive"
          }`}
        >
          {medicine.available ? "In Stock" : "Out of Stock"}
        </span>
        <Button
          size="sm"
          disabled={!medicine.available || added}
          onClick={handleAdd}
          variant={added ? "secondary" : "default"}
          className="min-w-[100px]"
        >
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" /> Add
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default MedicineCard;
