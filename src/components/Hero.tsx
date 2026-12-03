import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-scroll";
import bgImg from "../assets/bg.webp";
import avatarReadyImg from "../assets/avatar/saeed_avatar_ready.webp";
import { useClipboard } from "../hooks/useClipboard";
import { useSocialPreview } from "../hooks/useSocialPreview";
import SocialPreviewCard from "./SocialPreviewCard";
import MagneticButton from "./common/MagneticButton";
import CurrentRolesBadge from "./common/CurrentRolesBadge";
import { createPortal } from "react-dom";
import { appleFadeUp, appleScaleReveal } from "../utils/motion";

// RATIONALE: Hero component focused exclusively on UI presentation.
// Interactivity is enriched with tactile MagneticButton wrappers, while entrance animations use Apple-style spring physics.
const Hero: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const { copy, isCopied } = useClipboard();
  const [showAvatar, setShowAvatar] = React.useState<boolean>(false);

  const primaryTechs = [
    { name: "Next.js", icon: "bx-layer", color: "text-slate-900 dark:text-white border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/5" },
    { name: "React 19", icon: "bxl-react", color: "text-[#61dafb] border-[#61dafb]/20 bg-[#61dafb]/5" },
    { name: "TypeScript", icon: "bxl-typescript", color: "text-[#3178c6] border-[#3178c6]/20 bg-[#3178c6]/5" },
    { name: "Tailwind v4", icon: "bxl-tailwind-css", color: "text-[#06b6d4] border-[#06b6d4]/20 bg-[#06b6d4]/5" },
    { name: "TanStack Query", icon: "bx-sync", color: "text-[#ff4154] border-[#ff4154]/20 bg-[#ff4154]/5" },
    { name: "Zustand", icon: "bx-box", color: "text-amber-400 border-amber-400/20 bg-amber-400/5" },
  ];

  return (
    <section
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden bg-body"
      id="home"
    >
      {/* Ambient Radial Lights - Subtle & Atmospheric */}
      <div className="ambient-glow-top" />
      <div className="ambient-glow-bottom" />

      <div className="max-w-6xl mx-auto px-6 grid gap-12 lg:grid-cols-12 items-center w-full relative z-10">
        {/* --- LEFT: DETAILS & VALUE PROPOSITION --- */}
        <motion.div
          variants={appleFadeUp}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-center md:text-start flex flex-col justify-center order-2 lg:order-1"
        >
          {/* Live Availability Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-500 text-xs font-semibold self-center md:self-start mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{t("hero.availableStatus")}</span>
            <span className="text-emerald-500/40">|</span>
            <span className="text-emerald-600 dark:text-emerald-300 font-medium">
              {t("hero.workMode")}
            </span>
          </div>

          {/* Greeting & Name */}
          <div className="mb-2">
            <span className="text-textLight font-medium text-sm md:text-base tracking-wide block mb-1">
              {t("hero.greeting")}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-title leading-[1.1]">
              {t("hero.name")}
            </h1>
          </div>

          {/* Subheading / Role */}
          <div className="mb-4">
            <span className="inline-block text-lg md:text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
              {t("hero.role")}
            </span>
          </div>

          {/* Bio Tagline from CV */}
          <p className="text-text text-base md:text-lg max-w-xl mb-6 leading-relaxed font-normal">
            {t("hero.tagline")}
          </p>

          {/* Mobile Profile Photo (Visible only on < lg right after intro text) */}
          <div className="lg:hidden my-6 flex justify-center relative select-none">
            <HeroProfileCard
              showAvatar={showAvatar}
              setShowAvatar={setShowAvatar}
              isAr={isAr}
            />
          </div>

          {/* Proof Points: real numbers instead of badge clutter */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 justify-center md:justify-start mb-7 text-sm">
            {[t("hero.stats.experience"), t("hero.stats.projects"), t("hero.stats.performance")].map((stat, i) => (
              <span key={stat} className="inline-flex items-center gap-2 text-title font-semibold">
                {i > 0 && <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-slate-300 dark:bg-white/20" aria-hidden="true" />}
                <span>{stat}</span>
              </span>
            ))}
          </div>

          {/* Core Stack: one quiet line */}
          <p className="text-xs text-textLight font-code mb-8 tracking-wide" dir="ltr">
            {primaryTechs.map((tech) => tech.name).join("  ·  ")}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start items-center mb-8">
            <MagneticButton strength={0.3}>
              <Link
                to="work"
                smooth={true}
                offset={-70}
                duration={500}
                className="flex items-center gap-2 px-6 h-12 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-all duration-300 ease-apple shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30 active:scale-95 cursor-pointer"
              >
                <span>{t("hero.exploreWork")}</span>
                <i className={`bx ${isAr ? "bx-left-arrow-alt" : "bx-right-arrow-alt"} text-lg`} />
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.3}>
              <a
                href="/Saeed-Ramadan-CV.pdf"
                download="Saeed-Ramadan-Front-End-React-CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-2 px-6 h-12 border border-slate-300 dark:border-white/15 hover:border-indigo-500/60 bg-white/60 dark:bg-white/5 text-title rounded-xl text-sm font-semibold transition-all duration-300 ease-apple active:scale-95 cursor-pointer"
              >
                <i className="bx bx-download text-lg group-hover:-translate-y-0.5 transition-transform duration-300" />
                <span>{t("hero.downloadCV")}</span>
              </a>
            </MagneticButton>
          </div>

          {/* Quiet contact row: socials + email (phones live in Contact) */}
          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <div className="flex items-center gap-2">
              <MagneticButton strength={0.4}>
                <SocialIcon
                  href="https://www.linkedin.com/in/saeed-ramadan/"
                  icon="bxl-linkedin"
                  hoverColor="hover:text-blue-500 hover:border-blue-500/40"
                  platform="linkedin"
                />
              </MagneticButton>
              <MagneticButton strength={0.4}>
                <SocialIcon
                  href="https://github.com/Saeed-Ramadan"
                  icon="bxl-github"
                  hoverColor="hover:text-title hover:border-title/40"
                  platform="github"
                />
              </MagneticButton>
              <MagneticButton strength={0.4}>
                <SocialIcon
                  href="https://wa.me/201126488442"
                  icon="bxl-whatsapp"
                  hoverColor="hover:text-emerald-500 hover:border-emerald-500/40"
                  platform="whatsapp"
                />
              </MagneticButton>
            </div>

            <button
              onClick={() => copy("saeedramadan82@gmail.com")}
              className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200/80 dark:border-white/[0.08] text-xs text-textLight hover:text-title hover:border-indigo-500/40 transition-colors cursor-pointer"
              title={t("hero.copyEmail")}
            >
              <i className="bx bx-envelope text-base" />
              <span className="font-code text-[11px]" dir="ltr">saeedramadan82@gmail.com</span>
              {isCopied("saeedramadan82@gmail.com") && (
                <span className="text-[10px] text-emerald-500 font-bold">{t("hero.copied")}</span>
              )}
            </button>
          </div>
        </motion.div>

        {/* --- RIGHT: SLEEK ARCHITECTURAL CARD (Visible only on Desktop lg+) --- */}
        <div className="hidden lg:flex lg:col-span-5 justify-center relative select-none">
          <HeroProfileCard
            showAvatar={showAvatar}
            setShowAvatar={setShowAvatar}
            isAr={isAr}
          />
        </div>
      </div>
    </section>
  );
};

