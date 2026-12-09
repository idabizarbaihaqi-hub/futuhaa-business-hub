import { Cookie, Droplets, Egg, Package, Soup, Wheat, type LucideIcon } from "lucide-react";

export type Category = "Telur" | "Indomie" | "Sembako";

export type Product = {
  id: string;
  name: string;
  category: Category;
  unit: string;
  price: number;
  stock: number;
  icon: LucideIcon;
  promo?: string;
};

// Sample catalogue for design preview only. Replace with a data source (e.g. Firestore) later.
export const products: Product[] = [
  { id: "TLR-A", name: "Telur Ayam Negeri Grade A", category: "Telur", unit: "Peti 15 kg", price: 427500, stock: 184, icon: Egg, promo: "Hemat 2%" },
  { id: "TLR-B", name: "Telur Ayam Negeri Grade B", category: "Telur", unit: "Peti 15 kg", price: 405000, stock: 96, icon: Egg },
  { id: "TLR-O3", name: "Telur Omega-3", category: "Telur", unit: "Tray 30 butir", price: 68000, stock: 240, icon: Egg },
  { id: "TLR-BBK", name: "Telur Bebek Segar", category: "Telur", unit: "Tray 30 butir", price: 96000, stock: 42, icon: Egg },
  { id: "IDM-GRG", name: "Indomie Goreng Original", category: "Indomie", unit: "Karton 40 pcs", price: 118500, stock: 620, icon: Soup, promo: "Beli 10 gratis 1" },
  { id: "IDM-STO", name: "Indomie Soto Mie", category: "Indomie", unit: "Karton 40 pcs", price: 112000, stock: 310, icon: Soup },
  { id: "IDM-AYB", name: "Indomie Ayam Bawang", category: "Indomie", unit: "Karton 40 pcs", price: 112000, stock: 275, icon: Soup },
  { id: "IDM-RDG", name: "Indomie Goreng Rendang", category: "Indomie", unit: "Karton 40 pcs", price: 124000, stock: 18, icon: Soup },
  { id: "SMB-MYK", name: "Minyak Goreng 2 L", category: "Sembako", unit: "Karton 6 pouch", price: 216000, stock: 150, icon: Droplets },
  { id: "SMB-BRS", name: "Beras Premium 25 kg", category: "Sembako", unit: "Karung", price: 372000, stock: 88, icon: Wheat },
  { id: "SMB-GLA", name: "Gula Pasir 50 kg", category: "Sembako", unit: "Karung", price: 845000, stock: 36, icon: Cookie, promo: "Harga khusus mitra" },
  { id: "SMB-TPG", name: "Tepung Terigu 25 kg", category: "Sembako", unit: "Sak", price: 268000, stock: 64, icon: Package },
];

export const categories: Category[] = ["Telur", "Indomie", "Sembako"];
