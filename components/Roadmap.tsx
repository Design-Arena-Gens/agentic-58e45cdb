import { motion } from "framer-motion";

const phases = [
  {
    stage: "01",
    title: "Keşif & Ölçümleme",
    focus:
      "Mevcut ekip yetkinlik haritasını çıkarın, öğrenme hedeflerini belirleyin ve KPI setini tanımlayın.",
    outputs: ["Yetkinlik analizi", "Başlangıç benchmark raporu", "Senaryo öneri seti"]
  },
  {
    stage: "02",
    title: "Deneyim Tasarımı",
    focus:
      "3D metaforlar, dokunsal görevler ve hikaye akışını markanıza uyarlayarak etkileşimli paneli yapılandırın.",
    outputs: ["Özel modül konfigürasyonu", "Etkileşim storyboard'u", "UX prototip oturumu"]
  },
  {
    stage: "03",
    title: "Pilot & Ölçekleme",
    focus:
      "Pilot katılımcılarla canlı testler yapın, öğrenme metriklerini izleyin ve satış döngüsü için referans vaka oluşturun.",
    outputs: ["Performans raporu", "Paket fiyatlandırma modeli", "Satış kiti"]
  }
];

export function Roadmap() {
  return (
    <section className="space-y-10">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-white/50">Yol Haritası</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Somuttan pazara üç adım.</h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {phases.map((phase, index) => (
          <motion.div
            key={phase.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
            className="glass-card flex flex-col gap-5 p-6"
          >
            <span className="text-sm uppercase tracking-[0.4em] text-primary/70">
              {phase.stage}
            </span>
            <h3 className="text-xl font-semibold text-white">{phase.title}</h3>
            <p className="text-sm text-white/70">{phase.focus}</p>
            <ul className="space-y-2 text-sm text-white/75">
              {phase.outputs.map((output) => (
                <li key={output} className="rounded-lg border border-white/5 bg-white/5 px-3 py-2">
                  {output}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
