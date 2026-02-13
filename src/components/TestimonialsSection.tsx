import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const testimonials = [
  {
    id: 1,
    name: "Aziz Karimov",
    role: { uz: "Biznesmen", ru: "Бизнесмен", en: "Businessman" },
    text: {
      uz: "Hilol Hotel — Toshkentdagi eng yaxshi mehmonxona. Xizmat darajasi va xonalar sifati ajoyib!",
      ru: "Hilol Hotel — лучший отель в Ташкенте. Уровень обслуживания и качество номеров превосходны!",
      en: "Hilol Hotel is the best hotel in Tashkent. The service level and room quality are outstanding!"
    },
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    bgColor: "from-orange-500/20 to-yellow-500/20"
  },
  {
    id: 2,
    name: "Dilnoza Ismoilova",
    role: { uz: "Sayyoh", ru: "Туристка", en: "Tourist" },
    text: {
      uz: "Ajoyib joy! Hammayoqda tozalik, xodimlar juda mehribon va professional. Tavsiya qilaman!",
      ru: "Отличное место! Везде чистота, сотрудники очень доброжелательны и профессиональны. Рекомендую!",
      en: "Excellent place! Cleanliness everywhere, staff are very friendly and professional. Highly recommend!"
    },
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    bgColor: "from-purple-500/20 to-pink-500/20"
  },
  {
    id: 3,
    name: "Michael Johnson",
    role: { uz: "Xalqaro biznesmen", ru: "Международный бизнесмен", en: "International Businessman" },
    text: {
      uz: "Professional xizmat va qulay joylashuv. Hilol Hotelga qaytishni xohlayman!",
      ru: "Профессиональное обслуживание и удобное расположение. Хочу вернуться в Hilol Hotel!",
      en: "Professional service and convenient location. I want to return to Hilol Hotel!"
    },
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    bgColor: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: 4,
    name: "Sevara Rustamova",
    role: { uz: "Marketing menejeri", ru: "Маркетинг менеджер", en: "Marketing Manager" },
    text: {
      uz: "Chiroyli interyer, ajoyib WiFi va zo'r breakfast. Zo'r tanlov!",
      ru: "Красивый интерьер, отличный WiFi и отличный завтрак. Отличный выбор!",
      en: "Beautiful interior, great WiFi and excellent breakfast. Great choice!"
    },
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
    bgColor: "from-green-500/20 to-emerald-500/20"
  },
  {
    id: 5,
    name: "Robert Wilson",
    role: { uz: "Injiner", ru: "Инженер", en: "Engineer" },
    text: {
      uz: "Hammasi mukammal! Xona juda qulay va xodimlar doim yordam berishga tayyor.",
      ru: "Всё идеально! Номер очень удобный, а сотрудники всегда готовы помочь.",
      en: "Everything is perfect! The room is very comfortable and staff are always ready to help."
    },
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
    bgColor: "from-red-500/20 to-orange-500/20"
  },
  {
    id: 6,
    name: "Gulnora Tashpulatova",
    role: { uz: "O'qituvchi", ru: "Учитель", en: "Teacher" },
    text: {
      uz: "Ajoyib xizmat! Bolalar uchun ham qulay. Oilaviy dam olish uchun ajoyib joy.",
      ru: "Отличное обслуживание! Удобно и для детей. Отличное место для семейного отдыха.",
      en: "Excellent service! Convenient for children too. Great place for family vacation."
    },
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
    bgColor: "from-indigo-500/20 to-purple-500/20"
  }
];

const TestimonialsSection = () => {
  const { t, lang } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate testimonials every 12 seconds (like 10km/h car speed)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 12000);
    
    return () => clearInterval(interval);
  }, []);

  // Duplicate testimonials for infinite scroll effect
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-24 px-4 bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title mb-3">{t("customerReviews")}</h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Infinity Carousel Container */}
        <div className="relative overflow-hidden rounded-2xl bg-card/20 backdrop-blur-xl p-8 border border-border/30">
          <div className="flex gap-6 overflow-x-hidden">
            <motion.div
              className="flex gap-6 min-w-max"
              animate={{
                x: [-currentIndex * 350, -currentIndex * 350 - (testimonials.length * 350)]
              }}
              transition={{
                duration: 20,
                ease: "linear",
                repeat: Infinity
              }}
            >
              {duplicatedTestimonials.map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.id}-${Math.floor(index / testimonials.length)}`}
                  className={`flex-shrink-0 w-80 ${testimonial.bgColor} rounded-xl p-6 border border-border/20 backdrop-blur-sm`}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Quote Icon */}
                  <div className="flex justify-between items-start mb-4">
                    <Quote className="w-8 h-8 text-accent/30" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className="text-foreground/90 mb-6 leading-relaxed line-clamp-4">
                    "{testimonial.text[lang as keyof typeof testimonial.text]}"
                  </p>

                  {/* Customer Info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-accent/20"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-foreground/70">{testimonial.role[lang as keyof typeof testimonial.role]}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-accent scale-125" 
                    : "bg-border/30 hover:bg-border/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;