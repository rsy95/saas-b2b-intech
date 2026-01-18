"use client";

import { useMemo, useState } from "react";
import { usePostHog } from "@/components/analytics/PostHogProvider";
import { useI18n } from "@/i18n/I18nProvider";

type Asset = {
  id: string;
  name: string;
  category: string;
  location: string;
  status: "active" | "maintenance" | "retired";
};

const DEFAULT_ASSETS: Asset[] = [
  { id: "A-1001", name: "Forklift #2", category: "Equipment", location: "Lyon", status: "active" },
  { id: "A-1002", name: "MacBook Pro 14", category: "IT", location: "Paris", status: "maintenance" },
  { id: "A-1003", name: "HVAC Unit 3F", category: "Facilities", location: "Paris", status: "active" },
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-700">
      {children}
    </span>
  );
}

export default function AssetsPage() {
  const { t } = useI18n();
  const { client } = usePostHog();

  const [assets, setAssets] = useState<Asset[]>(DEFAULT_ASSETS);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState<Asset["status"]>("active");

  const stats = useMemo(() => {
    const byStatus = assets.reduce(
      (acc, a) => {
        acc[a.status] += 1;
        return acc;
      },
      { active: 0, maintenance: 0, retired: 0 }
    );
    return { total: assets.length, ...byStatus };
  }, [assets]);

  return (
    <div className="grid gap-8">
      <div>
        <div className="text-2xl font-extrabold tracking-tight text-zinc-950">
          {t("assets.title")}
        </div>
        <div className="mt-1 text-sm text-zinc-600">{t("assets.subtitle")}</div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Pill>Total: {stats.total}</Pill>
          <Pill>Active: {stats.active}</Pill>
          <Pill>Maintenance: {stats.maintenance}</Pill>
          <Pill>Retired: {stats.retired}</Pill>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="text-sm font-bold text-zinc-900">{t("assets.new")}</div>
        <form
          className="mt-4 grid gap-3 md:grid-cols-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;

            const newAsset: Asset = {
              id: `A-${Math.floor(1000 + Math.random() * 9000)}`,
              name: name.trim(),
              category: category.trim() || "General",
              location: location.trim() || "—",
              status,
            };
            setAssets((prev) => [newAsset, ...prev]);
            setName("");
            setCategory("");
            setLocation("");
            setStatus("active");
            client?.capture("asset_created", {
              asset_id: newAsset.id,
              category: newAsset.category,
              location: newAsset.location,
              status: newAsset.status,
            });
          }}
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("assets.name")}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 md:col-span-2"
          />
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder={t("assets.category")}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
          />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={t("assets.location")}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
          />
          <div className="flex gap-2 md:col-span-1">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Asset["status"])}
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-400"
            >
              <option value="active">active</option>
              <option value="maintenance">maintenance</option>
              <option value="retired">retired</option>
            </select>
          </div>

          <div className="md:col-span-5">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              {t("assets.add")}
            </button>
          </div>
        </form>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="grid grid-cols-12 gap-2 border-b border-zinc-200 bg-zinc-50 px-5 py-3 text-xs font-bold text-zinc-600">
          <div className="col-span-2">ID</div>
          <div className="col-span-4">{t("assets.name")}</div>
          <div className="col-span-2">{t("assets.category")}</div>
          <div className="col-span-2">{t("assets.location")}</div>
          <div className="col-span-2">{t("assets.status")}</div>
        </div>
        <div className="divide-y divide-zinc-200">
          {assets.map((a) => (
            <div key={a.id} className="grid grid-cols-12 gap-2 px-5 py-3 text-sm">
              <div className="col-span-2 font-semibold text-zinc-900">{a.id}</div>
              <div className="col-span-4 text-zinc-900">{a.name}</div>
              <div className="col-span-2 text-zinc-700">{a.category}</div>
              <div className="col-span-2 text-zinc-700">{a.location}</div>
              <div className="col-span-2 text-zinc-700">{a.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

