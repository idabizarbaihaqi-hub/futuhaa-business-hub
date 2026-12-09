import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChefHat, Croissant, ShoppingBasket, Store, UtensilsCrossed } from "lucide-react";

import { PageBanner, SectionHead, SiteLayout, pageHead } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";

export const Route = createFileRoute("/partnerships")({
  head: () => pageHead("Kemitraan — CV. ALFUTUHAAT", "Bergabung sebagai mitra CV. ALFUTUHAAT untuk pasokan telur, Indomie, dan kebutuhan usaha dengan harga dan layanan khusus mitra."),
  component: Partnerships,
});

const segments = [
  { icon: Store, name: "Toko grosir & agen" }, { icon: ShoppingBasket, name: "Warung & retail" }, { icon: UtensilsCrossed, name: "Restoran & warmindo" },
  { icon: ChefHat, name: "Katering & dapur" }, { icon: Croissant, name: "Bakery & UMKM" },
];
const benefits = ["Harga khusus mitra", "Pemesanan melalui Portal Mitra", "Pengiriman terjadwal ke lokasi usaha", "Riwayat pesanan dan faktur yang rapi", "Opsi termin bagi mitra yang memenuhi syarat", "Pendampingan dari tim sales"];

function Partnerships() {
  return (
    <SiteLayout>
      <PageBanner eyebrow="Kemitraan" title="Tumbuh bersama sebagai mitra ALFUTUHAAT" desc="Kami membuka kemitraan bagi pelaku usaha yang membutuhkan pasokan rutin dengan layanan yang profesional." />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Keuntungan" title="Yang Anda dapatkan sebagai mitra" />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex gap-2.5 rounded-xl border bg-card p-3.5 text-sm font-semibold shadow-soft">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" /></span>{b}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-gradient-emerald p-6 text-primary-foreground shadow-lift sm:p-8">
          <h2 className="text-xl font-extrabold">Langkah pendaftaran</h2>
          <ol className="mt-5 space-y-4">
            {[["Isi formulir mitra", "Lengkapi data usaha dan kebutuhan produk Anda."], ["Verifikasi oleh tim kami", "Kami menghubungi Anda untuk konfirmasi dan penawaran."], ["Akun portal aktif", "Mulai pesan produk melalui Portal Mitra."]].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-sm font-extrabold text-gold-foreground">{i + 1}</span>
                <div><p className="font-bold">{t}</p><p className="text-sm text-primary-foreground/75">{d}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild className="bg-gold text-gold-foreground hover:bg-gold/90"><Link to="/register">Daftar Mitra <ArrowRight className="size-4" /></Link></Button>
            <Button asChild variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href={company.whatsappUrl} target="_blank" rel="noreferrer">Hubungi Kami</a>
            </Button>
          </div>
        </div>
      </section>
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionHead eyebrow="Untuk siapa" title="Jenis usaha yang kami layani" />
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            {segments.map((s) => (
              <li key={s.name} className="rounded-2xl border bg-card p-4 text-center shadow-soft">
                <s.icon className="mx-auto size-6 text-primary" />
                <p className="mt-2 text-sm font-bold">{s.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
