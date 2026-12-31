"use client";
import KatalogMenu from "@/components/KatalogMenu";
import { useLang } from "@/components/LanguageProvider";

export default function Page() {
  const { t } = useLang();
  return (
    <div>
      <h1 className="text-2xl font-black mb-4 text-zinc-900">{t.catalog}</h1>
      <KatalogMenu />
    </div>
  );
}