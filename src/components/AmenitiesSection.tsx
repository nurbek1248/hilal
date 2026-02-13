import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Sparkles, Waves, Utensils, Dumbbell, Headphones, Plane } from "lucide-react";

const amenities = [
  {
    id: "spa",
    name: { uz: "Spa va salomatlik", ru: "Спа и здоровье", en: "Spa & Wellness" },
    icon: Sparkles,
  },
  {
    id: "pool",
    name: { uz: "Tom ustidagi hovuz", ru: "Бассейн на крыше", en: "Rooftop Pool" },
    icon: Waves,
  },
  {
    id: "restaurant",
    name: { uz: "Restoran va bar", ru: "Ресторан и бар", en: "Restaurant & Bar" },
    icon: Utensils,
  },
  {
    id: "fitness",
    name: { uz: "Fitnes markazi", ru: "Фитнес-центр", en: "Fitness Center" },
    icon: Dumbbell,
  },
  {
    id: "concierge",
    name: { uz: "Konsyerj 24/7", ru: "Консьерж 24/7", en: "Concierge 24/7" },
    icon: Headphones,
  },
  {
    id: "transfer",
    name: { uz: "Aeroport transferi", ru: "Трансфер из аэропорта", en: "Airport Transfer" },
    icon: Plane,
  },
];

const AmenitiesSection = () => {
  const { lang } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary/30">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Jahon darajasidagi qulayliklar
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-accent to-yellow-500 mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Har bir tafsilot mukammal dam olish uchun
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="glass-card rounded-2xl p-8 text-center border border-accent/20 hover:border-accent/40 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-accent to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow duration-300">
                  <Icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {amenity.name[lang]}
                </h3>
                <div className="w-12 h-0.5 bg-gradient-to-r from-accent to-yellow-500 mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;