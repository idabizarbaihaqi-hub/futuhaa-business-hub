import { useMemo, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PREVIEW_NOTE } from "@/lib/company";
import { cn } from "@/lib/utils";
import type { ModuleData } from "@/data/modules";

export const previewAction = (label?: string) =>
  toast(label ?? "Aksi pratinjau", { description: PREVIEW_NOTE });

/* ───────── Status badge ───────── */
type Tone = "success" | "warning" | "danger" | "info" | "neutral";
const toneWords: Record<Exclude<Tone, "neutral">, string[]> = {
  success: ["Lunas", "Selesai", "Aktif", "Terkirim", "Disetujui", "Cocok", "Tercapai", "Berhasil", "Normal", "Siap", "Diterima", "Naik", "INFO"],
  warning: ["Menunggu", "Proses", "Jatuh Tempo", "Menipis", "Dijadwalkan", "Dikemas", "Ditinjau", "Draft", "Beta", "WARN", "Sedang"],
  danger: ["Terlambat", "Gagal", "Ditolak", "Kritis", "Nonaktif", "Selisih", "Turun", "ERROR", "Tinggi", "Habis"],
  info: ["Dalam Perjalanan", "Rendah"],
};
const toneClass: Record<Tone, string> = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
  neutral: "bg-muted text-muted-foreground",
};
export const toneOf = (value: string): Tone | null => {
  for (const tone of ["success", "warning", "danger", "info"] as const) {
    if (toneWords[tone].includes(value)) return tone;
  }
  return null;
};
export function StatusBadge({ value, tone }: { value: string; tone?: Tone }) {
  const t = tone ?? toneOf(value) ?? "neutral";
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold", toneClass[t])}>
      <span className="size-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}

/* ───────── Layout primitives ───────── */
export function Panel({
  title, hint, action, children, className, flush,
}: {
  title?: string; hint?: string; action?: ReactNode; children: ReactNode; className?: string; flush?: boolean;
}) {
  return (
    <section className={cn("min-w-0 rounded-xl border bg-card shadow-soft", className)}>
      {title && (
        <header className="flex items-center justify-between gap-3 border-b px-4 py-3">
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold">{title}</h2>
            {hint && <p className="truncate text-xs text-muted-foreground">{hint}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={flush ? "" : "p-4"}>{children}</div>
    </section>
  );
}

/** Compact KPI strip: one bordered band divided into cells instead of stacked big cards. */
export function StatStrip({ stats, className }: { stats: ModuleData["stats"]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 overflow-hidden rounded-xl border bg-card shadow-soft lg:grid-cols-4", className)}>
      {stats.map(([label, value, note], i) => (
        <div key={label} className={cn("min-w-0 border-border px-4 py-3", i % 2 === 1 && "border-l", i > 1 && "border-t lg:border-t-0", i > 0 && "lg:border-l")}>
          <p className="truncate text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="mt-0.5 truncate text-lg font-bold tracking-tight">{value}</p>
          {note && <p className="truncate text-[11px] text-muted-foreground">{note}</p>}
        </div>
      ))}
    </div>
  );
}

export function PageHead({ title, desc, action }: { title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h1>
        {desc && <p className="mt-0.5 max-w-2xl text-sm text-muted-foreground">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

export function Meter({ value, tone = "primary", className }: { value: number; tone?: "primary" | "gold" | "danger" | "warning"; className?: string }) {
  const bar = { primary: "bg-primary", gold: "bg-gold", danger: "bg-danger", warning: "bg-warning" }[tone];
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}>
      <div className={cn("h-full rounded-full", bar)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

/* ───────── Responsive table: real table on desktop, stacked cards on phones ───────── */
export function DataTable({ cols, rows }: { cols: string[]; rows: string[][] }) {
  if (rows.length === 0) {
    return <p className="px-4 py-8 text-center text-sm text-muted-foreground">Tidak ada data yang cocok.</p>;
  }
  const cell = (v: string) => (toneOf(v) ? <StatusBadge value={v} /> : v);
  return (
    <>
      <div className="hidden md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/60 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {cols.map((c) => (
                <th key={c} className="px-4 py-2.5 font-semibold">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b last:border-0 hover:bg-accent/40">
                {r.map((v, j) => (
                  <td key={j} className={cn("px-4 py-2.5 align-middle", j === 0 && "font-semibold")}>{cell(v)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="divide-y md:hidden">
        {rows.map((r, i) => {
          const last = r[r.length - 1] ?? "";
          const hasStatus = toneOf(last) !== null;
          const middle = r.slice(1, hasStatus ? -1 : undefined);
          return (
            <li key={i} className="px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <p className="min-w-0 break-words text-sm font-semibold">{r[0]}</p>
                {hasStatus && <StatusBadge value={last} />}
              </div>
              <dl className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                {middle.map((v, j) => (
                  <div key={j} className="min-w-0">
                    <dt className="text-muted-foreground">{cols[j + 1]}</dt>
                    <dd className="break-words font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/* ───────── Generic module screen driven by sample data ───────── */
export function ModuleView({ title, data }: { title: string; data: ModuleData }) {
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? data.rows.filter((r) => r.some((v) => v.toLowerCase().includes(s))) : data.rows;
  }, [q, data.rows]);
  return (
    <div className="space-y-4">
      <PageHead
        title={title}
        desc={data.desc}
        action={data.action && <Button size="sm" onClick={() => previewAction(data.action)}>{data.action}</Button>}
      />
      <StatStrip stats={data.stats} />
      <Panel
        flush
        title={`Daftar ${title}`}
        hint={`${rows.length} dari ${data.rows.length} baris · data contoh`}
        action={
          <div className="relative w-36 shrink-0 sm:w-56">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari…" aria-label={`Cari di ${title}`} className="h-8 pl-8 text-sm" />
          </div>
        }
      >
        <DataTable cols={data.cols} rows={rows} />
      </Panel>
    </div>
  );
}

/* ───────── Lightweight SVG charts (no runtime chart dependency) ───────── */
export function AreaChart({ series, labels, height = 180 }: { series: { name: string; data: number[]; tone: "primary" | "gold" }[]; labels: string[]; height?: number }) {
  const max = Math.max(...series.flatMap((s) => s.data)) * 1.1;
  const W = 600;
  const H = 200;
  const pts = (d: number[]) => d.map((v, i) => [(i / (d.length - 1)) * W, H - (v / max) * H] as const);
  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-1.5">
            <span className={cn("size-2 rounded-full", s.tone === "primary" ? "bg-primary" : "bg-gold")} />
            {s.name}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full" style={{ height }} role="img" aria-label={series.map((s) => s.name).join(" dan ")}>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="var(--border)" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        ))}
        {series.map((s) => {
          const p = pts(s.data);
          const line = p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
          const color = s.tone === "primary" ? "var(--primary)" : "var(--gold)";
          return (
            <g key={s.name}>
              {s.tone === "primary" && <path d={`${line} L${W},${H} L0,${H} Z`} fill={color} opacity="0.1" />}
              <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </g>
          );
        })}
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

export function BarPairs({ data, height = 150, names }: { data: { label: string; a: number; b: number }[]; height?: number; names: [string, string] }) {
  const max = Math.max(...data.flatMap((d) => [d.a, d.b]));
  return (
    <div>
      <div className="mb-2 flex gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-primary" />{names[0]}</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-gold" />{names[1]}</span>
      </div>
      <div className="flex items-end gap-2 sm:gap-4" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="flex h-full min-w-0 flex-1 flex-col justify-end">
            <div className="flex flex-1 items-end justify-center gap-1">
              <div className="w-1/2 max-w-6 rounded-t bg-primary" style={{ height: `${(d.a / max) * 100}%` }} />
              <div className="w-1/2 max-w-6 rounded-t bg-gold" style={{ height: `${(d.b / max) * 100}%` }} />
            </div>
            <p className="mt-1.5 truncate text-center text-[10px] text-muted-foreground">{d.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Ring({ value, size = 96, children }: { value: number; size?: number; children?: ReactNode }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="9" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--gold)" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}
