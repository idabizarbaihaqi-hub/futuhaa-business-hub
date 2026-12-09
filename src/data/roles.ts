import {
  Activity, AlertTriangle, ArrowDownToLine, ArrowLeftRight, ArrowUpFromLine, Banknote, BarChart3, Bell,
  Boxes, Building2, CalendarClock, CalendarDays, Camera, ClipboardCheck, ClipboardList, Code2, Coins,
  CreditCard, Database, FileBarChart, FileText, Flag, Gauge, GitBranch, HandCoins, Headphones, History,
  KeyRound, Landmark, LayoutDashboard, LifeBuoy, LineChart, MapPin, MapPinned, Navigation, Package,
  PackageCheck, PackageX, Percent, PhoneCall, PieChart, Plug, Receipt, Route, ScanLine, ScrollText,
  Settings2, ShieldCheck, ShoppingBag, ShoppingCart, SlidersHorizontal, Store, Tags, Target, TrendingUp,
  Truck, Undo2, UserCog, UserRound, Users, Wallet, Warehouse, Wrench, Zap, PanelsTopLeft, Scale, CircleDollarSign,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { id: string; label: string; icon: LucideIcon; group?: string; badge?: string };

export const roleIds = [
  "developer", "director", "supervisor", "warehouse", "sales", "finance", "courier", "portal",
] as const;
export type RoleId = (typeof roleIds)[number];

export type Role = {
  id: RoleId;
  name: string;
  app: string;
  desc: string;
  user: string;
  position: string;
  icon: LucideIcon;
  nav: NavItem[];
};

const n = (id: string, label: string, icon: LucideIcon, group?: string, badge?: string): NavItem => ({
  id, label, icon,
  ...(group ? { group } : {}),
  ...(badge ? { badge } : {}),
});

// Sample users are placeholders for the design preview.
export const roles: Record<RoleId, Role> = {
  developer: {
    id: "developer", name: "Developer Super Admin", app: "Control Center", icon: Code2,
    desc: "Kelola tenant, akses, konfigurasi, dan kesehatan sistem.",
    user: "Raka Pradipta", position: "Super Admin",
    nav: [
      n("overview", "Control Center", Gauge, "Platform"),
      n("tenants", "Tenant Management", Building2, "Platform"),
      n("billing", "Billing", CreditCard, "Platform"),
      n("versions", "Version Management", GitBranch, "Platform"),
      n("users", "User Management", Users, "Akses"),
      n("permissions", "Permissions", KeyRound, "Akses"),
      n("security", "Security", ShieldCheck, "Akses", "2"),
      n("cms", "Website CMS", PanelsTopLeft, "Konten & Aplikasi"),
      n("config", "App Configuration", Settings2, "Konten & Aplikasi"),
      n("features", "Feature Management", Flag, "Konten & Aplikasi"),
      n("notifications", "Notifications", Bell, "Konten & Aplikasi"),
      n("maintenance", "Maintenance", Wrench, "Operasional Sistem"),
      n("support", "Support", LifeBuoy, "Operasional Sistem", "4"),
      n("logs", "System Logs", ScrollText, "Operasional Sistem"),
      n("backup", "Backup", History, "Operasional Sistem"),
      n("api", "API Integration", Plug, "Operasional Sistem"),
      n("database", "Database Monitoring", Database, "Operasional Sistem"),
    ],
  },
  director: {
    id: "director", name: "Director / Owner", app: "Executive Dashboard", icon: LineChart,
    desc: "Ringkasan eksekutif penjualan, laba, kas, dan persetujuan.",
    user: "H. Fathan Ramadhan", position: "Direktur",
    nav: [
      n("overview", "Ringkasan", LayoutDashboard),
      n("sales", "Sales", TrendingUp),
      n("revenue", "Revenue", CircleDollarSign),
      n("profit", "Profit", Percent),
      n("cashflow", "Cashflow", Wallet),
      n("inventory", "Inventory", Boxes),
      n("analytics", "Business Analytics", PieChart),
      n("divisions", "Division Performance", BarChart3),
      n("approvals", "Transaction Approval", ClipboardCheck, undefined, "5"),
      n("reports", "Reports", FileBarChart),
    ],
  },
  supervisor: {
    id: "supervisor", name: "Supervisor", app: "Operations Dashboard", icon: Activity,
    desc: "Pantau order, tim, pengiriman, dan kendala harian.",
    user: "Dedi Kurniawan", position: "Supervisor Operasional",
    nav: [
      n("overview", "Order Monitoring", ClipboardList),
      n("sales", "Sales", TrendingUp),
      n("warehouse", "Warehouse", Warehouse),
      n("delivery", "Delivery", Truck),
      n("staff", "Staff Assignment", UserCog),
      n("targets", "Team Targets", Target),
      n("problems", "Operational Problems", AlertTriangle, undefined, "3"),
      n("reports", "Reports", FileBarChart),
    ],
  },
  warehouse: {
    id: "warehouse", name: "Warehouse", app: "Warehouse Management", icon: Warehouse,
    desc: "Stok, barang masuk-keluar, picking, packing, dan opname.",
    user: "Asep Sunandar", position: "Kepala Gudang",
    nav: [
      n("overview", "Inventory", Boxes, "Stok"),
      n("incoming", "Incoming Goods", ArrowDownToLine, "Alur", "4"),
      n("picking", "Picking", ScanLine, "Alur", "9"),
      n("packing", "Packing", Package, "Alur", "6"),
      n("ready", "Ready to Ship", PackageCheck, "Alur", "11"),
      n("outgoing", "Outgoing Goods", ArrowUpFromLine, "Alur", "7"),
      n("stocktaking", "Stocktaking", ClipboardCheck, "Kontrol"),
      n("damaged", "Damaged Goods", PackageX, "Kontrol"),
      n("returns", "Returns", Undo2, "Kontrol"),
      n("transfer", "Stock Transfer", ArrowLeftRight, "Kontrol"),
    ],
  },
  sales: {
    id: "sales", name: "Sales", app: "Sales Force", icon: Store,
    desc: "Kunjungan, order cepat, target, dan komisi tenaga penjual.",
    user: "Yoga Pratama", position: "Sales Area Bandung Timur",
    nav: [
      n("overview", "Daily Sales", Zap),
      n("customers", "Customer Directory", Users),
      n("order", "Quick Order", ShoppingCart),
      n("visits", "Visits", MapPin),
      n("targets", "Targets", Target),
      n("commission", "Commission", Coins),
      n("followup", "Follow-up", PhoneCall, undefined, "6"),
      n("history", "Order History", History),
    ],
  },
  finance: {
    id: "finance", name: "Finance", app: "Finance ERP", icon: Landmark,
    desc: "Faktur, pembayaran, piutang-hutang, kas, dan rekonsiliasi.",
    user: "Rina Marlina", position: "Staf Keuangan",
    nav: [
      n("overview", "Cash & Bank", Landmark, "Kas"),
      n("incoming", "Incoming Payments", ArrowDownToLine, "Kas"),
      n("outgoing", "Outgoing Payments", ArrowUpFromLine, "Kas"),
      n("expenses", "Expenses", Receipt, "Kas"),
      n("invoices", "Invoices", FileText, "Piutang & Hutang"),
      n("arap", "AR / AP", Scale, "Piutang & Hutang"),
      n("due", "Due Dates", CalendarClock, "Piutang & Hutang", "8"),
      n("reconciliation", "Reconciliation", SlidersHorizontal, "Pembukuan"),
      n("reports", "Reports", FileBarChart, "Pembukuan"),
    ],
  },
  courier: {
    id: "courier", name: "Courier", app: "Delivery App", icon: Truck,
    desc: "Tugas antar, bukti serah terima, COD, dan retur.",
    user: "Ujang Saepudin", position: "Kurir · D 1842 AFT",
    nav: [
      n("overview", "Assigned Tasks", ClipboardList),
      n("schedule", "Delivery Schedule", CalendarDays),
      n("pod", "Proof of Delivery", Camera),
      n("cod", "COD", HandCoins),
      n("address", "Recipient Address", MapPinned),
      n("navigation", "Navigation", Navigation),
      n("status", "Delivery Status", Route),
      n("failed", "Failed Delivery", AlertTriangle, undefined, "1"),
      n("returns", "Returns", Undo2),
      n("history", "History", History),
    ],
  },
  portal: {
    id: "portal", name: "Customer / Partner B2B", app: "Portal Mitra", icon: ShoppingBag,
    desc: "Katalog, pemesanan, pelacakan, faktur, dan limit kredit.",
    user: "Toko Sumber Rejeki", position: "Mitra Grosir · Antapani",
    nav: [
      n("overview", "Product Catalog", Store),
      n("promotions", "Promotions", Tags),
      n("cart", "Cart", ShoppingCart),
      n("orders", "Orders", ClipboardList),
      n("tracking", "Tracking", Truck),
      n("history", "Purchase History", History),
      n("invoices", "Invoice", FileText),
      n("payment", "Payment", Banknote),
      n("credit", "Credit Limit", CreditCard),
      n("profile", "Profile", UserRound),
      n("support", "Support", Headphones),
    ],
  },
};

export const roleList: Role[] = roleIds.map((id) => roles[id]);

export const isRoleId = (v: string): v is RoleId => (roleIds as readonly string[]).includes(v);
