"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { TbBriefcase, TbPlus, TbSettings, TbTrash } from "react-icons/tb";
import { apiFetch } from "@/lib/api";

interface ServiceRow {
  id: string;
  slug: string;
  category: string;
  status: "draft" | "published";
  nav: string;
  updatedAt: string;
}

export function ServicesManager() {
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const roleSlug = pathname.split("/")[1];
  const domain = params.domain as string;
  const basePath = `/${roleSlug}/content/${domain}/services`;

  const [services, setServices] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await apiFetch<{ services: ServiceRow[] }>(`/content/services/admin/list?category=services`);
      setServices(data.services || []);
    } catch {
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm("Delete this service page?")) return;
    await apiFetch(`/content/services/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex h-16 items-center justify-between border-b px-6">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg border border-border bg-muted/40 flex items-center justify-center">
            <TbBriefcase className="w-4 h-4 text-muted-foreground" />
          </div>
          <div>
            <h1 className="text-base font-semibold leading-tight">Services</h1>
            <p className="text-xs text-muted-foreground">Service pages published to the Rhinon Labs website.</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href={`/${roleSlug}/content/${domain}/shared`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-card hover:bg-muted/50 text-xs font-medium transition-colors"
          >
            <TbSettings className="w-4 h-4" />
            Shared Data
          </Link>
          <Link
            href={`${basePath}/new`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
          >
            New Service
            <TbPlus className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="p-6 space-y-3 max-w-5xl w-full mx-auto">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-xl border border-border bg-card animate-pulse" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="py-12 text-center border border-border rounded-xl bg-card text-sm text-muted-foreground">
            No services yet. Click &quot;New Service&quot; to create one.
          </div>
        ) : (
          services.map((s) => (
            <div
              key={s.id}
              onClick={() => router.push(`${basePath}/${s.id}`)}
              className="flex items-center justify-between p-4 rounded-xl border border-border bg-card cursor-pointer hover:bg-muted/40 transition-colors group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="h-12 w-14 shrink-0 rounded-lg border border-border bg-muted flex items-center justify-center">
                  <TbBriefcase className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="font-medium text-sm truncate group-hover:text-primary transition-colors">
                    {s.nav}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${
                        s.status === "published"
                          ? "bg-emerald-50 dark:bg-emerald-400/10 text-emerald-600 dark:text-emerald-300 border-emerald-100 dark:border-emerald-400/20"
                          : "bg-amber-50 dark:bg-amber-400/10 text-amber-600 dark:text-amber-300 border-amber-100 dark:border-amber-400/20"
                      }`}
                    >
                      {s.status}
                    </span>
                    <span className="text-muted-foreground font-mono truncate">/{s.slug}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => handleDelete(e, s.id)}
                className="p-2 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                aria-label="Delete service"
              >
                <TbTrash className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
