import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bell, CalendarDays, ChevronRight, CircleDot, LogOut, MapPin, Menu, MoreHorizontal, Power, ScanLine, Search,
  ShoppingCart, Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { company } from "@/lib/company";
import { cn } from "@/lib/utils";
import type { NavItem, Role } from "@/data/roles";
import { Meter, Ring, previewAction } from "./ui";

export type ShellProps = { role: Role; view: string; children: ReactNode; cartCount?: number };

/* ───────── Shared pieces ───────── */
export function Brand({ tone = "light", sub }: { tone?: "light" | "dark"; sub?: string }) {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-emerald text-sm font-extrabold tracking-tight text-gold ring-1 ring-gold/50">
        AF
      </span>
      <span className="min-w-0 leading-tight">
        <span className={cn("block truncate text-sm font-extrabold tracking-wide", tone === "dark" ? "text-ink-foreground" : "text-foreground")}>
          {company.short}
        </span>
        <span className={cn("block truncate text-[11px]", tone === "dark" ? "text-ink-muted" : "text-muted-foreground")}>
          {sub ?? "Distribusi Kebutuhan Usaha"}
        </span>
      </span>
    </Link>
  );
}

const initials = (name: string) =>
  name.split(" ").filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground", className)}>
      {initials(name)}
    </span>
  );
}

function SamplePill({ className }: { className?: string }) {
  return (
    <span className={cn("hidden items-center gap-1.5 rounded-full border border-gold/60 bg-gold-soft px-2.5 py-1 text-[11px] font-semibold text-gold-foreground sm:inline-flex", className)}>
      <CircleDot className="size-3" /> Data contoh
    </span>
  );
}

function RoleLink({ role, item, className, children, onClick }: { role: Role; item: NavItem; className?: string; children: ReactNode; onClick?: () => void }) {
  return (
    <Link to="/app/$role/$view" params={{ role: role.id, view: item.id }} className={className} {...(onClick ? { onClick } : {})}>
      {children}
    </Link>
  );
}

function groupsOf(nav: NavItem[]) {
  const out: { group: string; items: NavItem[] }[] = [];
  for (const item of nav) {
    const g = item.group ?? "Menu";
    const last = out[out.length - 1];
    if (last && last.group === g) last.items.push(item);
    else out.push({ group: g, items: [item] });
  }
  return out;
}

