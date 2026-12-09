import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Menu, MessageCircle } from "lucide-react";

import { Brand } from "@/components/dash/shells";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { company } from "@/lib/company";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/partnerships", label: "Partnerships" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-card/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
          <Brand />
          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: true }} activeProps={{ className: "bg-secondary text-primary" }}
                className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex"><Link to="/login">Masuk</Link></Button>
            <Button asChild size="sm" className="hidden bg-gradient-emerald sm:inline-flex"><Link to="/register">Daftar Mitra</Link></Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Buka menu" className="lg:hidden"><Menu className="size-5" /></Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex w-[84vw] max-w-xs flex-col p-0">
                <SheetHeader className="border-b p-4 text-left"><SheetTitle>{company.name}</SheetTitle></SheetHeader>
                <nav className="flex-1 p-2">
                  {nav.map((n) => (
                    <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} activeProps={{ className: "bg-secondary text-primary" }}
                      className="block rounded-lg px-3 py-3 text-base font-semibold">
                      {n.label}
                    </Link>
                  ))}
                </nav>
                <div className="grid gap-2 border-t p-4">
                  <Button asChild variant="outline"><Link to="/login" onClick={() => setOpen(false)}>Masuk</Link></Button>
                  <Button asChild className="bg-gradient-emerald"><Link to="/register" onClick={() => setOpen(false)}>Daftar Mitra</Link></Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Brand tone="dark" />
            <p className="mt-4 max-w-sm text-sm text-ink-muted">{company.tagline} untuk toko, warung, restoran, katering, dan pelaku usaha di Bandung dan sekitarnya.</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold">Jelajahi</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {nav.map((n) => (
                <li key={n.to}><Link to={n.to} className="text-ink-foreground/80 hover:text-ink-foreground">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-gold">Kontak</p>
            <p className="mt-3 flex gap-2 text-ink-foreground/80"><MapPin className="mt-0.5 size-4 shrink-0 text-gold" />{company.address}</p>
            <a href={company.whatsappUrl} target="_blank" rel="noreferrer" className="mt-2 flex gap-2 text-ink-foreground/80 hover:text-ink-foreground">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-gold" />{company.contactName} · {company.whatsapp}
            </a>
          </div>
        </div>
        <div className="border-t border-ink-border">
          <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-ink-muted">© 2026 {company.name}. Seluruh hak cipta dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}

/** Shared page banner for inner corporate pages. */
export function PageBanner({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <section className="bg-gradient-emerald text-primary-foreground">
      <div className="bg-grid-faint">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/80">{desc}</p>
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-foreground">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
      {desc && <p className="mt-3 text-muted-foreground">{desc}</p>}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="overflow-hidden rounded-3xl bg-gradient-emerald text-primary-foreground shadow-lift">
        <div className="bg-grid-faint flex flex-wrap items-center justify-between gap-6 p-7 sm:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Siap menjadi mitra {company.short}?</h2>
            <p className="mt-2 text-primary-foreground/80">Daftarkan usaha Anda atau hubungi kami langsung melalui WhatsApp untuk daftar harga terbaru.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90"><Link to="/register">Daftar Mitra <ArrowRight className="size-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href={company.whatsappUrl} target="_blank" rel="noreferrer">Hubungi Kami</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export const pageHead = (title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ],
});
