"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { TbBuilding, TbPlus, TbSettings, TbTrash } from "react-icons/tb";
import { apiFetch } from "@/lib/api";

interface IndustryRow {
  id: string;
  slug: string;
  status: "draft" | "published";
  nav: string;
  updatedAt: string;
}

export function IndustriesManager() {
  const pathname = usePathname();
  const params = useParams();
  const roleSlug = pathname.split("/")[1];
  const domain = params.domain as string;
  const basePath = `/${roleSlug}/content/${domain}/industries`;
  const sharedPath = `/${roleSlug}/content/${domain}/services/shared`;

  const [industries, setIndustries] = useState<IndustryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const load = async () => {
    setLoading(true);
    setErr("");
    try {
      const data = await apiFetch<{ industries: IndustryRow[] }>("/content/industries/admin/list");
      setIndustries(data.industries || []);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Failed to load industries");
      setIndustries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this industry page?")) return;
    await apiFetch(`/content/industries/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Industries Pages</h1>
          <p className="text-sm text-muted-foreground">
            Manage Industry pages under <code>/[slug]</code> &amp; <code>/industries/[slug]</code>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={sharedPath}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium hover:bg-muted"
          >
            <TbSettings className="w-4 h-4" />
            Shared Data
          </Link>
          <Link
            href={`${basePath}/new`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
          >
            <TbPlus className="w-4 h-4" />
            New Industry Page
          </Link>
        </div>
      </div>

      {err && <p className="text-sm text-red-600 border border-red-200 bg-red-50 rounded-lg px-4 py-2">{err}</p>}
      {loading ? (
        <div className="py-12 text-center text-sm text-muted-foreground">Loading industries...</div>
      ) : industries.length === 0 ? (
        <div className="py-12 text-center border rounded-xl text-sm text-muted-foreground">
          No industry pages found. Click &quot;New Industry Page&quot; to create one.
        </div>
      ) : (
        <div className="space-y-3">
          {industries.map((s) => (
            <div
              key={s.id}
              className="group flex items-center justify-between gap-4 p-4 rounded-xl border bg-card hover:border-primary/40 transition-colors"
            >
              <Link href={`${basePath}/${s.id}`} className="flex items-center gap-4 flex-1 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center text-muted-foreground shrink-0">
                  <TbBuilding className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm group-hover:text-primary transition-colors truncate">
                    {s.nav}
                  </div>
                  <div className="flex items-center gap-2.5 mt-1">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        s.status === "published"
                          ? "bg-emerald-500/15 text-emerald-500"
                          : "bg-amber-500/15 text-amber-500"
                      }`}
                    >
                      {s.status}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground truncate">
                      /{s.slug}
                    </span>
                  </div>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => handleDelete(s.id)}
                aria-label="Delete industry"
                className="opacity-0 group-hover:opacity-100 p-2 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-all"
              >
                <TbTrash className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
