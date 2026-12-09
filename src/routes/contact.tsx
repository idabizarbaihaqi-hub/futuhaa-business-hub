import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, User } from "lucide-react";
import { toast } from "sonner";

import { PageBanner, SiteLayout, pageHead } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { company } from "@/lib/company";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Kontak — CV. ALFUTUHAAT", `Hubungi CV. ALFUTUHAAT: ${company.address}. WhatsApp ${company.whatsapp} (${company.contactName}).`),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <PageBanner eyebrow="Kontak" title="Hubungi kami" desc="Tim kami siap membantu kebutuhan pasokan usaha Anda. Cara tercepat adalah melalui WhatsApp." />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          <a href={company.whatsappUrl} target="_blank" rel="noreferrer" className="block rounded-2xl bg-gradient-emerald p-6 text-primary-foreground shadow-lift">
            <MessageCircle className="size-6 text-gold" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground/70">WhatsApp</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight">{company.whatsapp}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-primary-foreground/80"><User className="size-4" />{company.contactName}</p>
          </a>
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <MapPin className="size-6 text-primary" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Alamat</p>
            <p className="mt-1 font-bold">{company.address}</p>
            <Button asChild variant="outline" size="sm" className="mt-4"><a href={company.mapsUrl} target="_blank" rel="noreferrer">Buka di Google Maps</a></Button>
          </div>
        </div>
        <form
          className="rounded-2xl border bg-card p-6 shadow-soft"
          onSubmit={(e) => {
            e.preventDefault();
            toast("Formulir belum terkirim", { description: "Ini masih pratinjau desain. Untuk saat ini, silakan hubungi kami melalui WhatsApp." });
          }}
        >
          <h2 className="text-lg font-extrabold">Kirim pesan</h2>
          <p className="mt-1 text-sm text-muted-foreground">Ceritakan kebutuhan usaha Anda.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5"><Label htmlFor="c-name">Nama</Label><Input id="c-name" required placeholder="Nama lengkap" /></div>
            <div className="grid gap-1.5"><Label htmlFor="c-biz">Nama usaha</Label><Input id="c-biz" placeholder="Toko / warung / restoran" /></div>
            <div className="grid gap-1.5 sm:col-span-2"><Label htmlFor="c-wa">Nomor WhatsApp</Label><Input id="c-wa" required inputMode="tel" placeholder="08xx-xxxx-xxxx" /></div>
            <div className="grid gap-1.5 sm:col-span-2"><Label htmlFor="c-msg">Pesan</Label><Textarea id="c-msg" required rows={5} placeholder="Produk dan jumlah yang dibutuhkan…" /></div>
          </div>
          <Button type="submit" className="mt-5 w-full bg-gradient-emerald sm:w-auto">Kirim Pesan</Button>
        </form>
      </section>
    </SiteLayout>
  );
}
