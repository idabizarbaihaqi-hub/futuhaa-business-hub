import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { CtaBand, PageBanner, SiteLayout, pageHead } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { categories, products, type Category } from "@/data/products";
import { company } from "@/lib/company";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products")({
  head: () => pageHead("Produk — CV. ALFUTUHAAT", "Telur ayam, Indomie berbagai varian, dan kebutuhan usaha seperti minyak, beras, gula, dan tepung dari CV. ALFUTUHAAT."),
  component: Products,
});

function Products() {
  const [cat, setCat] = useState<Category | "Semua">("Semua");
  const list = products.filter((p) => cat === "Semua" || p.category === cat);
  return (
    <SiteLayout>
      <PageBanner eyebrow="Produk" title="Telur, Indomie, dan kebutuhan usaha" desc="Pilih kategori untuk melihat produk yang kami sediakan. Hubungi kami untuk harga dan ketersediaan terbaru." />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {(["Semua", ...categories] as const).map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold", c === cat ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground")}>{c}</button>
          ))}
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft">
              <div className="grid h-28 place-items-center bg-secondary"><p.icon className="size-11 text-primary/70" strokeWidth={1.25} /></div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-gold-foreground">{p.category}</p>
                <h2 className="mt-1 text-sm font-bold leading-snug">{p.name}</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">{p.unit}</p>
                <div className="flex-1" />
                <Button asChild size="sm" variant="outline" className="mt-4 w-full gap-1.5">
                  <a href={`${company.whatsappUrl}?text=${encodeURIComponent(`Halo, saya ingin menanyakan harga ${p.name} (${p.unit}).`)}`} target="_blank" rel="noreferrer">
                    <MessageCircle className="size-3.5" /> Tanya Harga
                  </a>
                </Button>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted-foreground">Daftar produk di atas adalah contoh tampilan katalog dan dapat disesuaikan dengan ketersediaan sebenarnya.</p>
      </section>
      <CtaBand />
    </SiteLayout>
  );
}
