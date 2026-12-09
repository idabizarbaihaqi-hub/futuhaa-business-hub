import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Camera, Check, CheckCircle2, MapPin, Navigation, Phone, Search, ShoppingCart, Tag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { modules } from "@/data/modules";
import { categories, products, type Category } from "@/data/products";
import { rupiah } from "@/lib/company";
import { cn } from "@/lib/utils";
import { Stepper, useCart } from "./cart";
import { BarPairs, Meter, PageHead, Panel, StatStrip, StatusBadge, previewAction } from "./ui";

const selectClass = "h-9 w-full rounded-md border border-input bg-card px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring";

/* ───────── Sales ───────── */
const quickItems = products.filter((p) => ["TLR-A", "TLR-B", "IDM-GRG", "IDM-STO", "SMB-MYK"].includes(p.id));

export function QuickOrder() {
  const [qty, setQty] = useState<Record<string, number>>({ "TLR-A": 10, "IDM-GRG": 20 });
  const total = quickItems.reduce((s, p) => s + p.price * (qty[p.id] ?? 0), 0);
  return (
    <Panel title="Quick Order" hint="Entri order cepat saat kunjungan" flush>
      <div className="border-b p-4">
        <label className="mb-1 block text-xs font-semibold text-muted-foreground" htmlFor="qo-customer">Pelanggan</label>
        <select id="qo-customer" className={selectClass} defaultValue="Toko Sumber Rejeki">
          {["Toko Sumber Rejeki", "Warung Bu Tini", "RM Sari Rasa", "Roti Bunda Bakery", "Warmindo Abah"].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <ul className="divide-y">
        {quickItems.map((p) => (
          <li key={p.id} className="flex items-center gap-3 px-4 py-2.5">
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p.name}</p><p className="text-xs text-muted-foreground">{rupiah(p.price)} / {p.unit}</p></div>
            <Stepper label={p.name} value={qty[p.id] ?? 0} onChange={(v) => setQty((q) => ({ ...q, [p.id]: Math.max(0, v) }))} />
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-3 border-t bg-muted/50 p-4">
        <div><p className="text-xs text-muted-foreground">Total order</p><p className="text-lg font-extrabold">{rupiah(total)}</p></div>
        <Button disabled={total === 0} onClick={() => previewAction("Order belum dikirim")}>Kirim Order</Button>
      </div>
    </Panel>
  );
}

export function SalesOverview() {
  const visits = modules["sales/visits"]?.rows ?? [];
  return (
    <div className="space-y-4">
      <StatStrip stats={[["Penjualan hari ini", "Rp 24,6 jt", "Target harian Rp 14,5 jt"], ["Order", "9"], ["Kunjungan", "9 / 12", "7 efektif"], ["Komisi berjalan", "Rp 2.140.000"]]} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Rute Kunjungan Hari Ini" hint="Rabu, 9 Des · Antapani – Arcamanik">
          <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-border">
            {visits.map((v) => {
              const done = v[4] === "Selesai";
              return (
                <li key={v[1]} className="relative flex gap-3 pl-0">
                  <span className={cn("relative z-10 mt-0.5 grid size-[19px] shrink-0 place-items-center rounded-full ring-4 ring-card", done ? "bg-primary text-primary-foreground" : "border-2 border-gold bg-card")}>{done && <Check className="size-3" />}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2"><p className="truncate text-sm font-bold">{v[1]}</p><span className="shrink-0 text-xs font-semibold text-muted-foreground">{v[0]}</span></div>
                    <p className="text-xs text-muted-foreground">{v[2]}{v[3] !== "—" && <> · <span className="font-semibold text-primary">{v[3]}</span></>}</p>
                    {!done && <Button size="sm" variant="outline" className="mt-2 h-7 gap-1.5 text-xs" onClick={() => previewAction(`Check-in ${v[1]}`)}><MapPin className="size-3.5" />Check-in</Button>}
                  </div>
                </li>
              );
            })}
          </ol>
        </Panel>
        <QuickOrder />
      </div>
    </div>
  );
}

/* ───────── Finance ───────── */
export function FinanceOverview() {
  const due = modules["finance/due"]?.rows ?? [];
  return (
    <div className="space-y-4">
      <PageHead title="Cash & Bank" desc="Posisi kas, arus mingguan, dan umur piutang." action={<Button size="sm" onClick={() => previewAction("Transfer antar rekening")}>Transfer Antar Rekening</Button>} />
      <div className="grid gap-4 xl:grid-cols-[20rem_1fr]">
        <Panel title="Rekening" hint="Saldo per 09 Des 08.00" flush>
          <ul className="divide-y">
            {[["BCA Operasional", "•••• 4471", 684200000], ["Mandiri Giro", "•••• 9034", 498600000], ["Kas Besar", "Brankas kantor", 42850000], ["Kas Kecil", "Operasional harian", 6420000], ["COD belum disetor", "3 kurir", 14350000]].map(([n, d, v]) => (
              <li key={n} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <div className="min-w-0"><p className="truncate text-sm font-semibold">{n}</p><p className="text-xs text-muted-foreground">{d}</p></div>
                <p className="shrink-0 text-sm font-bold tabular-nums">{rupiah(Number(v))}</p>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between bg-gradient-emerald px-4 py-3 text-primary-foreground">
            <span className="text-xs font-semibold text-primary-foreground/80">Total kas & bank</span><span className="text-base font-extrabold">{rupiah(1246420000)}</span>
          </div>
        </Panel>
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          <Panel title="Arus Kas Mingguan" hint="Juta rupiah">
            <BarPairs names={["Masuk", "Keluar"]} data={[{ label: "10–16 Nov", a: 1188, b: 1094 }, { label: "17–23 Nov", a: 1092, b: 1146 }, { label: "24–30 Nov", a: 1204, b: 1118 }, { label: "1–7 Des", a: 1086, b: 1012 }]} />
          </Panel>
          <Panel title="Umur Piutang" hint="Total Rp 412 jt">
            <ul className="space-y-3">
              {[["Belum jatuh tempo", 318, "primary"], ["1–30 hari", 72.6, "gold"], ["31–60 hari", 15.2, "warning"], ["> 60 hari", 6.2, "danger"]].map(([l, v, tone]) => (
                <li key={l}>
                  <div className="mb-1 flex justify-between text-xs"><span className="font-semibold">{l}</span><span className="font-bold">Rp {String(v).replace(".", ",")} jt</span></div>
                  <Meter value={(Number(v) / 318) * 100} tone={tone as "primary" | "gold" | "warning" | "danger"} />
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Jatuh Tempo Terdekat" hint="7 hari ke depan" className="md:col-span-2" flush>
            <ul className="divide-y">
              {due.map((r) => (
                <li key={r[1]} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 px-4 py-2.5">
                  <span className="rounded-md bg-gold-soft py-1 text-center text-[11px] font-bold text-gold-foreground">{r[0]}</span>
                  <div className="min-w-0"><p className="truncate text-sm font-semibold">{r[2]}</p><p className="truncate text-xs text-muted-foreground">{r[1]} · {r[3]}</p></div>
                  <StatusBadge value={r[4] ?? ""} />
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ───────── Courier ───────── */
const stops: [string, string, string, string, string][] = [
  ["Toko Sumber Rejeki", "Antapani", "14 koli", "08.24", "Terkirim"],
  ["Warung Bu Tini", "Arcamanik", "4 koli · COD", "09.12", "Terkirim"],
  ["Toko Berkah Abadi", "Antapani", "6 koli", "09.30", "Gagal"],
  ["Roti Bunda Bakery", "Antapani", "11 koli", "ETA 10.20", "Dalam Perjalanan"],
  ["Kedai Kopi Braga", "Arcamanik", "3 koli · COD", "ETA 10.55", "Menunggu"],
  ["Dapur Katering Lestari", "Cisaranten", "9 koli", "ETA 11.40", "Menunggu"],
];

export function CourierOverview() {
  const [done, setDone] = useState(false);
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_20rem]">
      <div className="min-w-0 space-y-4">
        <section className="overflow-hidden rounded-2xl border bg-card shadow-lift">
          <div className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
            <span className="text-xs font-bold uppercase tracking-wide text-primary">Tugas sekarang · 8 dari 12</span>
            <StatusBadge value={done ? "Terkirim" : "Dalam Perjalanan"} />
          </div>
          <div className="p-4">
            <h1 className="text-xl font-extrabold tracking-tight">Roti Bunda Bakery</h1>
            <p className="mt-1 flex gap-1.5 text-sm text-muted-foreground"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />Jl. Terusan Jakarta No. 112, Antapani · sebelah apotek</p>
            <dl className="mt-4 grid grid-cols-3 divide-x rounded-xl bg-muted/70 py-2.5 text-center">
              {[["Order", "SO-26-11834"], ["Koli", "11"], ["Pembayaran", "Termin"]].map(([k, v]) => (
                <div key={k} className="min-w-0 px-2"><dt className="text-[11px] text-muted-foreground">{k}</dt><dd className="truncate text-sm font-bold">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted-foreground">Telur Ayam Grade A ×12 peti · Tepung Terigu ×8 sak · Gula Pasir ×2 karung</p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Button variant="outline" className="gap-1.5" onClick={() => previewAction("Navigasi")}><Navigation className="size-4" />Navigasi</Button>
              <Button variant="outline" className="gap-1.5" onClick={() => previewAction("Telepon penerima")}><Phone className="size-4" />Telepon</Button>
              <Button variant="outline" className="gap-1.5" onClick={() => previewAction("Foto bukti serah terima")}><Camera className="size-4" />Foto POD</Button>
              <Button className="gap-1.5" disabled={done} onClick={() => { setDone(true); previewAction("Ditandai terkirim"); }}><CheckCircle2 className="size-4" />{done ? "Selesai" : "Terkirim"}</Button>
            </div>
          </div>
        </section>
        <Panel title="Urutan Antar" hint="Rute Antapani – Arcamanik" flush>
          <ol className="divide-y">
            {stops.map(([name, area, info, time, status], i) => (
              <li key={name} className="flex items-center gap-3 px-4 py-2.5">
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold", status === "Terkirim" ? "bg-primary text-primary-foreground" : status === "Gagal" ? "bg-danger-soft text-danger" : "bg-muted text-muted-foreground")}>{i + 1}</span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{name}</p><p className="truncate text-xs text-muted-foreground">{area} · {info} · {time}</p></div>
                <StatusBadge value={status} />
              </li>
            ))}
          </ol>
        </Panel>
      </div>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:content-start">
        <section className="overflow-hidden rounded-xl border bg-card shadow-soft">
          <div className="relative h-44 bg-secondary">
            <svg viewBox="0 0 320 176" className="absolute inset-0 size-full" role="img" aria-label="Ilustrasi rute, bukan peta sebenarnya">
              {[40, 88, 136].map((y) => <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="var(--card)" strokeWidth="10" />)}
              {[70, 160, 250].map((x) => <line key={x} y1="0" y2="176" x1={x} x2={x} stroke="var(--card)" strokeWidth="10" />)}
              <path d="M30 150 L70 150 L70 88 L160 88 L160 40 L250 40 L250 110 L296 110" fill="none" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 9" />
              <path d="M30 150 L70 150 L70 88 L160 88" fill="none" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="160" cy="88" r="8" fill="var(--gold)" stroke="var(--card)" strokeWidth="3" />
              <circle cx="296" cy="110" r="6" fill="var(--primary)" />
            </svg>
            <span className="absolute left-2 top-2 rounded bg-card/90 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">Ilustrasi rute · peta aktif setelah integrasi</span>
          </div>
          <div className="flex items-center justify-between p-3 text-sm"><span className="text-muted-foreground">Sisa jarak</span><b>14,2 km · 1 j 35 m</b></div>
        </section>
        <Panel title="COD Hari Ini">
          <p className="text-2xl font-extrabold tracking-tight">{rupiah(6420000)}</p>
          <p className="text-xs text-muted-foreground">ditagih dari {rupiah(9870000)}</p>
          <Meter value={65} tone="gold" className="mt-3" />
          <Button variant="outline" size="sm" className="mt-4 w-full" onClick={() => previewAction("Setor COD")}>Setor ke Kasir</Button>
        </Panel>
      </div>
    </div>
  );
}

/* ───────── Partner portal ───────── */
export function PortalCatalog() {
  const cart = useCart();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "Semua">("Semua");
  const list = products.filter((p) => (cat === "Semua" || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="space-y-4">
      <section className="overflow-hidden rounded-2xl bg-gradient-emerald text-primary-foreground">
        <div className="bg-grid-faint flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
          <div className="max-w-lg">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-gold-foreground"><Tag className="size-3" />Promo s.d. 13 Des</p>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Beli 10 karton Indomie Goreng, gratis 1</h1>
            <p className="mt-1.5 text-sm text-primary-foreground/75">Berlaku untuk mitra terdaftar. Harga dan promo pada halaman ini adalah contoh tampilan.</p>
          </div>
          <dl className="grid w-full grid-cols-2 gap-2 text-sm sm:w-auto">
            <div className="rounded-xl bg-primary-foreground/10 px-4 py-3"><dt className="text-[11px] text-primary-foreground/70">Limit tersedia</dt><dd className="font-extrabold">Rp 16,45 jt</dd></div>
            <div className="rounded-xl bg-primary-foreground/10 px-4 py-3"><dt className="text-[11px] text-primary-foreground/70">Level mitra</dt><dd className="font-extrabold text-gold">Gold</dd></div>
          </dl>
        </div>
      </section>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari produk…" aria-label="Cari produk" className="bg-card pl-9" />
        </div>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
          {(["Semua", ...categories] as const).map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-semibold", c === cat ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground")}>{c}</button>
          ))}
        </div>
        <span className="ml-auto hidden text-xs text-muted-foreground sm:block">{list.length} produk</span>
      </div>
      {list.length === 0 && <p className="rounded-xl border bg-card py-12 text-center text-sm text-muted-foreground">Produk tidak ditemukan.</p>}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {list.map((p) => {
          const n = cart.qty[p.id] ?? 0;
          return (
            <li key={p.id} className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card shadow-soft">
              <div className="relative grid h-24 place-items-center bg-secondary sm:h-28">
                <p.icon className="size-10 text-primary/70" strokeWidth={1.25} />
                {p.promo && <span className="absolute left-2 top-2 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-gold-foreground">{p.promo}</span>}
              </div>
              <div className="flex flex-1 flex-col p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{p.category}</p>
                <h2 className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug">{p.name}</h2>
                <p className="text-xs text-muted-foreground">{p.unit}</p>
                <p className="mt-2 text-base font-extrabold text-primary">{rupiah(p.price)}</p>
                <p className={cn("text-[11px]", p.stock < 50 ? "font-semibold text-warning" : "text-muted-foreground")}>{p.stock < 50 ? `Sisa ${p.stock}` : "Stok tersedia"}</p>
                <div className="mt-3 flex-1" />
                {n > 0 ? (
                  <div className="flex justify-center"><Stepper label={p.name} value={n} onChange={(v) => cart.set(p.id, v)} /></div>
                ) : (
                  <Button size="sm" variant="outline" className="w-full gap-1.5" onClick={() => cart.set(p.id, 1)}><ShoppingCart className="size-3.5" />Tambah</Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function PortalCart() {
  const cart = useCart();
  const [pay, setPay] = useState("Termin 14 hari");
  if (cart.lines.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border bg-card p-8 text-center shadow-soft">
        <ShoppingCart className="mx-auto size-10 text-muted-foreground" strokeWidth={1.25} />
        <h1 className="mt-3 text-lg font-extrabold">Keranjang masih kosong</h1>
        <p className="mt-1 text-sm text-muted-foreground">Pilih produk dari katalog untuk mulai memesan.</p>
        <Button asChild className="mt-5"><Link to="/app/$role/$view" params={{ role: "portal", view: "overview" }}>Buka Katalog</Link></Button>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <PageHead title="Cart & Checkout" desc="Periksa pesanan, alamat kirim, dan metode pembayaran." />
      <div className="grid gap-4 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-4">
          <Panel title="Item Pesanan" hint={`${cart.count} unit`} flush action={<button onClick={cart.clear} className="text-xs font-semibold text-muted-foreground hover:text-danger">Kosongkan</button>}>
            <ul className="divide-y">
              {cart.lines.map(({ product: p, qty }) => (
                <li key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><p.icon className="size-5" /></span>
                  <div className="min-w-0 flex-1 basis-40"><p className="truncate text-sm font-bold">{p.name}</p><p className="text-xs text-muted-foreground">{rupiah(p.price)} / {p.unit}</p></div>
                  <Stepper label={p.name} value={qty} onChange={(v) => cart.set(p.id, v)} />
                  <p className="w-28 text-right text-sm font-bold tabular-nums">{rupiah(p.price * qty)}</p>
                  <button aria-label={`Hapus ${p.name}`} onClick={() => cart.set(p.id, 0)} className="text-muted-foreground hover:text-danger"><Trash2 className="size-4" /></button>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Pengiriman & Pembayaran">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-1 text-xs font-semibold text-muted-foreground">Alamat kirim</p>
                <p className="rounded-lg border p-3 text-sm"><b>Toko Sumber Rejeki</b><br />Jl. Terusan Jakarta No. 88, Antapani, Bandung<br /><span className="text-muted-foreground">Dikirim besok, 08.00–10.00</span></p>
              </div>
              <fieldset>
                <legend className="mb-1 text-xs font-semibold text-muted-foreground">Metode pembayaran</legend>
                <div className="space-y-1.5">
                  {["Termin 14 hari", "Transfer bank", "COD saat barang tiba"].map((m) => (
                    <label key={m} className={cn("flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm font-medium", pay === m && "border-primary bg-secondary")}>
                      <input type="radio" name="pay" checked={pay === m} onChange={() => setPay(m)} className="accent-primary" />{m}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </Panel>
        </div>
        <Panel title="Ringkasan" className="self-start lg:sticky lg:top-32">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-semibold">{rupiah(cart.total)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Ongkos kirim</dt><dd className="font-semibold text-success">Gratis</dd></div>
            <div className="flex justify-between border-t pt-3 text-base"><dt className="font-bold">Total</dt><dd className="font-extrabold text-primary">{rupiah(cart.total)}</dd></div>
          </dl>
          <Button className="mt-4 w-full" size="lg" onClick={() => previewAction("Pesanan belum dibuat")}>Buat Pesanan</Button>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">Tampilan checkout saja — pemesanan dan pembayaran belum aktif.</p>
        </Panel>
      </div>
    </div>
  );
}
