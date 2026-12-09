import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Clock, Egg, Handshake, MessageCircle, Package, ShieldCheck, Soup, Truck, Wallet } from "lucide-react";

import { CtaBand, SectionHead, SiteLayout, pageHead } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";

export const Route = createFileRoute("/")({
  head: () => pageHead("CV. ALFUTUHAAT — Mitra Distribusi Telur, Indomie & Kebutuhan Usaha", company.supporting),
  component: Home,
});

const lines = [
  { icon: Egg, name: "Telur", desc: "Telur ayam negeri segar berbagai grade, telur omega, dan telur bebek untuk kebutuhan harian usaha Anda." },
  { icon: Soup, name: "Indomie", desc: "Varian Indomie favorit dalam kemasan karton untuk toko, warung, dan warmindo." },
  { icon: Package, name: "Kebutuhan Usaha", desc: "Minyak goreng, beras, gula, tepung, dan bahan pokok lain dalam satu kali kirim." },
];
const reasons = [
  { icon: BadgeCheck, title: "Pelayanan profesional", desc: "Tim yang responsif dari pemesanan sampai barang diterima." },
  { icon: Wallet, title: "Harga kompetitif", desc: "Harga grosir yang jelas untuk mitra usaha." },
  { icon: Truck, title: "Pengiriman dapat diandalkan", desc: "Armada sendiri dengan jadwal antar yang teratur." },
  { icon: ShieldCheck, title: "Kualitas terjaga", desc: "Penanganan stok yang rapi, terutama untuk produk segar." },
];

function Home() {
  return (
    <SiteLayout>
      <section className="bg-gradient-emerald text-primary-foreground">
        <div className="bg-grid-faint">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-primary-foreground/5 px-3 py-1 text-xs font-semibold text-gold">
                <Handshake className="size-3.5" /> Distributor B2B · Kota Bandung
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">{company.headline}</h1>
              <p className="mt-5 max-w-xl text-base text-primary-foreground/80 sm:text-lg">{company.supporting}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90">
                  <a href={company.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle className="size-4" /> Hubungi Kami</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <Link to="/products">Jelajahi Produk <ArrowRight className="size-4" /></Link>
                </Button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
              <div className="rounded-2xl bg-card p-4 text-card-foreground shadow-lift ring-1 ring-gold/30 sm:p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Satu pemasok, tiga kebutuhan</p>
                  <span className="rounded-full bg-gold-soft px-2 py-0.5 text-[11px] font-bold text-gold-foreground">B2B</span>
                </div>
                <ul className="mt-4 space-y-2">
                  {lines.map((l) => (
                    <li key={l.name} className="flex items-center gap-3 rounded-xl border p-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><l.icon className="size-5" /></span>
                      <div className="min-w-0"><p className="text-sm font-bold">{l.name}</p><p className="truncate text-xs text-muted-foreground">{l.desc}</p></div>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-secondary px-3 py-2.5 text-xs font-semibold text-secondary-foreground">
                  <Clock className="size-4" /> Pesan hari ini, dijadwalkan kirim oleh armada kami
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-card">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 lg:grid-cols-4">
          {reasons.map((r) => (
            <li key={r.title} className="flex gap-3 py-6 pr-4">
              <r.icon className="mt-0.5 size-5 shrink-0 text-primary" />
              <div><p className="text-sm font-bold">{r.title}</p><p className="mt-0.5 text-xs text-muted-foreground">{r.desc}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead eyebrow="Produk" title="Lini produk utama kami" desc="Fokus pada produk yang paling dibutuhkan pelaku usaha setiap hari." />
          <Button asChild variant="outline"><Link to="/products">Lihat semua produk <ArrowRight className="size-4" /></Link></Button>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {lines.map((l, i) => (
            <li key={l.name} className="group rounded-2xl border bg-card p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-emerald text-gold"><l.icon className="size-6" /></span>
                <span className="text-3xl font-extrabold text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold">{l.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{l.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Kemitraan" title="Cara mudah mulai memesan" desc="Proses sederhana agar usaha Anda bisa langsung fokus berjualan." />
            <Button asChild className="mt-6 bg-gradient-emerald"><Link to="/partnerships">Pelajari kemitraan <ArrowRight className="size-4" /></Link></Button>
          </div>
          <ol className="space-y-3">
            {[["Daftar sebagai mitra", "Isi data usaha Anda secara online atau hubungi kami via WhatsApp."], ["Terima daftar harga", "Tim kami mengirim penawaran sesuai kebutuhan dan volume."], ["Pesan & terima barang", "Pesanan dikemas dan diantar sesuai jadwal ke lokasi usaha Anda."]].map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-soft">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold-soft text-sm font-extrabold text-gold-foreground">{i + 1}</span>
                <div><p className="font-bold">{t}</p><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="pt-16"><CtaBand /></div>
    </SiteLayout>
  );
}
