import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import logoDark from "@/assets/logo-dark.png";
import logoLight from "@/assets/logo-light.png";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const { t } = useLanguage();
  const { isDark } = useTheme();

  return (
    <footer id="contact" className="border-t border-border py-16 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="flex flex-col items-center md:items-start">
            <img src={isDark ? logoLight : logoDark} alt="Hilol Hotel" className="h-16 mb-4" />
            <p className="text-sm text-muted-foreground font-body">{t("footerAddress")}</p>
          </div>

          <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground font-body">
            <div className="flex items-center gap-2"><Phone size={14} className="text-accent" /> +998 71 123 45 67</div>
            <div className="flex items-center gap-2"><Mail size={14} className="text-accent" /> info@hilolhotel.uz</div>
            <div className="flex items-center gap-2"><MapPin size={14} className="text-accent" /> {t("footerAddress")}</div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground font-body transition-colors">{t("about")}</a>
            <a href="#rooms" className="text-sm text-muted-foreground hover:text-foreground font-body transition-colors">{t("rooms")}</a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground font-body transition-colors">{t("contact")}</a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground font-body">
            © 2026 Hilol Hotel. {t("allRightsReserved")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
