"use client";
import KatalogMenu from "@/components/KatalogMenu";
import { useLang } from "@/components/LanguageProvider";

export default function Page() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-extrabold tracking-tight mb-4 text-zinc-900">{t.catalog}</h1>
      <KatalogMenu />
    </div>
  );
}