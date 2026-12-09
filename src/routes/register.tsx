import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { toast } from "sonner";

import { SiteLayout, pageHead } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/data/products";

export const Route = createFileRoute("/register")({
  head: () => pageHead("Daftar Mitra — CV. ALFUTUHAAT", "Daftarkan usaha Anda sebagai mitra B2B CV. ALFUTUHAAT untuk pasokan telur, Indomie, dan kebutuhan usaha."),
  component: Register,
});

const selectClass = "h-9 w-full rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

function Register() {
  return (
    <SiteLayout>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_1.5fr] lg:py-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-foreground">Partner Registration</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Daftar sebagai mitra usaha</h1>
          <p className="mt-3 text-muted-foreground">Lengkapi data di samping. Tim kami akan menghubungi Anda untuk verifikasi dan penawaran harga.</p>
          <ul className="mt-6 space-y-2.5 text-sm font-semibold">
            {["Harga khusus mitra", "Pemesanan melalui portal", "Pengiriman terjadwal"].map((b) => (
              <li key={b} className="flex items-center gap-2.5"><span className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" /></span>{b}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">Sudah punya akun? <Link to="/login" className="font-bold text-primary hover:underline">Masuk</Link></p>
        </div>
        <form
          className="rounded-2xl border bg-card p-5 shadow-soft sm:p-7"
          onSubmit={(e) => {
            e.preventDefault();
            toast("Pendaftaran belum terkirim", { description: "Ini masih pratinjau desain — data belum disimpan atau dikirim." });
          }}
        >
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-primary">1 · Data usaha</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5"><Label htmlFor="r-biz">Nama usaha</Label><Input id="r-biz" required placeholder="Toko Sumber Rejeki" /></div>
            <div className="grid gap-1.5">
              <Label htmlFor="r-type">Jenis usaha</Label>
              <select id="r-type" className={selectClass} defaultValue="Toko grosir">
                {["Toko grosir", "Warung / retail", "Restoran / warmindo", "Katering", "Bakery / UMKM", "Lainnya"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="grid gap-1.5 sm:col-span-2"><Label htmlFor="r-addr">Alamat usaha</Label><Textarea id="r-addr" required rows={2} placeholder="Jalan, nomor, kecamatan, kota" /></div>
          </div>
          <h2 className="mt-7 text-sm font-extrabold uppercase tracking-wide text-primary">2 · Penanggung jawab</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5"><Label htmlFor="r-name">Nama lengkap</Label><Input id="r-name" required /></div>
            <div className="grid gap-1.5"><Label htmlFor="r-wa">Nomor WhatsApp</Label><Input id="r-wa" required inputMode="tel" placeholder="08xx-xxxx-xxxx" /></div>
            <div className="grid gap-1.5 sm:col-span-2"><Label htmlFor="r-email">Email</Label><Input id="r-email" type="email" placeholder="nama@usaha.com" /></div>
          </div>
          <h2 className="mt-7 text-sm font-extrabold uppercase tracking-wide text-primary">3 · Kebutuhan</h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <fieldset className="grid gap-2">
              <legend className="mb-1 text-sm font-medium">Produk yang dibutuhkan</legend>
              {categories.map((c) => (
                <label key={c} className="flex items-center gap-2.5 text-sm"><Checkbox defaultChecked={c !== "Sembako"} /> {c}</label>
              ))}
            </fieldset>
            <div className="grid content-start gap-1.5">
              <Label htmlFor="r-vol">Perkiraan belanja per bulan</Label>
              <select id="r-vol" className={selectClass} defaultValue="Rp 5–20 juta">
                {["< Rp 5 juta", "Rp 5–20 juta", "Rp 20–50 juta", "> Rp 50 juta"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <label className="mt-6 flex items-start gap-2.5 text-sm text-muted-foreground"><Checkbox required className="mt-0.5" /> Saya menyatakan data di atas benar dan bersedia dihubungi oleh tim CV. ALFUTUHAAT.</label>
          <Button type="submit" size="lg" className="mt-6 w-full bg-gradient-emerald">Kirim Pendaftaran</Button>
        </form>
      </section>
    </SiteLayout>
  );
}
