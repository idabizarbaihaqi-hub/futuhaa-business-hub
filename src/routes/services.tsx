import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, FileText, Headphones, PackageCheck, Store, Truck } from "lucide-react";

import { CtaBand, PageBanner, SectionHead, SiteLayout, pageHead } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Layanan — CV. ALFUTUHAAT", "Layanan distribusi CV. ALFUTUHAAT: pasokan grosir, pengiriman terjadwal, pesanan rutin, dan dukungan untuk mitra usaha."),
  component: Services,
});

const services = [
  { icon: Store, title: "Pasokan grosir", desc: "Pembelian dalam jumlah besar untuk toko, warung, dan agen dengan harga mitra." },
  { icon: Truck, title: "Pengiriman ke lokasi usaha", desc: "Barang diantar oleh armada kami langsung ke toko, dapur, atau gudang Anda." },
  { icon: CalendarClock, title: "Pesanan rutin terjadwal", desc: "Atur pengiriman harian atau mingguan agar stok usaha Anda tidak terputus." },
  { icon: PackageCheck, title: "Penanganan produk segar", desc: "Telur ditangani dengan sistem masuk-pertama-keluar-pertama untuk menjaga kesegaran." },
  { icon: FileText, title: "Administrasi yang rapi", desc: "Faktur dan catatan pesanan yang jelas untuk memudahkan pembukuan usaha Anda." },
  { icon: Headphones, title: "Dukungan pelanggan", desc: "Tim kami siap membantu melalui WhatsApp untuk pemesanan dan pertanyaan." },
];

function Services() {
  return (
    <SiteLayout>
      <PageBanner eyebrow="Layanan" title="Distribusi yang membuat usaha Anda tetap berjalan" desc="Dari pemesanan sampai barang tiba, kami merancang layanan agar pasokan Anda teratur dan mudah dikelola." />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHead eyebrow="Yang kami kerjakan" title="Layanan untuk mitra usaha" />
        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border bg-border shadow-soft sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.title} className="bg-card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-secondary text-primary"><s.icon className="size-5" /></span>
              <h3 className="mt-4 font-extrabold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
