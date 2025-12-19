import { motion } from "framer-motion";

const propositions = [
  {
    title: "Kurumsal Paketler",
    description:
      "Çoklu departman lisansı, özelleştirilebilir eğitim yolculukları ve ROI odaklı raporlama panelleriyle kurum içi akademilere hazır.",
    metric: "5-1000",
    suffix: "kişi"
  },
  {
    title: "Partner Ekosistemi",
    description:
      "Eğitim danışmanları, teknoloji ajansları ve üniversiteler için beyaz etiketli marka seçenekleri ve gelir paylaşımı modeli.",
    metric: "%30",
    suffix: "gelir paylaşımı"
  },
  {
    title: "İçerik Mağazası",
    description:
      "Sektör spesifik senaryo paketleri, veri seti simülasyonları ve düzenli güncellenen öğrenme modülleri ile sürdürülebilir ürünleşme.",
    metric: "12+",
    suffix: "sektör"
  }
];

const channels = [
  {
    header: "Canlı Demo & Deneyim Kiti",
    caption:
      "3D paneli fiziksel workshop paketleriyle eşleştirerek etkinliklerde etkileyici sunumlar gerçekleştirin."
  },
  {
    header: "Performans Paneli API",
    caption:
      "Kurumsal LMS ve OKR araçlarına bağlanıp yetkinlik gelişimini otomatik olarak raporlayın."
  },
  {
    header: "Topluluk & Sertifikasyon",
    caption:
      "Mentorluk oturumları, rozet ve sertifikasyon sistemi ile kullanıcı bağlılığını artırın."
  }
];

export function ProductizationGrid() {
  return (
    <section id="productization" className="space-y-10">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">Ürünleşme</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">
            Pazarlanabilir bir öğrenme ekosistemi oluşturun.
          </h2>
        </div>
        <p className="max-w-2xl text-sm text-white/70">
          Somut AI Lab, teknik ekiplerden yönetim kademesine kadar herkesin yapay zekayı
          deneyimleyebileceği bir sahne sunar. Hazır paketleri markanıza uyarlayın, veriye
          dayalı ROI raporlarıyla satış döngüsünü hızlandırın.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {propositions.map((item) => (
          <motion.article
            key={item.title}
            whileHover={{ y: -6 }}
            className="glass-card flex flex-col gap-4 p-6"
          >
            <div className="text-4xl font-semibold text-primary">
              {item.metric}
              <span className="ml-1 text-base text-white/60">{item.suffix}</span>
            </div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="text-sm text-white/70">{item.description}</p>
          </motion.article>
        ))}
      </div>

      <div className="glass-card grid gap-6 p-8 lg:grid-cols-3">
        {channels.map((channel) => (
          <div key={channel.header} className="rounded-xl border border-white/5 bg-white/5 p-6">
            <h4 className="text-lg font-semibold text-white">{channel.header}</h4>
            <p className="mt-3 text-sm text-white/70">{channel.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
