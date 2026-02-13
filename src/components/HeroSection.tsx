import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-hotel.jpg";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hilol Hotel Lobby"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-display text-4xl md:text-6xl lg:text-7xl tracking-[0.2em] text-white mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
        >
          {t("heroTitle")}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="gold-divider mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-lg md:text-xl text-white/90 max-w-2xl mb-10 tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]"
        >
          {t("heroSub")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#booking" className="btn-primary-hotel rounded-sm">
            {t("bookNow")}
          </a>
          <a href="#rooms" className="border border-white text-white px-8 py-3 font-display text-sm tracking-widest uppercase bg-transparent transition-all duration-300 hover:bg-white hover:text-navy rounded-sm">
            {t("viewRooms")}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
