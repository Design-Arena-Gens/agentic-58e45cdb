import type { CurriculumModule } from "@/lib/modules";
import { motion } from "framer-motion";
import { SparkleIcon } from "./icons/SparkleIcon";

type ModulePanelProps = {
  module: CurriculumModule;
};

export function ModulePanel({ module }: ModulePanelProps) {
  return (
    <motion.aside
      key={module.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="glass-card panel-gradient flex max-h-[620px] flex-col gap-6 p-8"
    >
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">Modül</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">{module.title}</h2>
        <p className="mt-3 text-base text-white/80">{module.focus}</p>
      </div>

      <div className="flex flex-wrap gap-3 text-sm text-white/80">
        <Badge icon="⏱" label="Süre" value={module.duration} />
        <Badge icon="🧭" label="Seviye" value={module.difficulty} />
        <Badge icon="🧠" label="Odak" value={`${module.outcomes.length} yetkinlik`} />
      </div>

      <section>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
          Kazanımlar
        </h3>
        <ul className="space-y-2 text-sm text-white/80">
          {module.outcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-2">
              <SparkleIcon className="mt-[3px] h-4 w-4 text-primary" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
          Somut Egzersizler
        </h3>
        <div className="space-y-3 text-sm text-white/80">
          {module.exercises.map((exercise) => (
            <p key={exercise} className="rounded-xl bg-white/5 p-3">
              {exercise}
            </p>
          ))}
        </div>
      </section>
    </motion.aside>
  );
}

type BadgeProps = {
  icon: string;
  label: string;
  value: string;
};

function Badge({ icon, label, value }: BadgeProps) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5">
      <span className="text-base">{icon}</span>
      <div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">{label}</p>
        <p className="text-sm text-white">{value}</p>
      </div>
    </div>
  );
}
