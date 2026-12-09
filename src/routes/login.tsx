import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Lock, Mail } from "lucide-react";

import { Brand } from "@/components/dash/shells";
import { pageHead } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { roleList, type RoleId } from "@/data/roles";
import { company } from "@/lib/company";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/login")({
  head: () => pageHead("Masuk — CV. ALFUTUHAAT", "Masuk ke aplikasi CV. ALFUTUHAAT untuk staf internal dan mitra B2B."),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState<RoleId>("director");
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden bg-gradient-emerald text-primary-foreground lg:block">
        <div className="bg-grid-faint flex h-full flex-col justify-between p-10">
          <Brand tone="dark" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Satu platform</p>
            <h2 className="mt-3 max-w-md text-4xl font-extrabold leading-tight tracking-tight">Operasional distribusi dari gudang sampai ke tangan mitra.</h2>
            <p className="mt-4 max-w-md text-primary-foreground/75">{company.tagline}.</p>
          </div>
          <p className="text-xs text-primary-foreground/60">{company.address}</p>
        </div>
      </aside>
      <main className="flex flex-col justify-center px-4 py-8 sm:px-8">
        <div className="mx-auto w-full max-w-lg">
          <div className="mb-8 lg:hidden"><Brand /></div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Masuk ke akun Anda</h1>
          <p className="mt-1 text-sm text-muted-foreground">Pratinjau desain: pilih peran untuk membuka dashboard-nya. Autentikasi belum diaktifkan.</p>
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              void navigate({ to: "/app/$role/$view", params: { role, view: "overview" } });
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label htmlFor="email">Email</Label>
                <div className="relative"><Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input id="email" type="email" placeholder="nama@usaha.com" className="pl-9" /></div>
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="password">Kata sandi</Label>
                <div className="relative"><Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input id="password" type="password" placeholder="••••••••" className="pl-9" /></div>
              </div>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Masuk sebagai</legend>
              <div className="grid grid-cols-2 gap-2">
                {roleList.map((r) => (
                  <label key={r.id} className={cn("flex cursor-pointer items-center gap-2.5 rounded-xl border bg-card p-2.5 text-left", role === r.id ? "border-primary ring-2 ring-primary/20" : "hover:bg-accent")}>
                    <input type="radio" name="role" className="sr-only" checked={role === r.id} onChange={() => setRole(r.id)} />
                    <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", role === r.id ? "bg-gradient-emerald text-gold" : "bg-secondary text-primary")}><r.icon className="size-4" /></span>
                    <span className="min-w-0 leading-tight"><span className="block truncate text-[13px] font-bold">{r.name}</span><span className="block truncate text-[11px] text-muted-foreground">{r.app}</span></span>
                  </label>
                ))}
              </div>
            </fieldset>
            <Button type="submit" size="lg" className="w-full bg-gradient-emerald">Masuk <ArrowRight className="size-4" /></Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Belum menjadi mitra? <Link to="/register" className="font-bold text-primary hover:underline">Daftar sebagai mitra</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
