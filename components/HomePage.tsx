/* eslint-disable jsx-a11y/anchor-is-valid */
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { modules } from "@/lib/modules";
import { useModuleStore } from "@/lib/store";
import { LearningCanvas } from "./LearningCanvas";
import { ModulePanel } from "./ModulePanel";
import { ProductizationGrid } from "./ProductizationGrid";
import { Roadmap } from "./Roadmap";

export function HomePage() {
  const selectedId = useModuleStore((state) => state.selectedId);
  const setSelectedId = useModuleStore((state) => state.setSelectedId);
  const selectedModule = modules.find((module) => module.id === selectedId) ?? modules[0];

  return (
    <div className="mx-auto max-w-7xl px-6 pb-32 pt-16">
      <header className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Somutlaştırılmış Yapay Zeka Eğitimi
          </span>
          <h1 className="text-5xl font-semibold leading-tight text-white lg:text-6xl">
            Yapay zekayı elinizle dokunuyormuş gibi deneyimleyin.
          </h1>
          <p className="max-w-xl text-lg text-white/75">
            Somut AI Lab, karmaşık yapay zeka kavramlarını 3D etkileşimlerle gerçek hayata
            taşıyan ürünleştirilebilir bir eğitim paneli sunar. Organizasyonunuz için özel
            yolculuklar tasarlayın, yetkinlik kazanımını ölçün ve pazara hızla sunun.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#platform"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-surface hover:bg-primary/90 transition"
            >
              Platformu keşfet
            </Link>
            <Link
              href="#productization"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 hover:border-white/40 transition"
            >
              Ürünleştirme rehberi
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          className="glass-card panel-gradient space-y-6 p-8"
        >
          <h2 className="text-2xl font-semibold text-white">Deneyim Spektrumu</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatBlock label="Duyusal öğrenme modülü" value="9" />
            <StatBlock label="Canlı demo senaryosu" value="18" />
            <StatBlock label="Ölçülebilir metrik" value="24" />
          </div>
          <p className="text-sm text-white/70">
            Paneliniz; veri, model ve ürün döngüsünü fiziksel metaforlar, haptik görevler ve
            hikayeleştirme ile birleştirerek soyut kavramları kalıcı öğrenmeye dönüştürür.
          </p>
          <div className="grid gap-3 text-sm text-white/80">
            <Benefit text="Kurumsal AI akademilerine entegre edilebilir modüler yapı" />
            <Benefit text="Gerçek zamanlı öğrenme analitiği ve yetkinlik ölçümü" />
            <Benefit text="Vercel ve WebGL üzerinde ölçeklenebilir dağıtım" />
          </div>
        </motion.div>
      </header>

      <main className="mt-24 space-y-24">
        <section id="platform" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <ModulePanel module={selectedModule} />
          <LearningCanvas modules={modules} selectedId={selectedId} onSelect={setSelectedId} />
        </section>

        <ProductizationGrid />
        <Roadmap />
      </main>
    </div>
  );
}

type StatBlockProps = {
  label: string;
  value: string;
};

function StatBlock({ label, value }: StatBlockProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
      <p className="text-3xl font-semibold text-primary">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/50">{label}</p>
    </div>
  );
}

type BenefitProps = {
  text: string;
};

function Benefit({ text }: BenefitProps) {
  return <p className="flex items-center gap-2">{text}</p>;
}
