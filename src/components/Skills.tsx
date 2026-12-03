import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import SectionTitle from "./common/SectionTitle";
import { skillsCategories } from "../data/skillsData";

// RATIONALE: Every category visible at once as a compact row (label + chips). No tabs to click,
// no filler labels: a recruiter scans the whole stack in a few seconds on any screen size.
// Keep real brand colours (hex) for actual logos; generic concept icons stay neutral so the grid isn't a rainbow.
const iconTone = (colorClass?: string) =>
  colorClass && (colorClass.startsWith("text-[#") || colorClass.includes("slate-900"))
    ? colorClass
    : "text-textLight";

const Skills: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 relative overflow-hidden bg-body" id="skills">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <SectionTitle
          badge={t("skills.badge")}
          title={t("skills.title")}
          subtitle={t("skills.subtitle")}
        />

        <div className="divide-y divide-slate-200/80 dark:divide-white/[0.08] border-y border-slate-200/80 dark:border-white/[0.08]">
          {skillsCategories.map((category, idx) => (
            <motion.div
              key={category.titleKey}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6"
            >
              <div className="md:col-span-4">
                <h3 className="text-base font-bold text-title">
                  {t(category.titleKey)}
                </h3>
                <p className="text-sm text-textLight mt-1 leading-relaxed">
                  {t(category.subtitleKey)}
                </p>
              </div>

              <ul className="md:col-span-8 flex flex-wrap content-start gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.03] text-sm font-medium text-title"
                  >
                    <i
                      className={`bx ${skill.icon || "bx-code-alt"} text-lg ${iconTone(skill.colorClass)}`}
                      aria-hidden="true"
                    />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
