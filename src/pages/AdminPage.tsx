import { useState } from "react";
import { medicines as initialMedicines, categories as initialCategories } from "@/data/medicines";
import type { Medicine, Category } from "@/data/medicines";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2, LogOut, Package, Tags, ClipboardList } from "lucide-react";
import { toast } from "sonner";

const AdminPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"medicines" | "categories" | "orders">("medicines");
  const [medicinesList, setMedicinesList] = useState<Medicine[]>(initialMedicines);
  const [categoriesList] = useState<Category[]>(initialCategories);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedicine, setNewMedicine] = useState({
    name: "", category: "prescription", description: "", available: true, featured: false,
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "admin") {
      setIsLoggedIn(true);
    } else {
      toast.error("Invalid credentials");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="w-full max-w-sm rounded-xl bg-card p-8 shadow-card">
          <h2 className="text-center text-2xl font-bold text-foreground">Admin Login</h2>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-11 w-full rounded-lg border border-input bg-background px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 w-full rounded-lg border border-input bg-background px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button type="submit" className="w-full">Login</Button>
          </form>
        </div>
      </div>
    );
  }

  const handleAddMedicine = () => {
    const med: Medicine = {
      id: String(Date.now()),
      name: newMedicine.name,
      category: newMedicine.category,
      description: newMedicine.description,
      available: newMedicine.available,
      featured: newMedicine.featured,
    };
    setMedicinesList([...medicinesList, med]);
    setNewMedicine({ name: "", category: "prescription", description: "", available: true, featured: false });
    setShowAddForm(false);
    toast.success("Medicine added");
  };

  const handleDeleteMedicine = (id: string) => {
    setMedicinesList(medicinesList.filter((m) => m.id !== id));
    toast.success("Medicine deleted");
  };

  const handleToggleAvailability = (id: string) => {
    setMedicinesList(medicinesList.map((m) => m.id === id ? { ...m, available: !m.available } : m));
  };

  const tabs = [
    { id: "medicines" as const, label: "Medicines", icon: Package },
    { id: "categories" as const, label: "Categories", icon: Tags },
    { id: "orders" as const, label: "Orders", icon: ClipboardList },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="container-pharmacy flex h-16 items-center justify-between">
          <h1 className="text-lg font-bold text-foreground">Admin Dashboard</h1>
          <Button variant="ghost" size="sm" onClick={() => setIsLoggedIn(false)}>
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </div>

      <div className="container-pharmacy py-8">
        <div className="mb-8 flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground shadow-card hover:shadow-card-hover"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "medicines" && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Medicines ({medicinesList.length})</h2>
              <Button onClick={() => setShowAddForm(!showAddForm)}>
                <Plus className="h-4 w-4" /> Add Medicine
              </Button>
            </div>

            {showAddForm && (
              <div className="mb-6 rounded-xl bg-card p-6 shadow-card">
                <h3 className="mb-4 font-bold text-foreground">Add New Medicine</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    placeholder="Medicine Name"
                    value={newMedicine.name}
                    onChange={(e) => setNewMedicine({ ...newMedicine, name: e.target.value })}
                    className="h-11 rounded-lg border border-input bg-background px-4 text-foreground"
                  />
                  <select
                    value={newMedicine.category}
                    onChange={(e) => setNewMedicine({ ...newMedicine, category: e.target.value })}
                    className="h-11 rounded-lg border border-input bg-background px-4 text-foreground"
                  >
                    {categoriesList.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <input
                    placeholder="Description"
                    value={newMedicine.description}
                    onChange={(e) => setNewMedicine({ ...newMedicine, description: e.target.value })}
                    className="h-11 rounded-lg border border-input bg-background px-4 text-foreground sm:col-span-2"
                  />
                  <label className="flex items-center gap-2 text-sm text-foreground">
                    <input
                      type="checkbox"
                      checked={newMedicine.available}
                      onChange={(e) => setNewMedicine({ ...newMedicine, available: e.target.checked })}
                    />
                    Available
                  </label>
                  <label className="flex items-center gap-2 text-sm text-foreground">
                    <input
                      type="checkbox"
                      checked={newMedicine.featured}
                      onChange={(e) => setNewMedicine({ ...newMedicine, featured: e.target.checked })}
                    />
                    Featured
                  </label>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button onClick={handleAddMedicine} disabled={!newMedicine.name}>Add</Button>
                  <Button variant="ghost" onClick={() => setShowAddForm(false)}>Cancel</Button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {medicinesList.map((med) => (
                <div key={med.id} className="flex items-center justify-between rounded-xl bg-card p-4 shadow-card">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{med.name}</p>
                    <p className="text-sm text-muted-foreground">{med.category} · {med.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleAvailability(med.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        med.available
                          ? "bg-secondary/10 text-secondary"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {med.available ? "In Stock" : "Out of Stock"}
                    </button>
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteMedicine(med.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "categories" && (
          <div>
            <h2 className="mb-6 text-xl font-bold text-foreground">Categories</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoriesList.map((cat) => (
                <div key={cat.id} className="rounded-xl bg-card p-5 shadow-card">
                  <p className="font-bold text-foreground">{cat.name}</p>
                  <p className="text-sm text-muted-foreground">{cat.count} items</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div>
            <h2 className="mb-6 text-xl font-bold text-foreground">Order Requests</h2>
            <div className="rounded-xl bg-card p-8 text-center shadow-card">
              <ClipboardList className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                No orders yet. Orders will appear here when customers submit requests.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Connect a database to persist orders across sessions.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
