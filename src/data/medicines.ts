export interface Medicine {
  id: string;
  name: string;
  category: string;
  description: string;
  available: boolean;
  featured: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { id: "prescription", name: "Prescription Medicines", icon: "Pill", count: 12 },
  { id: "cold-cough", name: "Cold & Cough", icon: "Thermometer", count: 8 },
  { id: "pain-relief", name: "Pain Relief", icon: "Heart", count: 10 },
  { id: "supplements", name: "Health Supplements", icon: "Apple", count: 15 },
  { id: "diabetes", name: "Diabetes Care", icon: "Activity", count: 6 },
  { id: "first-aid", name: "First Aid Products", icon: "Cross", count: 9 },
  { id: "personal-care", name: "Personal Care", icon: "Sparkles", count: 11 },
];

export const medicines: Medicine[] = [
  { id: "1", name: "Paracetamol 500mg", category: "pain-relief", description: "Fever and pain relief tablets", available: true, featured: true },
  { id: "2", name: "Crocin Advance", category: "pain-relief", description: "Fast-acting pain relief", available: true, featured: true },
  { id: "3", name: "Disprin", category: "pain-relief", description: "Effervescent pain relief", available: true, featured: true },
  { id: "4", name: "Vitamin C 500mg", category: "supplements", description: "Immunity booster tablets", available: true, featured: true },
  { id: "5", name: "Benadryl Cough Syrup", category: "cold-cough", description: "Cough suppressant syrup", available: true, featured: true },
  { id: "6", name: "Amoxicillin 500mg", category: "prescription", description: "Antibiotic capsules", available: true, featured: false },
  { id: "7", name: "Cetirizine 10mg", category: "cold-cough", description: "Antihistamine for allergies", available: true, featured: false },
  { id: "8", name: "ORS Sachets", category: "first-aid", description: "Oral rehydration salts", available: true, featured: false },
  { id: "9", name: "Metformin 500mg", category: "diabetes", description: "Diabetes management tablets", available: true, featured: false },
  { id: "10", name: "Dettol Antiseptic", category: "first-aid", description: "Antiseptic liquid", available: true, featured: false },
  { id: "11", name: "Multivitamin Tablets", category: "supplements", description: "Daily multivitamin supplement", available: true, featured: false },
  { id: "12", name: "Ibuprofen 400mg", category: "pain-relief", description: "Anti-inflammatory pain relief", available: false, featured: false },
  { id: "13", name: "Vicks VapoRub", category: "cold-cough", description: "Topical cough suppressant", available: true, featured: false },
  { id: "14", name: "Betadine Ointment", category: "first-aid", description: "Antiseptic ointment", available: true, featured: false },
  { id: "15", name: "Calcium + D3 Tablets", category: "supplements", description: "Bone health supplement", available: true, featured: false },
  { id: "16", name: "Glucometer Strips", category: "diabetes", description: "Blood glucose test strips", available: true, featured: false },
  { id: "17", name: "Hand Sanitizer", category: "personal-care", description: "Alcohol-based hand sanitizer", available: true, featured: false },
  { id: "18", name: "Sunscreen SPF 50", category: "personal-care", description: "Sun protection lotion", available: true, featured: false },
];

export const reviews = [
  { id: 1, name: "Rajesh K.", text: "Very nice medical store. Always have the medicines I need.", rating: 5 },
  { id: 2, name: "Priya S.", text: "Good service and helpful staff. They go out of their way to help.", rating: 5 },
  { id: 3, name: "Amit G.", text: "Medicines are easily available. Convenient location near Sai Mandir.", rating: 4 },
  { id: 4, name: "Sunita D.", text: "Convenient pharmacy in the area. Home delivery is a great bonus.", rating: 5 },
];
