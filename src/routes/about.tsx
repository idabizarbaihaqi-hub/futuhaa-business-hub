import { createFileRoute } from "@tanstack/react-router";
import { Eye, HeartHandshake, MapPin, ShieldCheck, Target, Timer } from "lucide-react";

import { CtaBand, PageBanner, SectionHead, SiteLayout, pageHead } from "@/components/site/SiteLayout";
import { company } from "@/lib/company";

export const Route = createFileRoute("/about")({
  head: () => pageHead("Tentang Kami — CV. ALFUTUHAAT", "Mengenal CV. ALFUTUHAAT, distributor telur, Indomie, dan kebutuhan usaha yang berbasis di Kota Bandung."),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageBanner eyebrow="Tentang Kami" title="Distributor yang tumbuh bersama usaha pelanggannya" desc="CV. ALFUTUHAAT melayani kebutuhan telur, Indomie, dan bahan pokok bagi pelaku usaha dengan cara kerja yang rapi dan dapat dipercaya." />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHead eyebrow="Profil" title="Siapa kami" />
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>{company.name} adalah perusahaan distribusi yang berfokus pada telur, Indomie, dan kebutuhan usaha. Kami melayani toko grosir, warung, restoran, katering, bakery, serta pelaku usaha lain yang membutuhkan pasokan rutin.</p>
            <p>Kami percaya distribusi yang baik bukan hanya soal harga, tetapi juga ketepatan, kejelasan, dan hubungan jangka panjang dengan mitra.</p>
          </div>
          <p className="mt-6 flex gap-2 rounded-xl border bg-card p-4 text-sm shadow-soft"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />{company.address}</p>
        </div>
        <div className="grid gap-4">
          <div className="rounded-2xl bg-gradient-emerald p-6 text-primary-foreground shadow-lift">
            <Eye className="size-6 text-gold" />
            <h3 className="mt-3 text-lg font-extrabold">Visi</h3>
            <p className="mt-1 text-sm text-primary-foreground/80">Menjadi mitra distribusi terbaik bagi kebutuhan usaha pelanggan kami.</p>
          </div>
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <Target className="size-6 text-primary" />
            <h3 className="mt-3 text-lg font-extrabold">Misi</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Menyediakan produk berkualitas dengan harga kompetitif.</li>
              <li>Memberikan pelayanan yang profesional dan mudah dihubungi.</li>
              <li>Menjaga pengiriman yang tepat dan dapat diandalkan.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <SectionHead eyebrow="Nilai" title="Prinsip kerja kami" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {[[ShieldCheck, "Amanah", "Menjaga kepercayaan mitra dalam kualitas, jumlah, dan harga."], [Timer, "Tepat", "Disiplin pada jadwal pemesanan dan pengiriman."], [HeartHandshake, "Bermitra", "Mengutamakan hubungan jangka panjang yang saling menguntungkan."]].map(([Icon, t, d]) => {
              const I = Icon as typeof ShieldCheck;
              return (
                <li key={t as string} className="rounded-2xl border bg-card p-6 shadow-soft">
                  <I className="size-6 text-primary" />
                  <h3 className="mt-3 font-extrabold">{t as string}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d as string}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <div className="pt-16"><CtaBand /></div>
    </SiteLayout>
  );
}