interface HeroProfileCardProps {
  showAvatar: boolean;
  setShowAvatar: React.Dispatch<React.SetStateAction<boolean>>;
  isAr: boolean;
}

const HeroProfileCard: React.FC<HeroProfileCardProps> = ({
  showAvatar,
  setShowAvatar,
  isAr,
}) => {
  return (
    <motion.div
      variants={appleScaleReveal}
      initial="hidden"
      animate="visible"
      className="relative w-[280px] xs:w-[320px] sm:w-[350px]"
    >
      {/* Elegant Framed Container */}
      <div className="relative aspect-[4/5] rounded-3xl p-2.5 bg-gradient-to-b from-white/10 via-white/5 to-transparent dark:from-white/[0.08] dark:to-transparent border border-slate-200/80 dark:border-white/[0.1] shadow-2xl backdrop-blur-xl">
        {/* Profile Image Wrap */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden bg-container">
          <AnimatePresence mode="wait">
            <motion.img
              key={showAvatar ? "avatar" : "real"}
              src={showAvatar ? avatarReadyImg : bgImg}
              alt="Saeed Ramadan"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full h-full object-cover saturate-[1.05] brightness-[0.98] contrast-[1.02]"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-[#07090e]/20 to-transparent opacity-80 pointer-events-none" />

          {/* Dynamic 3D Avatar Toggle Pill */}
          <div className="absolute top-3 right-3 z-30">
            <button
              type="button"
              onClick={() => setShowAvatar((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 hover:bg-slate-900 border border-white/20 text-[11px] font-semibold text-white shadow-xl backdrop-blur-md cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 group"
              title={showAvatar ? "Switch to Real Photo" : "Switch to 3D Avatar"}
            >
              <i
                className={`bx ${
                  showAvatar ? "bx-user text-emerald-400" : "bx-bot text-cyan-400"
                } text-xs transition-transform group-hover:rotate-12`}
              />
              <span className="font-sans">
                {showAvatar
                  ? isAr
                    ? "الصورة الحقيقية"
                    : "Real Photo"
                  : isAr
                  ? "الأفاتار 3D"
                  : "3D Avatar"}
              </span>
            </button>
          </div>
        </div>

        {/* Floating Engineering Badge: Dynamic Current Roles Rotator */}
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <CurrentRolesBadge />
        </div>
      </div>
    </motion.div>
  );
};

interface SocialIconProps {
  href: string;
  icon: string;
  hoverColor: string;
  platform: "whatsapp" | "linkedin" | "github" | "youtube" | "facebook";
}

const SocialIcon: React.FC<SocialIconProps> = ({ href, icon, hoverColor, platform }) => {
  const {
    isHovered,
    coords,
    handleMouseEnter,
    handleMouseLeave,
    previewData,
  } = useSocialPreview(platform);

  return (
    <div
      className="relative flex items-center justify-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={`w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200/80 dark:border-white/[0.08] bg-white/40 dark:bg-white/[0.02] text-textLight transition-all duration-300 ease-apple ${hoverColor}`}
        aria-label={platform}
      >
        <i className={`bx ${icon} text-lg`} />
      </a>

      {createPortal(
        <AnimatePresence>
          {isHovered && coords && (
            <SocialPreviewCard platform={platform} coords={coords} data={previewData} />
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

export default Hero;
