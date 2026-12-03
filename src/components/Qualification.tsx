import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import SectionTitle from "./common/SectionTitle";
import SpotlightCard from "./common/SpotlightCard";
import { APPLE_EASE } from "../utils/motion";

interface ExperienceItem {
  id: string;
  category: "work" | "teaching";
  titleKey: string;
  companyKey: string;
  dateKey: string;
  locationKey: string;
  bullets: string[];
  techTags: string[];
  isCurrent?: boolean;
  highlightBadgeKey?: string;
}

// RATIONALE: Qualification component highlighting real commercial experience (The 4th Pyramid: Bynona & Propix8) and academic training roles.
// Uses Apple-style spring curves for calm and elegant timeline item transitions.
const Qualification: React.FC = () => {
  const { t } = useTranslation();
  // Cards start compact (2 bullets, 5 tags) so the timeline scans fast, especially on mobile.
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const PREVIEW_BULLETS = 2;
  const PREVIEW_TAGS = 5;
  const toggleExpanded = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const experiences: ExperienceItem[] = [
    {
      id: "pyramid",
      category: "work",
      titleKey: "qualification.roles.pyramid.title",
      companyKey: "qualification.roles.pyramid.company",
      dateKey: "qualification.roles.pyramid.date",
      locationKey: "qualification.roles.pyramid.location",
      bullets: [
        t("qualification.roles.pyramid.bullet1"),
        t("qualification.roles.pyramid.bullet2"),
        t("qualification.roles.pyramid.bullet3"),
        t("qualification.roles.pyramid.bullet4"),
      ],
      techTags: [
        "React 19",
        "Zustand",
        "React Query v5",
        "Tailwind CSS v4",
        "Firebase FCM",
        "Laravel Echo",
        "Google Maps",
        "Axios",
      ],
      isCurrent: true,
    },
    {
      id: "modernDigital",
      category: "work",
      titleKey: "qualification.roles.modernDigital.title",
      companyKey: "qualification.roles.modernDigital.company",
      dateKey: "qualification.roles.modernDigital.date",
      locationKey: "qualification.roles.modernDigital.location",
      bullets: [
        t("qualification.roles.modernDigital.bullet1"),
        t("qualification.roles.modernDigital.bullet2"),
        t("qualification.roles.modernDigital.bullet3"),
        t("qualification.roles.modernDigital.bullet4"),
      ],
      techTags: [
        "Next.js",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Zustand v5",
        "TanStack Query v5",
        "Zod",
        "RTL / LTR",
        "CiHost Platform",
        "Tafaul Platform",
      ],
      isCurrent: false,
    },
    {
      id: "ahdaf",
      category: "work",
      titleKey: "qualification.roles.ahdaf.title",
      companyKey: "qualification.roles.ahdaf.company",
      dateKey: "qualification.roles.ahdaf.date",
      locationKey: "qualification.roles.ahdaf.location",
      bullets: [
        t("qualification.roles.ahdaf.bullet1"),
        t("qualification.roles.ahdaf.bullet2"),
        t("qualification.roles.ahdaf.bullet3"),
      ],
      techTags: [
        "React 19",
        "Tailwind CSS v4",
        "Pollinations AI",
        "AI Design Studio",
        "E-Commerce",
        "Social Auth",
        "REST APIs",
      ],
      isCurrent: false,
    },
    {
      id: "deci",
      category: "teaching",
      titleKey: "qualification.roles.deci.title",
      companyKey: "qualification.roles.deci.company",
      dateKey: "qualification.roles.deci.date",
      locationKey: "qualification.roles.deci.location",
      highlightBadgeKey: "qualification.govInitiative",
      bullets: [
        t("qualification.roles.deci.bullet1"),
        t("qualification.roles.deci.bullet2"),
        t("qualification.roles.deci.bullet3"),
      ],
      techTags: [
        "Egyptian MCIT Initiative",
        "DECI (أشبال مصر)",
        "E-Youth",
        "CS Fundamentals",
        "Problem Solving",
        "Programming Logic",
        "150+ Students",
        "Mentorship",
      ],
      isCurrent: false,
    },
    {
      id: "coody",
      category: "teaching",
      titleKey: "qualification.roles.coody.title",
      companyKey: "qualification.roles.coody.company",
      dateKey: "qualification.roles.coody.date",
      locationKey: "qualification.roles.coody.location",
      bullets: [
        t("qualification.roles.coody.bullet1"),
        t("qualification.roles.coody.bullet2"),
        t("qualification.roles.coody.bullet3"),
        t("qualification.roles.coody.bullet4"),
      ],
      techTags: [
        "React 19",
        "Virtual DOM",
        "Component Architecture",
        "Hooks",
        "State Management",
        "REST APIs",
        "Git & GitHub",
        "Vercel",
      ],
      isCurrent: false,
    },
    {
      id: "fekra",
      category: "teaching",
      titleKey: "qualification.roles.fekra.title",
      companyKey: "qualification.roles.fekra.company",
      dateKey: "qualification.roles.fekra.date",
      locationKey: "qualification.roles.fekra.location",
      bullets: [
        t("qualification.roles.fekra.bullet1"),
        t("qualification.roles.fekra.bullet2"),
      ],
      techTags: ["Programming Fundamentals", "Web Development", "Live Online Sessions", "Code Reviews"],
      isCurrent: false,
    },
    {
      id: "tariq",
      category: "teaching",
      titleKey: "qualification.roles.tariq.title",
      companyKey: "qualification.roles.tariq.company",
      dateKey: "qualification.roles.tariq.date",
      locationKey: "qualification.roles.tariq.location",
      bullets: [
        t("qualification.roles.tariq.bullet1"),
        t("qualification.roles.tariq.bullet2"),
      ],
      techTags: ["HTML5", "CSS3", "JavaScript", "React", "Python", "50+ Students"],
      isCurrent: false,
    },
    {
      id: "alphaprog",
      category: "teaching",
      titleKey: "qualification.roles.alphaprog.title",
      companyKey: "qualification.roles.alphaprog.company",
      dateKey: "qualification.roles.alphaprog.date",
      locationKey: "qualification.roles.alphaprog.location",
      bullets: [
        t("qualification.roles.alphaprog.bullet1"),
        t("qualification.roles.alphaprog.bullet2"),
      ],
      techTags: ["Web Fundamentals", "Scratch Logic", "Real-Time Debugging"],
      isCurrent: false,
    },
  ];

  // Work roles get full cards; teaching roles are grouped into one compact card so the timeline stays short.
  const workItems = experiences.filter((e) => e.category === "work");
  const teachingItems = experiences.filter((e) => e.category === "teaching");

  return (
    <section className="py-20 relative overflow-hidden bg-body" id="qualification">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <SectionTitle
          badge={t("qualification.badge")}
          title={t("qualification.title")}
          subtitle={t("qualification.subtitle")}
        />

        {/* Timeline List */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {workItems.map((exp, idx) => (
              <motion.div
                key={exp.id}
                layout
                initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                transition={{ duration: 0.75, ease: APPLE_EASE, delay: idx * 0.06 }}
              >
                <SpotlightCard className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                          {exp.category === "work"
                            ? t("qualification.tabWork")
                            : t("qualification.tabTeaching")}
                        </span>
                        {exp.highlightBadgeKey && (
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1.5">
                            <i className="bx bxs-institution text-xs" />
                            {t(exp.highlightBadgeKey)}
                          </span>
                        )}
                        {exp.isCurrent && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {t("qualification.current")}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-title">
                        {t(exp.titleKey)}
                      </h3>
                      <p className="text-sm font-medium text-indigo-500 mt-0.5">
                        {t(exp.companyKey)}
                      </p>
                    </div>

                    <div className="text-start md:text-end shrink-0">
                      <span className="inline-block text-xs font-medium text-textLight px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                        {t(exp.dateKey)}
                      </span>
                      <p className="text-xs text-textLight mt-1 font-medium">
                        {t(exp.locationKey)}
                      </p>
                    </div>
                  </div>

                  {/* Bullet points from CV */}
                  <ul className="space-y-2 mb-3">
                    {(expanded[exp.id] ? exp.bullets : exp.bullets.slice(0, PREVIEW_BULLETS)).map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-xs md:text-sm text-text flex items-start gap-2.5 leading-relaxed"
                      >
                        <i className="bx bx-check text-indigo-500 text-base shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {(exp.bullets.length > PREVIEW_BULLETS || exp.techTags.length > PREVIEW_TAGS) && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(exp.id)}
                      aria-expanded={!!expanded[exp.id]}
                      className="mb-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-500 hover:text-indigo-400 transition-colors cursor-pointer"
                    >
                      <span>
                        {expanded[exp.id]
                          ? t("qualification.showLess")
                          : t("qualification.showMore")}
                      </span>
                      <i className={`bx ${expanded[exp.id] ? "bx-chevron-up" : "bx-chevron-down"} text-base`} />
                    </button>
                  )}

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                    {(expanded[exp.id] ? exp.techTags : exp.techTags.slice(0, PREVIEW_TAGS)).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.04] text-textLight border border-slate-200/60 dark:border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>

          {teachingItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: APPLE_EASE }}
            >
              <SpotlightCard className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                    {t("qualification.tabTeaching")}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-title">
                  {t("qualification.teachingGroupTitle")}
                </h3>
                <p className="text-sm text-textLight mt-1 mb-5">
                  {t("qualification.teachingGroupSubtitle")}
                </p>

                <ul className="divide-y divide-slate-200/80 dark:divide-white/[0.08] border-t border-slate-200/80 dark:border-white/[0.08]">
                  {teachingItems.map((exp) => (
                    <li key={exp.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => toggleExpanded(exp.id)}
                        aria-expanded={!!expanded[exp.id]}
                        className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-start cursor-pointer group"
                      >
                        <span>
                          <span className="block text-sm md:text-base font-semibold text-title group-hover:text-indigo-500 transition-colors">
                            {t(exp.titleKey)}
                          </span>
                          <span className="block text-sm text-indigo-500">
                            {t(exp.companyKey)}
                          </span>
                        </span>
                        <span className="flex items-center gap-2 shrink-0 text-xs text-textLight">
                          <span>{t(exp.dateKey)}</span>
                          <i className={`bx ${expanded[exp.id] ? "bx-chevron-up" : "bx-chevron-down"} text-base`} />
                        </span>
                      </button>

                      {expanded[exp.id] && (
                        <ul className="space-y-2 mt-3">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="text-sm text-text flex items-start gap-2.5 leading-relaxed">
                              <i className="bx bx-check text-indigo-500 text-base shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Qualification;
