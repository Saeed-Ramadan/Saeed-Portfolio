import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

interface CaseStudySummaryProps {
  /** Key under `caseStudy.<projectId>` in i18n. Renders nothing if no copy exists. */
  projectId: string;
}

const BLOCKS = [
  { key: "challenge", icon: "bx-target-lock" },
  { key: "role", icon: "bx-user-check" },
  { key: "decisions", icon: "bx-git-branch" },
  { key: "result", icon: "bx-line-chart" },
] as const;

// RATIONALE: A short, scannable "Challenge → My role → Key decisions → Result" block.
// Recruiters and tech leads read this in 20 seconds and understand what I actually did on the project.
export const CaseStudySummary: React.FC<CaseStudySummaryProps> = ({ projectId }) => {
  const { t, i18n } = useTranslation();
  const base = `caseStudy.${projectId}`;

  if (!i18n.exists(`${base}.challenge`)) return null;

  return (
    <section className="mb-16" aria-labelledby={`case-study-${projectId}`}>
      <h2
        id={`case-study-${projectId}`}
        className="text-xl sm:text-2xl font-bold text-title mb-6"
      >
        {t("caseStudy.heading")}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BLOCKS.map((block, idx) => (
          <motion.div
            key={block.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.02] p-5"
          >
            <div className="flex items-center gap-2 mb-2">
              <i className={`bx ${block.icon} text-lg text-indigo-500`} />
              <h3 className="text-sm font-bold uppercase tracking-wider text-textLight">
                {t(`caseStudy.labels.${block.key}`)}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-text leading-relaxed">
              {t(`${base}.${block.key}`)}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudySummary;
