import type { ComponentType } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";

import { CartProvider, useCart } from "@/components/dash/cart";
import { DeveloperOverview, DirectorOverview, SupervisorOverview, WarehouseOverview } from "@/components/dash/overviews-a";
import { CourierOverview, FinanceOverview, PortalCart, PortalCatalog, QuickOrder, SalesOverview } from "@/components/dash/overviews-b";
import {
  CourierShell, DeveloperShell, DirectorShell, FinanceShell, PortalShell, SalesShell, SupervisorShell, WarehouseShell,
  type ShellProps,
} from "@/components/dash/shells";
import { ModuleView } from "@/components/dash/ui";
import { modules } from "@/data/modules";
import { isRoleId, roles, type Role, type RoleId } from "@/data/roles";

const find = (roleId: string, view: string) => {
  if (!isRoleId(roleId)) return null;
  const role = roles[roleId];
  const item = role.nav.find((x) => x.id === view);
  return item ? { role, item } : null;
};

export const Route = createFileRoute("/app/$role/$view")({
  loader: ({ params }) => {
    if (!find(params.role, params.view)) throw notFound();
    return null;
  },
  head: ({ params }) => {
    const hit = find(params.role, params.view);
    const title = hit ? `${hit.item.label} · ${hit.role.app} — CV. ALFUTUHAAT` : "Tidak tersedia — CV. ALFUTUHAAT";
    const description = hit ? `${hit.role.name}: ${hit.role.desc}` : "Halaman tidak tersedia.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: DashboardPage,
});

const shells: Record<RoleId, ComponentType<ShellProps>> = {
  developer: DeveloperShell, director: DirectorShell, supervisor: SupervisorShell, warehouse: WarehouseShell,
  sales: SalesShell, finance: FinanceShell, courier: CourierShell, portal: PortalShell,
};

// Hand-built screens. Every other nav item renders ModuleView from src/data/modules.ts.
const custom: Record<string, ComponentType> = {
  "developer/overview": DeveloperOverview,
  "director/overview": DirectorOverview,
  "supervisor/overview": SupervisorOverview,
  "warehouse/overview": WarehouseOverview,
  "sales/overview": SalesOverview,
  "finance/overview": FinanceOverview,
  "courier/overview": CourierOverview,
  "portal/overview": PortalCatalog,
  "portal/cart": PortalCart,
};

function Content({ role, view }: { role: Role; view: string }) {
  const key = `${role.id}/${view}`;
  const Custom = custom[key];
  const data = modules[key];
  const title = role.nav.find((x) => x.id === view)?.label ?? role.app;
  if (Custom) return <Custom />;
  if (!data) return null;
  if (key === "sales/order") {
    return (
      <div className="grid gap-4 xl:grid-cols-[24rem_1fr] xl:items-start">
        <QuickOrder />
        <ModuleView key={key} title={title} data={data} />
      </div>
    );
  }
  return <ModuleView key={key} title={title} data={data} />;
}

function PortalFrame({ role, view }: { role: Role; view: string }) {
  const cart = useCart();
  return (
    <PortalShell role={role} view={view} cartCount={cart.lines.length}>
      <Content role={role} view={view} />
    </PortalShell>
  );
}

function DashboardPage() {
  const params = Route.useParams();
  const hit = find(params.role, params.view);
  if (!hit) return null;
  const { role } = hit;
  if (role.id === "portal") {
    return (
      <CartProvider initial={{ "TLR-A": 10, "IDM-GRG": 20 }}>
        <PortalFrame role={role} view={params.view} />
      </CartProvider>
    );
  }
  const Shell = shells[role.id];
  return (
    <Shell role={role} view={params.view}>
      <Content role={role} view={params.view} />
    </Shell>
  );
}