/** Full navigation for phones. Every shell opens this from its own trigger. */
function MobileDrawer({ role, view, trigger, side = "left" }: { role: Role; view: string; trigger: ReactNode; side?: "left" | "right" | "bottom" }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side={side} className={cn("flex flex-col gap-0 p-0", side === "bottom" ? "max-h-[85vh] rounded-t-2xl" : "w-[84vw] max-w-xs")}>
        <SheetHeader className="border-b p-4 text-left">
          <SheetTitle className="text-base">{role.app}</SheetTitle>
          <p className="text-xs text-muted-foreground">{role.user} · {role.position}</p>
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto p-2">
          {groupsOf(role.nav).map((g) => (
            <div key={g.group} className="mb-2">
              {g.group !== "Menu" && <p className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{g.group}</p>}
              {g.items.map((item) => (
                <RoleLink key={item.id} role={role} item={item} onClick={() => setOpen(false)}
                  className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium", item.id === view ? "bg-primary text-primary-foreground" : "hover:bg-accent")}>
                  <item.icon className="size-4 shrink-0" />
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge && <span className="rounded-full bg-gold px-1.5 text-[10px] font-bold text-gold-foreground">{item.badge}</span>}
                </RoleLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="border-t p-2">
          <Link to="/login" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent">
            <LogOut className="size-4" /> Keluar / ganti peran
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}

const menuButton = (cls?: string) => (
  <Button variant="ghost" size="icon" aria-label="Buka menu" className={cn("shrink-0", cls)}>
    <Menu className="size-5" />
  </Button>
);

/** App-style bottom navigation for phone-first roles. */
function BottomTabs({ role, view, ids, cartCount }: { role: Role; view: string; ids: string[]; cartCount?: number }) {
  const items = ids.map((id) => role.nav.find((x) => x.id === id)).filter((x): x is NavItem => !!x);
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid border-t bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden" style={{ gridTemplateColumns: `repeat(${items.length + 1}, minmax(0, 1fr))` }}>
      {items.map((item) => (
        <RoleLink key={item.id} role={role} item={item} className={cn("relative flex flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-semibold", item.id === view ? "text-primary" : "text-muted-foreground")}>
          {item.id === view && <span className="absolute inset-x-5 top-0 h-0.5 rounded-full bg-primary" />}
          <span className="relative">
            <item.icon className="size-5" />
            {item.id === "cart" && !!cartCount && (
              <span className="absolute -right-2 -top-1.5 grid min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-bold text-gold-foreground">{cartCount}</span>
            )}
          </span>
          <span className="max-w-full truncate">{item.label.split(" ")[0]}</span>
        </RoleLink>
      ))}
      <MobileDrawer role={role} view={view} side="bottom" trigger={
        <button className="flex flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-semibold text-muted-foreground">
          <MoreHorizontal className="size-5" /> Lainnya
        </button>
      } />
    </nav>
  );
}

const labelOf = (role: Role, view: string) => role.nav.find((x) => x.id === view)?.label ?? role.app;

/* ───────── 1. Developer — dark grouped console sidebar ───────── */
export function DeveloperShell({ role, view, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-background lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-ink text-ink-foreground lg:flex">
        <div className="border-b border-ink-border p-4"><Brand tone="dark" sub="SaaS Control Center" /></div>
        <div className="mx-3 mt-3 flex items-center justify-between rounded-lg border border-ink-border px-3 py-2 text-xs">
          <span className="text-ink-muted">Lingkungan</span>
          <span className="inline-flex items-center gap-1.5 font-semibold"><span className="size-1.5 rounded-full bg-gold" />Produksi · v2.8.1</span>
        </div>
        <nav className="no-scrollbar flex-1 overflow-y-auto px-2 py-3">
          {groupsOf(role.nav).map((g) => (
            <div key={g.group} className="mb-3">
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">{g.group}</p>
              {g.items.map((item) => (
                <RoleLink key={item.id} role={role} item={item}
                  className={cn("flex items-center gap-2.5 rounded-md px-3 py-1.5 text-[13px] font-medium", item.id === view ? "bg-primary text-primary-foreground" : "text-ink-foreground/80 hover:bg-ink-border/60 hover:text-ink-foreground")}>
                  <item.icon className="size-4 shrink-0" />
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge && <span className="rounded bg-gold px-1.5 text-[10px] font-bold text-gold-foreground">{item.badge}</span>}
                </RoleLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-2.5 border-t border-ink-border p-3">
          <Avatar name={role.user} className="bg-ink-border text-ink-foreground" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-semibold">{role.user}</p>
            <p className="truncate text-[11px] text-ink-muted">{role.position}</p>
          </div>
          <Link to="/login" aria-label="Keluar" className="rounded-md p-1.5 text-ink-muted hover:bg-ink-border hover:text-ink-foreground"><Power className="size-4" /></Link>
        </div>
      </aside>
      <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b bg-card/90 px-3 backdrop-blur lg:px-6">
        <MobileDrawer role={role} view={view} trigger={menuButton("lg:hidden")} />
        <p className="min-w-0 truncate text-sm">
          <span className="hidden text-muted-foreground sm:inline">Control Center <ChevronRight className="inline size-3.5" /> </span>
          <span className="font-bold">{labelOf(role, view)}</span>
        </p>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => previewAction("Pencarian perintah")} className="hidden h-8 w-56 items-center gap-2 rounded-md border bg-background px-2.5 text-xs text-muted-foreground md:flex">
            <Search className="size-3.5" /> Cari tenant, pengguna, log… <kbd className="ml-auto rounded border px-1 font-sans text-[10px]">⌘K</kbd>
          </button>
          <span className="hidden items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-1 text-[11px] font-semibold text-success md:inline-flex">
            <span className="size-1.5 rounded-full bg-success" /> Semua layanan normal
          </span>
          <SamplePill />
          <Button variant="ghost" size="icon" aria-label="Notifikasi" onClick={() => previewAction("Notifikasi")}><Bell className="size-4" /></Button>
        </div>
      </header>
      <main className="p-4 lg:p-6">{children}</main>
    </div>
  );
}

/* ───────── 2. Director — top navigation with executive band ───────── */
export function DirectorShell({ role, view, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
          <MobileDrawer role={role} view={view} trigger={menuButton("-ml-2 md:hidden")} />
          <Brand sub="Executive Dashboard" />
          <div className="ml-auto flex items-center gap-2">
            <SamplePill />
            <Button variant="ghost" size="icon" aria-label="Notifikasi" onClick={() => previewAction("Notifikasi")}><Bell className="size-4" /></Button>
            <Link to="/login" className="flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs font-semibold hover:bg-accent">
              <Avatar name={role.user} className="size-7" /> <span className="hidden sm:inline">{role.user}</span>
            </Link>
          </div>
        </div>
        <nav className="no-scrollbar mx-auto hidden max-w-7xl gap-1 overflow-x-auto px-3 md:flex">
          {role.nav.map((item) => (
            <RoleLink key={item.id} role={role} item={item}
              className={cn("flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-[13px] font-semibold", item.id === view ? "border-gold text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}>
              {item.label}
              {item.badge && <span className="rounded-full bg-gold px-1.5 text-[10px] font-bold text-gold-foreground">{item.badge}</span>}
            </RoleLink>
          ))}
        </nav>
      </header>
      <div className="bg-gradient-emerald text-primary-foreground">
        <div className="bg-grid-faint">
          <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-3 px-4 pb-16 pt-6">
            <div>
              <p className="text-xs font-medium text-primary-foreground/70">Rabu, 9 Desember 2026 · Periode berjalan Des 2026</p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{view === "overview" ? `Selamat pagi, ${role.user}` : labelOf(role, view)}</h1>
            </div>
            <div className="flex gap-2 text-xs">
              {["Hari ini", "MTD", "YTD"].map((p) => (
                <button key={p} onClick={() => previewAction(`Periode ${p}`)} className={cn("rounded-full px-3 py-1.5 font-semibold", p === "MTD" ? "bg-gold text-gold-foreground" : "bg-primary-foreground/10 hover:bg-primary-foreground/20")}>{p}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <main className="mx-auto -mt-10 max-w-7xl px-4 pb-10">{children}</main>
    </div>
  );
}

/* ───────── 3. Supervisor — icon rail + phone bottom tabs ───────── */
export function SupervisorShell({ role, view, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0 lg:pl-[5.5rem]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[5.5rem] flex-col items-center border-r bg-card py-3 lg:flex">
        <Link to="/" aria-label="Beranda" className="grid size-10 place-items-center rounded-xl bg-gradient-emerald text-sm font-extrabold text-gold ring-1 ring-gold/50">AF</Link>
        <nav className="no-scrollbar mt-4 flex w-full flex-1 flex-col gap-1 overflow-y-auto px-2">
          {role.nav.map((item) => (
            <RoleLink key={item.id} role={role} item={item}
              className={cn("relative flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-center text-[10px] font-semibold leading-tight", item.id === view ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
              <item.icon className="size-5" />
              {item.label.split(" ")[0]}
              {item.badge && <span className="absolute right-2 top-1 grid size-4 place-items-center rounded-full bg-danger text-[9px] font-bold text-primary-foreground">{item.badge}</span>}
            </RoleLink>
          ))}
        </nav>
        <Link to="/login" aria-label="Keluar"><Avatar name={role.user} /></Link>
      </aside>
      <header className="sticky top-0 z-20 border-b bg-card/95 backdrop-blur">
        <div className="flex h-14 items-center gap-3 px-4 lg:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold">{labelOf(role, view)}</p>
            <p className="truncate text-[11px] text-muted-foreground">Shift Pagi 06.00–14.00 · {role.user}</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden items-center gap-3 rounded-lg border px-3 py-1.5 text-xs md:flex">
              <span><b>64</b> order</span><span className="h-3 w-px bg-border" /><span><b>27/29</b> hadir</span><span className="h-3 w-px bg-border" /><span className="font-semibold text-danger">3 kendala</span>
            </span>
            <SamplePill />
            <Button variant="ghost" size="icon" aria-label="Notifikasi" onClick={() => previewAction("Notifikasi")}><Bell className="size-4" /></Button>
          </div>
        </div>
      </header>
      <main className="p-4 lg:p-6">{children}</main>
      <BottomTabs role={role} view={view} ids={["overview", "delivery", "staff", "problems"]} />
    </div>
  );
}

/* ───────── 4. Warehouse — process-flow navigation ───────── */
export function WarehouseShell({ role, view, children }: ShellProps) {
  const flow = role.nav.filter((x) => x.group === "Alur");
  const rest = role.nav.filter((x) => x.group !== "Alur");
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-card">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
          <MobileDrawer role={role} view={view} trigger={menuButton("-ml-2 lg:hidden")} />
          <Brand sub="Warehouse Management" />
          <span className="ml-2 hidden items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground md:inline-flex">
            <MapPin className="size-3.5" /> Gudang Cimuncang
          </span>
          <div className="ml-auto flex items-center gap-2">
            <SamplePill />
            <Button size="sm" onClick={() => previewAction("Pindai barcode")} className="gap-1.5"><ScanLine className="size-4" /><span className="hidden sm:inline">Pindai</span></Button>
            <Link to="/login" aria-label="Keluar"><Avatar name={role.user} /></Link>
          </div>
        </div>
        <div className="border-t bg-muted/50">
          <div className="no-scrollbar mx-auto flex max-w-7xl items-stretch gap-2 overflow-x-auto px-4 py-2">
            <div className="hidden shrink-0 items-center gap-1 lg:flex">
              {rest.filter((x) => x.group === "Stok").map((item) => (
                <RoleLink key={item.id} role={role} item={item} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold", item.id === view ? "bg-primary text-primary-foreground" : "bg-card ring-1 ring-border hover:bg-accent")}>
                  <item.icon className="size-4" /> {item.label}
                </RoleLink>
              ))}
              <span className="mx-1 h-6 w-px bg-border" />
            </div>
            {flow.map((item, i) => (
              <RoleLink key={item.id} role={role} item={item}
                className={cn("flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs", item.id === view ? "bg-primary text-primary-foreground" : "bg-card ring-1 ring-border hover:bg-accent")}>
                <span className={cn("grid size-5 place-items-center rounded-full text-[10px] font-bold", item.id === view ? "bg-gold text-gold-foreground" : "bg-secondary text-secondary-foreground")}>{i + 1}</span>
                <span className="font-semibold">{item.label}</span>
                <span className={cn("font-bold", item.id === view ? "text-gold" : "text-primary")}>{item.badge}</span>
                {i < flow.length - 1 && <ChevronRight className="size-3.5 opacity-50" />}
              </RoleLink>
            ))}
            <div className="hidden shrink-0 items-center gap-1 lg:flex">
              <span className="mx-1 h-6 w-px bg-border" />
              {rest.filter((x) => x.group === "Kontrol").map((item) => (
                <RoleLink key={item.id} role={role} item={item} className={cn("flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold", item.id === view ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
                  <item.icon className="size-3.5" /> {item.label}
                </RoleLink>
              ))}
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl p-4 lg:py-6">{children}</main>
    </div>
  );
}

/* ───────── 5. Sales — field app: profile panel on desktop, tabs on phone ───────── */
export function SalesShell({ role, view, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0 lg:pl-72">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r bg-card lg:flex">
        <div className="bg-gradient-emerald p-4 text-primary-foreground">
          <Brand tone="dark" sub="Sales Force" />
          <div className="mt-5 flex items-center gap-4">
            <Ring value={67} size={84}><span className="text-lg font-extrabold">67%</span></Ring>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{role.user}</p>
              <p className="truncate text-[11px] text-primary-foreground/70">{role.position}</p>
              <p className="mt-2 text-xs">Rp 214 jt <span className="text-primary-foreground/60">/ Rp 320 jt</span></p>
            </div>
          </div>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
          {role.nav.map((item) => (
            <RoleLink key={item.id} role={role} item={item}
              className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold", item.id === view ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
              <item.icon className="size-[18px]" /><span className="flex-1">{item.label}</span>
              {item.badge && <span className="rounded-full bg-gold px-1.5 text-[10px] font-bold text-gold-foreground">{item.badge}</span>}
            </RoleLink>
          ))}
        </nav>
        <div className="border-t p-3 text-xs">
          <div className="mb-1.5 flex justify-between"><span className="text-muted-foreground">Kunjungan hari ini</span><b>9 / 12</b></div>
          <Meter value={75} tone="gold" />
          <Link to="/login" className="mt-3 flex items-center gap-2 font-semibold text-muted-foreground hover:text-foreground"><LogOut className="size-3.5" /> Keluar</Link>
        </div>
      </aside>
      <header className="sticky top-0 z-20 bg-gradient-emerald text-primary-foreground lg:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <Avatar name={role.user} className="bg-primary-foreground/15 text-primary-foreground" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-bold">{labelOf(role, view)}</p>
            <p className="truncate text-[11px] text-primary-foreground/70">{role.user} · target 67%</p>
          </div>
          <button aria-label="Notifikasi" onClick={() => previewAction("Notifikasi")} className="rounded-full bg-primary-foreground/10 p-2"><Bell className="size-4" /></button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-4 lg:p-6">{children}</main>
      <BottomTabs role={role} view={view} ids={["overview", "customers", "order", "visits"]} />
    </div>
  );
}

/* ───────── 6. Finance — ledger sidebar with cash position bar ───────── */
export function FinanceShell({ role, view, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-background lg:pl-60">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r bg-card lg:flex">
        <div className="border-b p-4"><Brand sub="Finance ERP" /></div>
        <nav className="flex-1 overflow-y-auto p-3">
          {groupsOf(role.nav).map((g) => (
            <div key={g.group} className="mb-4">
              <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gold-foreground">
                <span className="h-px w-3 bg-gold" />{g.group}
              </p>
              {g.items.map((item) => (
                <RoleLink key={item.id} role={role} item={item}
                  className={cn("flex items-center gap-2.5 border-l-2 py-1.5 pl-3 pr-2 text-[13px] font-medium", item.id === view ? "border-primary bg-secondary font-bold text-primary" : "border-transparent text-muted-foreground hover:border-border hover:text-foreground")}>
                  <item.icon className="size-4" /><span className="flex-1 truncate">{item.label}</span>
                  {item.badge && <span className="rounded bg-danger-soft px-1.5 text-[10px] font-bold text-danger">{item.badge}</span>}
                </RoleLink>
              ))}
            </div>
          ))}
        </nav>
        <Link to="/login" className="flex items-center gap-2.5 border-t p-3 hover:bg-accent">
          <Avatar name={role.user} />
          <span className="min-w-0 leading-tight"><span className="block truncate text-sm font-semibold">{role.user}</span><span className="block truncate text-[11px] text-muted-foreground">{role.position}</span></span>
        </Link>
      </aside>
      <header className="sticky top-0 z-20 border-b bg-card/95 backdrop-blur">
        <div className="flex h-14 items-center gap-2 px-3 lg:px-6">
          <MobileDrawer role={role} view={view} trigger={menuButton("lg:hidden")} />
          <p className="min-w-0 truncate text-sm font-extrabold lg:hidden">{labelOf(role, view)}</p>
          <dl className="hidden items-center divide-x text-xs lg:flex">
            {[["Kas & Bank", "Rp 1,24 M"], ["Piutang", "Rp 412 jt"], ["Hutang", "Rp 356 jt"]].map(([k, v], i) => (
              <div key={k} className={cn("px-4", i === 0 && "pl-0")}><dt className="text-muted-foreground">{k}</dt><dd className="text-sm font-bold">{v}</dd></div>
            ))}
          </dl>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => previewAction("Pilih periode")} className="flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold hover:bg-accent">
              <CalendarDays className="size-3.5" /> Des 2026
            </button>
            <SamplePill />
          </div>
        </div>
      </header>
      <main className="p-4 lg:p-6">{children}</main>
    </div>
  );
}

/* ───────── 7. Courier — phone-first delivery app ───────── */
export function CourierShell({ role, view, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <header className="bg-gradient-emerald text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-4 lg:pb-16 lg:pt-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-foreground/10 ring-1 ring-gold/50"><Truck className="size-5 text-gold" /></span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-bold">{role.user}</p>
              <p className="truncate text-[11px] text-primary-foreground/70">{role.position}</p>
            </div>
            <button onClick={() => previewAction("Status bertugas")} className="flex items-center gap-1.5 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-semibold">
              <span className="size-2 rounded-full bg-gold" /> Bertugas
            </button>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center lg:max-w-md">
            {[["12", "Tugas"], ["7", "Terkirim"], ["5", "Sisa"]].map(([v, k]) => (
              <div key={k} className="rounded-lg bg-primary-foreground/10 py-2"><p className="text-lg font-extrabold leading-none">{v}</p><p className="mt-0.5 text-[10px] text-primary-foreground/70">{k}</p></div>
            ))}
          </div>
        </div>
      </header>
      <div className="mx-auto -mt-9 grid max-w-6xl gap-4 px-4 pb-6 lg:grid-cols-[15rem_1fr]">
        <aside className="hidden self-start rounded-2xl border bg-card p-2 shadow-lift lg:block">
          {role.nav.map((item) => (
            <RoleLink key={item.id} role={role} item={item}
              className={cn("flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-semibold", item.id === view ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
              <item.icon className="size-4" /><span className="flex-1">{item.label}</span>
              {item.badge && <span className="rounded-full bg-danger px-1.5 text-[10px] font-bold text-primary-foreground">{item.badge}</span>}
            </RoleLink>
          ))}
          <Link to="/login" className="mt-1 flex items-center gap-2.5 border-t px-3 py-2.5 text-[13px] font-semibold text-muted-foreground"><LogOut className="size-4" /> Keluar</Link>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
      <BottomTabs role={role} view={view} ids={["overview", "schedule", "pod", "cod"]} />
    </div>
  );
}

/* ───────── 8. Partner portal — storefront header ───────── */
export function PortalShell({ role, view, children, cartCount = 0 }: ShellProps) {
  const cart = role.nav.find((x) => x.id === "cart");
  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <div className="bg-forest text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-[11px]">
          <span className="truncate">Cut-off pesanan 15.00 WIB · dikirim hari berikutnya</span>
          <a href={company.whatsappUrl} target="_blank" rel="noreferrer" className="shrink-0 font-semibold text-gold">WA {company.whatsapp}</a>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4">
          <Brand sub="Portal Mitra B2B" />
          <RoleLink role={role} item={role.nav[0]!} className="mx-auto hidden h-10 w-full max-w-md items-center gap-2 rounded-full border bg-background px-4 text-sm text-muted-foreground md:flex">
            <Search className="size-4" /> Cari telur, Indomie, sembako…
          </RoleLink>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <div className="hidden text-right leading-tight xl:block">
              <p className="text-[11px] text-muted-foreground">Limit tersedia</p>
              <p className="text-sm font-bold">Rp 16.450.000</p>
            </div>
            {cart && (
              <RoleLink role={role} item={cart} className="relative hidden h-10 items-center gap-2 rounded-full bg-gradient-emerald px-4 text-sm font-bold text-primary-foreground lg:flex">
                <ShoppingCart className="size-4" /> Keranjang
                <span className="grid min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] text-gold-foreground">{cartCount}</span>
              </RoleLink>
            )}
            <SamplePill className="lg:hidden xl:inline-flex" />
            <Link to="/login" className="flex items-center gap-2 rounded-full border py-1 pl-1 pr-1 text-xs font-semibold hover:bg-accent sm:pr-3">
              <Avatar name={role.user} className="size-7" /><span className="hidden max-w-32 truncate sm:inline">{role.user}</span>
            </Link>
          </div>
        </div>
        <nav className="no-scrollbar mx-auto hidden max-w-7xl gap-5 overflow-x-auto px-4 lg:flex">
          {role.nav.filter((x) => x.id !== "cart").map((item) => (
            <RoleLink key={item.id} role={role} item={item} className={cn("shrink-0 border-b-2 py-2 text-[13px] font-semibold", item.id === view ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}>
              {item.label}
            </RoleLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-7xl p-4 lg:py-6">{children}</main>
      <BottomTabs role={role} view={view} ids={["overview", "promotions", "cart", "orders"]} cartCount={cartCount} />
    </div>
  );
}
