import { useState } from "react";
import { AlertTriangle, Check, Clock, GitCommitHorizontal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { modules } from "@/data/modules";
import { categories, products, type Category } from "@/data/products";
import { cn } from "@/lib/utils";
import { AreaChart, DataTable, Meter, PageHead, Panel, StatStrip, StatusBadge, previewAction } from "./ui";

/* ───────── Developer ───────── */
const services = [
  ["API Gateway", "182 ms", 36, "Normal"], ["Autentikasi", "94 ms", 19, "Normal"], ["Database", "41 ms", 12, "Normal"],
  ["Penyimpanan berkas", "220 ms", 44, "Normal"], ["Notifikasi", "410 ms", 78, "Ditinjau"], ["Penjadwal tugas", "—", 8, "Normal"],
] as const;
const logLines = [
  ["08.21.07", "ERROR", "api/orders   timeout saat menyimpan SO-26-11842 (retry 1/3 ok)"],
  ["08.19.33", "WARN ", "auth         token kedaluwarsa, sesi diperbarui · rina@"],
  ["08.15.02", "INFO ", "scheduler    pengingat jatuh tempo terkirim (37)"],
  ["08.12.40", "INFO ", "deploy       web-app v2.8.1 sehat di 3/3 instance"],
  ["08.02.48", "INFO ", "backup       snapshot harian selesai · 2,1 GB · 4m12s"],
] as const;

export function DeveloperOverview() {
  const [flags, setFlags] = useState<Record<string, boolean>>({ "Checkout bertahap": true, "POD offline": true, "Rekonsiliasi otomatis": true, "Rekomendasi order AI": false });
  const tenants = modules["developer/tenants"];
  return (
    <div className="space-y-4">
      <StatStrip stats={[["Uptime 30 hari", "99,98%"], ["Latensi API p95", "182 ms"], ["Tenant aktif", "4", "62 pengguna"], ["Error rate", "0,03%", "6 error / 24 jam"]]} />
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="Kesehatan Layanan" hint="Diperbarui 30 detik lalu" className="xl:col-span-2" flush>
          <ul className="divide-y">
            {services.map(([name, lat, load, status]) => (
              <li key={name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-2.5 sm:grid-cols-[11rem_4rem_1fr_auto]">
                <span className="truncate text-sm font-semibold">{name}</span>
                <span className="hidden text-xs tabular-nums text-muted-foreground sm:block">{lat}</span>
                <Meter value={load} tone={load > 70 ? "warning" : "primary"} className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto" />
                <StatusBadge value={status} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Feature Flags" hint="Berlaku untuk produksi" flush>
          <ul className="divide-y">
            {Object.entries(flags).map(([name, on]) => (
              <li key={name} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <span className="text-sm font-medium">{name}</span>
                <Switch checked={on} aria-label={name} onCheckedChange={(v) => setFlags((f) => ({ ...f, [name]: v }))} />
              </li>
            ))}
          </ul>
        </Panel>
        <section className="min-w-0 overflow-hidden rounded-xl bg-ink text-ink-foreground shadow-soft xl:col-span-2">
          <header className="flex items-center justify-between border-b border-ink-border px-4 py-2.5">
            <h2 className="text-sm font-bold">System Logs · live</h2>
            <span className="flex gap-1.5"><i className="size-2.5 rounded-full bg-danger" /><i className="size-2.5 rounded-full bg-gold" /><i className="size-2.5 rounded-full bg-success" /></span>
          </header>
          <div className="space-y-1.5 p-4 font-mono text-[11px] leading-relaxed sm:text-xs">
            {logLines.map(([t, lvl, msg]) => (
              <p key={t} className="break-words">
                <span className="text-ink-muted">{t}</span>{" "}
                <span className={cn("font-bold", lvl.startsWith("ERROR") ? "text-danger-soft" : lvl.startsWith("WARN") ? "text-gold" : "text-ink-muted")}>{lvl}</span>{" "}
                {msg}
              </p>
            ))}
          </div>
        </section>
        <Panel title="Rilis Terbaru">
          <ol className="space-y-3">
            {[["v2.9.0-rc2", "Staging · checkout bertahap", "Kemarin"], ["v2.8.1", "Produksi · perbaikan laporan piutang", "02 Des"], ["v1.6.0", "Aplikasi Kurir · POD offline", "26 Nov"]].map(([v, d, t]) => (
              <li key={v} className="flex gap-3">
                <GitCommitHorizontal className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="min-w-0"><p className="text-sm font-bold">{v}</p><p className="text-xs text-muted-foreground">{d} · {t}</p></div>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
      {tenants && (
        <Panel title="Tenant" hint="Unit dan cabang di platform" flush><DataTable cols={tenants.cols} rows={tenants.rows} /></Panel>
      )}
    </div>
  );
}

/* ───────── Director ───────── */
const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const revenue = [3.6, 3.7, 4.4, 4.1, 4.0, 4.2, 4.3, 4.5, 4.38, 4.64, 4.91, 5.1];
const profit = [2.9, 3.0, 3.8, 3.4, 3.3, 3.6, 3.7, 3.9, 3.7, 4.1, 4.4, 4.6];

export function DirectorOverview() {
  const [queue, setQueue] = useState(modules["director/approvals"]?.rows ?? []);
  const decide = (doc: string, ok: boolean) => {
    setQueue((q) => q.filter((r) => r[0] !== doc));
    previewAction(`${doc} ${ok ? "disetujui" : "ditolak"}`);
  };
  return (
    <div className="space-y-4">
      <StatStrip className="shadow-lift" stats={[["Penjualan MTD", "Rp 1,62 M", "▲ 8,4% vs bulan lalu"], ["Laba kotor MTD", "Rp 148 jt", "Margin 9,4%"], ["Kas & bank", "Rp 1,24 M", "Runway ± 34 hari"], ["Piutang beredar", "Rp 412 jt", "DSO 12,6 hari"]]} />
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Pendapatan vs HPP 2026" hint="Miliar rupiah · Desember proyeksi" className="lg:col-span-2">
          <AreaChart labels={months} series={[{ name: "Pendapatan", data: revenue, tone: "primary" }, { name: "Harga pokok penjualan", data: profit, tone: "gold" }]} height={220} />
        </Panel>
        <Panel title="Menunggu Persetujuan" hint={`${queue.length} transaksi`} flush>
          <ul className="divide-y">
            {queue.slice(0, 4).map((r) => (
              <li key={r[0]} className="px-4 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-sm font-bold">{r[1]}</p>
                  <p className="shrink-0 text-xs font-bold text-primary">{r[3]}</p>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <p className="truncate text-xs text-muted-foreground">{r[0]} · {r[2]}</p>
                  <span className="flex shrink-0 gap-1.5">
                    <Button size="sm" variant="outline" className="h-7 px-2" aria-label={`Tolak ${r[0]}`} onClick={() => decide(r[0] ?? "", false)}><X className="size-3.5" /></Button>
                    <Button size="sm" className="h-7 gap-1 px-2.5" onClick={() => decide(r[0] ?? "", true)}><Check className="size-3.5" />Setujui</Button>
                  </span>
                </div>
              </li>
            ))}
            {queue.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted-foreground">Semua transaksi sudah diputuskan.</li>}
          </ul>
        </Panel>
        <Panel title="Kinerja Divisi" hint="Skor terhadap target">
          <ul className="space-y-3">
            {[["Warehouse", 99], ["Delivery", 96], ["Finance", 92], ["Purchasing", 84], ["Sales", 67]].map(([name, v]) => (
              <li key={name}>
                <div className="mb-1 flex justify-between text-xs"><span className="font-semibold">{name}</span><span className="font-bold">{v}</span></div>
                <Meter value={Number(v)} tone={Number(v) < 70 ? "warning" : Number(v) < 90 ? "gold" : "primary"} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Bauran Produk" hint="Kontribusi penjualan MTD">
          <div className="flex h-3 overflow-hidden rounded-full">
            <div className="bg-primary" style={{ width: "52%" }} /><div className="bg-gold" style={{ width: "32%" }} /><div className="bg-chart-4" style={{ width: "16%" }} />
          </div>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[["Telur", "52%", "Rp 842 jt", "bg-primary"], ["Indomie", "32%", "Rp 518 jt", "bg-gold"], ["Sembako", "16%", "Rp 259 jt", "bg-chart-4"]].map(([n, p, v, c]) => (
              <li key={n} className="flex items-center gap-2"><span className={cn("size-2.5 rounded-sm", c)} /><span className="flex-1 font-semibold">{n}</span><span className="text-muted-foreground">{v}</span><span className="w-10 text-right font-bold">{p}</span></li>
            ))}
          </ul>
        </Panel>
        <Panel title="Pelanggan Teratas" hint="Berdasarkan penjualan MTD" flush>
          <ol className="divide-y text-sm">
            {[["CV Berkah Pangan", "Rp 74,2 jt"], ["Roti Bunda Bakery", "Rp 41,8 jt"], ["Toko Sumber Rejeki", "Rp 38,6 jt"], ["Dapur Katering Lestari", "Rp 29,4 jt"]].map(([n, v], i) => (
              <li key={n} className="flex items-center gap-3 px-4 py-2.5"><span className="grid size-6 place-items-center rounded-full bg-gold-soft text-[11px] font-bold text-gold-foreground">{i + 1}</span><span className="flex-1 truncate font-semibold">{n}</span><span className="font-bold">{v}</span></li>
            ))}
          </ol>
        </Panel>
      </div>
    </div>
  );
}

/* ───────── Supervisor ───────── */
const board: { title: string; tone: string; orders: [string, string, string, string][] }[] = [
  { title: "Order Baru", tone: "bg-info", orders: [["SO-26-11846", "Toko Sumber Rejeki", "Rp 6.645.000", "2 mnt lalu"], ["SO-26-11845", "Roti Bunda Bakery", "Rp 9.270.000", "9 mnt lalu"], ["SO-26-11844", "RM Sari Rasa", "Rp 3.645.000", "14 mnt lalu"]] },
  { title: "Diproses Gudang", tone: "bg-warning", orders: [["SO-26-11842", "Warmindo Abah", "Picking · Iman", "11 mnt"], ["SO-26-11838", "CV Berkah Pangan", "Packing · Sari", "24 mnt"], ["SO-26-11836", "Dapur Katering Lestari", "Cek ulang koli", "41 mnt"]] },
  { title: "Dalam Pengiriman", tone: "bg-primary", orders: [["SO-26-11834", "Roti Bunda Bakery", "Ujang · ETA 10.20", "Tepat waktu"], ["SO-26-11833", "RM Sari Rasa", "Deden · ETA 10.45", "Tepat waktu"], ["SO-26-11835", "Toko Mekar Jaya", "Rudi · ETA 11.30", "Terlambat 35 mnt"]] },
  { title: "Selesai Hari Ini", tone: "bg-success", orders: [["SO-26-11830", "Toko Sumber Rejeki", "Diterima 08.24", "POD lengkap"], ["SO-26-11831", "Warung Bu Tini", "Diterima 09.12", "COD Rp 1.284.000"]] },
];

export function SupervisorOverview() {
  const problems = modules["supervisor/problems"]?.rows ?? [];
  return (
    <div className="grid gap-4 2xl:grid-cols-[1fr_20rem]">
      <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {board.map((col) => (
          <section key={col.title} className="min-w-0 rounded-xl bg-muted/70 p-2">
            <header className="flex items-center gap-2 px-2 py-1.5">
              <span className={cn("size-2 rounded-full", col.tone)} />
              <h2 className="flex-1 truncate text-xs font-bold uppercase tracking-wide">{col.title}</h2>
              <span className="rounded-full bg-card px-2 text-[11px] font-bold">{col.orders.length}</span>
            </header>
            <ul className="space-y-2">
              {col.orders.map(([id, cust, info, time]) => (
                <li key={id} className="rounded-lg border bg-card p-3 shadow-soft">
                  <p className="text-[11px] font-semibold text-muted-foreground">{id}</p>
                  <p className="truncate text-sm font-bold">{cust}</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
                    <span className="truncate text-muted-foreground">{info}</span>
                    <span className={cn("flex shrink-0 items-center gap-1 font-semibold", time.startsWith("Terlambat") ? "text-danger" : "text-muted-foreground")}><Clock className="size-3" />{time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="grid min-w-0 gap-4 md:grid-cols-2 2xl:grid-cols-1 2xl:content-start">
        <Panel title="Kendala Aktif" flush>
          <ul className="divide-y">
            {problems.slice(0, 3).map((p) => (
              <li key={p[0]} className="flex gap-3 px-4 py-2.5">
                <AlertTriangle className={cn("mt-0.5 size-4 shrink-0", p[4] === "Kritis" ? "text-danger" : "text-warning")} />
                <div className="min-w-0"><p className="text-sm font-semibold">{p[0]}</p><p className="text-xs text-muted-foreground">{p[1]} · {p[2]} · PIC {p[3]}</p></div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Beban Tim Sekarang">
          <ul className="space-y-3">
            {[["Gudang · picking & packing", 82], ["Kurir · 6 rute aktif", 64], ["Sales · kunjungan", 71], ["Admin order", 38]].map(([n, v]) => (
              <li key={n}><div className="mb-1 flex justify-between text-xs"><span className="font-semibold">{n}</span><span className="font-bold">{v}%</span></div><Meter value={Number(v)} tone={Number(v) > 80 ? "warning" : "primary"} /></li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

/* ───────── Warehouse ───────── */
const zoneOf: Record<Category, string> = { Telur: "A", Indomie: "B", Sembako: "C" };
const minOf: Record<Category, number> = { Telur: 60, Indomie: 150, Sembako: 50 };
const racks = [92, 88, 76, 40, 95, 81, 64, 58, 30, 72, 45, 20, 67, 54, 12, 0];

export function WarehouseOverview() {
  const [cat, setCat] = useState<Category | "Semua">("Semua");
  const list = products.filter((p) => cat === "Semua" || p.category === cat);
  return (
    <div className="space-y-4">
      <PageHead title="Inventory" desc="Posisi stok per SKU, zona, dan batas minimum." action={<Button size="sm" onClick={() => previewAction("Penyesuaian stok")}>Penyesuaian Stok</Button>} />
      <div className="grid gap-4 lg:grid-cols-[1fr_19rem]">
        <Panel flush title="Stok per SKU" hint={`${list.length} SKU · data contoh`}
          action={
            <div className="no-scrollbar flex max-w-[55%] gap-1 overflow-x-auto">
              {(["Semua", ...categories] as const).map((c) => (
                <button key={c} onClick={() => setCat(c)} className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", c === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{c}</button>
              ))}
            </div>
          }>
          <ul className="divide-y">
            {list.map((p) => {
              const min = minOf[p.category];
              const level = Math.min(100, (p.stock / (min * 4)) * 100);
              const low = p.stock < min;
              return (
                <li key={p.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1.5 px-4 py-2.5 md:grid-cols-[auto_1.4fr_1fr_auto]">
                  <span className="grid size-9 place-items-center rounded-lg bg-secondary text-primary"><p.icon className="size-4" /></span>
                  <div className="min-w-0"><p className="truncate text-sm font-semibold">{p.name}</p><p className="truncate text-xs text-muted-foreground">{p.id} · Zona {zoneOf[p.category]} · {p.unit}</p></div>
                  <div className="col-span-3 row-start-2 md:col-span-1 md:row-start-auto">
                    <Meter value={level} tone={low ? "danger" : level < 45 ? "gold" : "primary"} />
                    <p className="mt-1 text-[11px] text-muted-foreground">Minimum {min}</p>
                  </div>
                  <div className="text-right"><p className="text-sm font-bold tabular-nums">{p.stock}</p><StatusBadge value={low ? "Menipis" : "Normal"} /></div>
                </li>
              );
            })}
          </ul>
        </Panel>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:content-start">
          <Panel title="Kapasitas Rak" hint="Zona A–C · 16 lokasi">
            <div className="grid grid-cols-8 gap-1 lg:grid-cols-4">
              {racks.map((v, i) => (
                <div key={i} title={`Rak ${i + 1}: ${v}%`} className="relative aspect-square overflow-hidden rounded bg-muted">
                  <div className={cn("absolute inset-x-0 bottom-0", v > 85 ? "bg-gold" : "bg-primary")} style={{ height: `${v}%`, opacity: 0.35 + v / 160 }} />
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Terisi rata-rata <b className="text-foreground">56%</b> · emas = hampir penuh</p>
          </Panel>
          <Panel title="Perlu Perhatian" flush>
            <ul className="divide-y text-sm">
              {[["Indomie Goreng Rendang", "Stok 18 karton, di bawah minimum"], ["Telur Bebek Segar", "Stok 42 tray, di bawah minimum"], ["Telur Grade A · batch 05 Des", "Keluarkan lebih dulu (FIFO)"]].map(([t, d]) => (
                <li key={t} className="flex gap-3 px-4 py-2.5"><AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" /><div><p className="font-semibold">{t}</p><p className="text-xs text-muted-foreground">{d}</p></div></li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
